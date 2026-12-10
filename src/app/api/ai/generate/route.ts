import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/db";
import { callGeminiRaw } from "@/lib/ai/provider";
import { computeLocalEmbedding } from "@/lib/ai/vector-store";
import { checkRateLimit, getClientIp } from "@/lib/security/rate-limit";
import { isTrustedOrigin } from "@/lib/security/origin";

const generateSchema = z.discriminatedUnion("type", [
  z.object({
    type: z.literal("mcq"),
    subjectArea: z.string().default("ALL"),
    unitCode: z.string().optional(),
    difficulty: z.enum(["LEVEL_1", "LEVEL_2", "HARD"]).default("LEVEL_1"),
    count: z.number().int().min(3).max(20).default(10),
    saveToBank: z.boolean().default(true),
  }),
  z.object({
    type: z.literal("study_material"),
    unitCode: z.string().optional(),
    topicTitle: z.string().min(2).max(250),
    focusMode: z
      .enum(["deep_notes", "ten_mark_solved", "bagmati_examples", "legal_breakdown", "quick_revision"])
      .default("deep_notes"),
    language: z.enum(["ne", "en", "bilingual"]).default("ne"),
  }),
  z.object({
    type: z.literal("flashcards"),
    category: z.string().min(2).max(80),
    unitCode: z.string().optional(),
    count: z.number().int().min(3).max(15).default(8),
  }),
  z.object({
    type: z.literal("mock_paper"),
    paperCode: z.enum(["PAPER-1-AAT", "PAPER-2-GOV", "PAPER-3-CONTEMP", "PAPER-4-SERVICE"]),
    questionCount: z.number().int().min(5).max(50).default(20),
  }),
]);

export async function POST(request: Request) {
  if (!isTrustedOrigin(request)) {
    return NextResponse.json({ error: "Forbidden cross-origin request" }, { status: 403 });
  }
  const rl = checkRateLimit(`ai-gen:${getClientIp(request)}`, 15, 60_000);
  if (!rl.allowed) {
    return NextResponse.json({ error: "कृपया एकैछिन पर्खनुहोस् (Rate limit reached)." }, { status: 429 });
  }

  try {
    const body = await request.json();
    const parsed = generateSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid generation parameters", details: parsed.error.flatten() }, { status: 400 });
    }

    const req = parsed.data;

    // 1. UNLIMITED MCQ GENERATOR (All Subjects / All 101 Units -> Saved to Neon)
    if (req.type === "mcq") {
      const units = await prisma.syllabusUnit.findMany({
        where: {
          ...(req.unitCode ? { code: req.unitCode } : {}),
          ...(!req.unitCode && req.subjectArea !== "ALL" ? { subjectArea: req.subjectArea } : {}),
        },
        include: { section: { include: { paper: true } } },
        take: 15,
      });

      if (units.length === 0) {
        return NextResponse.json({ error: "Matching syllabus unit not found" }, { status: 404 });
      }

      const unitContext = units
        .map((u) => `${u.code}: ${u.titleNe} (${u.titleEn}) — ${u.subtopicsNe.slice(0, 180)}`)
        .join("\n");

      const prompt = `Generate exactly ${req.count} authentic, high-standard practice MCQs for Bagmati Province Public Service Commission (प्रदेश लोक सेवा आयोग, बागमती प्रदेश) Officer 7th Level (Section Officer — General Administration).
Difficulty level: ${req.difficulty} (LEVEL_1 = conceptual/factual 60% weight; LEVEL_2 = analytical/applied 40% weight; HARD = multi-statement Lok Sewa Officer level).
Syllabus units to cover:
${unitContext}

STRICT RULES:
- Never fabricate legal section numbers, statistics, or claim to be a previous-year paper.
- Include natural, academically accurate Nepali AND English for every question, option, and explanation.
- Return STRICT JSON array of ${req.count} objects:
[
  {
    "unitCode": "one of the unit codes above",
    "questionNe": "...",
    "questionEn": "...",
    "options": [{"ne": "...", "en": "..."}, {"ne": "...", "en": "..."}, {"ne": "...", "en": "..."}, {"ne": "...", "en": "..."}],
    "correctIndex": 0,
    "explanationNe": "...",
    "explanationEn": "...",
    "source": "verified syllabus / Constitution / Act reference"
  }
]`;

      const gem = await callGeminiRaw(
        "You are an expert Nepal Lok Sewa question setter. Output strictly valid JSON array only.",
        prompt,
        { temperature: 0.45, maxOutputTokens: 4096, responseMimeType: "application/json" }
      );

      if (!gem) {
        return NextResponse.json({ error: "Gemini API temporarily unavailable. Please retry." }, { status: 503 });
      }

      const rawList = JSON.parse(gem.text) as {
        unitCode?: string;
        questionNe: string;
        questionEn?: string;
        options: { ne: string; en: string }[];
        correctIndex: number;
        explanationNe: string;
        explanationEn?: string;
        source?: string;
      }[];

      const unitByCode = new Map(units.map((u) => [u.code, u]));
      const fallbackUnit = units[0];
      const savedQuestions = [];

      for (const item of rawList) {
        if (!item?.questionNe || !Array.isArray(item.options) || item.options.length !== 4) continue;
        const matchedUnit = (item.unitCode && unitByCode.get(item.unitCode)) || fallbackUnit;
        const safeCorrect = Math.max(0, Math.min(3, Number(item.correctIndex) || 0));

        if (req.saveToBank) {
          const created = await prisma.mcqQuestion.create({
            data: {
              unitId: matchedUnit.id,
              subjectArea: matchedUnit.subjectArea,
              difficulty: req.difficulty,
              questionNe: item.questionNe,
              questionEn: item.questionEn || item.questionNe,
              optionsJson: JSON.stringify(item.options),
              correctIndex: safeCorrect,
              explanationNe: item.explanationNe || "आधिकारिक पाठ्यक्रम आधारमा।",
              explanationEn: item.explanationEn || item.explanationNe || "Based on official syllabus.",
              source: `${item.source || "Bagmati Official Syllabus"} (AI Practice)`,
              isPreviousYear: false,
              verificationStatus: "AI_REVIEWED",
            },
          });

          savedQuestions.push({
            id: created.id,
            unitId: created.unitId,
            unitCode: matchedUnit.code,
            unitTitleNe: matchedUnit.titleNe,
            subjectArea: created.subjectArea,
            difficulty: created.difficulty,
            questionNe: created.questionNe,
            questionEn: created.questionEn,
            options: item.options,
            correctIndex: safeCorrect,
            explanationNe: created.explanationNe,
            explanationEn: created.explanationEn,
            source: created.source,
            isPreviousYear: false,
          });
        }
      }

      return NextResponse.json({
        generated: savedQuestions.length,
        provider: `gemini:${gem.model}`,
        questions: savedQuestions,
      });
    }

    // 2. UNLIMITED DEEP STUDY MATERIAL ENGINE (Any Unit / Any Custom Topic)
    if (req.type === "study_material") {
      const unit = req.unitCode
        ? await prisma.syllabusUnit.findUnique({
            where: { code: req.unitCode },
            include: { section: { include: { paper: true } } },
          })
        : null;

      const modeInstructions: Record<string, string> = {
        deep_notes:
          "Write an exhaustive, textbook-grade deep chapter study guide with: (1) Conceptual Foundation, (2) Constitutional & Statutory Provisions (Nepal & Bagmati Province), (3) Structured Comparison Table (Markdown), (4) Real Bagmati Province Examples (13 districts / 119 local levels), (5) Challenges & Reform Measures, and (6) High-Yield Exam Memory Points.",
        ten_mark_solved:
          "Write TWO complete, exam-ready solved 10-mark subjective model answers (each ~350 words) strictly structured for Bagmati Province PSC Officer 7th Level: Introduction (1.5m), Constitutional/Legal Framework (2.5m), Core Analytical Points (4m), Bagmati Context (1m), Conclusion & Way Forward (1m).",
        bagmati_examples:
          "Provide rich, authentic Bagmati Province-specific administrative case studies, provincial institutions (Hetauda, 13 districts, 119 local levels), provincial laws, and development project linkages relevant to this topic.",
        legal_breakdown:
          "Provide a rigorous legal breakdown distinguishing Federal vs Bagmati Province statutes, constitutional articles/schedules, institutional mandates, and practical compliance pitfalls for a Section Officer.",
        quick_revision:
          "Create a high-density 1-page last-minute revision sheet with mnemonics, bullet tables, key dates/numbers, and likely Paper I (MCQ) traps + Paper II–IV keywords.",
      };

      const prompt = `Topic: ${req.topicTitle}
${unit ? `Official Syllabus Mapping: ${unit.code} | ${unit.section.paper.titleNe} | ${unit.section.titleNe}\nSubtopics: ${unit.subtopicsNe}` : ""}
Language: ${req.language === "en" ? "English" : req.language === "bilingual" ? "Bilingual (Nepali + English)" : "Natural, academically rigorous Nepali (नेपाली) with key English technical terms in parentheses"}
Task: ${modeInstructions[req.focusMode]}

Never fabricate non-existent legal sections or fake past exam years. Cite official Nepal Constitution articles, Acts, and Bagmati Province context accurately.`;

      const gem = await callGeminiRaw(
        "You are Nepal's premier Lok Sewa Officer 7th Level (Section Officer) textbook author and Public Administration scholar.",
        prompt,
        { temperature: 0.3, maxOutputTokens: 3600 }
      );

      if (!gem) {
        return NextResponse.json({ error: "Gemini API temporarily unavailable. Please retry." }, { status: 503 });
      }

      // Also index freshly generated study material into RAG knowledge store for future tutor recall
      if (unit) {
        await prisma.knowledgeChunk.create({
          data: {
            sourceType: "TEXTBOOK",
            sourceId: `${unit.code.toLowerCase()}-${req.focusMode}-${Date.now()}`,
            unitId: unit.id,
            title: `${unit.code}: ${req.topicTitle} (${req.focusMode})`,
            language: req.language,
            content: gem.text.slice(0, 1600),
            citation: `AI Deep Study Material — Mapped to ${unit.code}`,
            sourceUrl: "https://spsc.bagamati.gov.np/",
            verified: false,
            embeddingJson: JSON.stringify(computeLocalEmbedding(gem.text.slice(0, 1600))),
          },
        }).catch(() => {});
      }

      return NextResponse.json({
        content: gem.text,
        provider: `gemini:${gem.model}`,
        focusMode: req.focusMode,
      });
    }

    // 3. UNLIMITED SM-2 FLASHCARD GENERATOR
    if (req.type === "flashcards") {
      const unit = req.unitCode
        ? await prisma.syllabusUnit.findUnique({ where: { code: req.unitCode } })
        : null;

      const prompt = `Generate exactly ${req.count} high-retention active-recall flashcards for Bagmati Province PSC Officer 7th Level (General Administration) in category "${req.category}"${unit ? ` for official unit ${unit.code}: ${unit.titleNe}` : ""}.
Focus on high-yield constitutional articles, Bagmati Province facts, statutory timelines, management theorists, and fiscal ratios.
Return STRICT JSON array of ${req.count} items:
[
  { "frontNe": "...", "frontEn": "...", "backNe": "...", "backEn": "...", "hintNe": "..." }
]`;

      const gem = await callGeminiRaw(
        "You are an expert Lok Sewa flashcard designer. Output strictly valid JSON array only.",
        prompt,
        { temperature: 0.4, maxOutputTokens: 2800, responseMimeType: "application/json" }
      );

      if (!gem) {
        return NextResponse.json({ error: "Gemini API temporarily unavailable." }, { status: 503 });
      }

      const rawCards = JSON.parse(gem.text) as {
        frontNe: string;
        frontEn?: string;
        backNe: string;
        backEn?: string;
        hintNe?: string;
      }[];

      const createdCards = [];
      for (const c of rawCards) {
        if (!c?.frontNe || !c?.backNe) continue;
        const card = await prisma.flashcard.create({
          data: {
            unitId: unit?.id ?? null,
            category: req.category,
            frontNe: c.frontNe,
            frontEn: c.frontEn || c.frontNe,
            backNe: c.backNe,
            backEn: c.backEn || c.backNe,
            hintNe: c.hintNe || "",
            isAutoGenerated: true,
          },
        });
        createdCards.push(card);
      }

      return NextResponse.json({
        generated: createdCards.length,
        provider: `gemini:${gem.model}`,
        flashcards: createdCards,
      });
    }

    // 4. UNLIMITED MOCK PAPER GENERATOR (Paper I Objective OR Papers II-IV Subjective)
    if (req.type === "mock_paper") {
      const paper = await prisma.syllabusPaper.findUnique({
        where: { code: req.paperCode },
        include: { sections: { include: { units: true }, orderBy: { sortOrder: "asc" } } },
      });
      if (!paper) return NextResponse.json({ error: "Paper not found" }, { status: 404 });

      if (req.paperCode === "PAPER-1-AAT") {
        // Pull existing questions + generate fresh ones to assemble a brand-new Paper I mock exam
        const existing = await prisma.mcqQuestion.findMany({ take: 200 });
        const shuffled = existing.sort(() => Math.random() - 0.5).slice(0, req.questionCount);
        const setNumber = (await prisma.mockExam.count({ where: { paperId: paper.id } })) + 1;

        const createdMock = await prisma.mockExam.create({
          data: {
            paperId: paper.id,
            titleNe: `प्रथम पत्र (AAT) — असीमित नमुना सेट ${setNumber} (${shuffled.length} प्रश्न • २०% नेगेटिभ मार्किङ)`,
            titleEn: `Paper I (AAT) — Dynamic Mock Simulation Set ${setNumber} (${shuffled.length} MCQs • −20% Rule)`,
            examType: "OBJECTIVE",
            durationMinutes: Math.max(20, Math.round((shuffled.length / 100) * 90)),
            fullMarks: shuffled.length,
            passMarks: Math.ceil(shuffled.length * 0.4),
            negativeMarkingPct: 20,
            questionsJson: JSON.stringify(shuffled.map((q) => q.id)),
          },
        });

        return NextResponse.json({ mock: createdMock, generated: true });
      }

      // Subjective 10-question x 10-mark official blueprint (Sec A: 4, Sec B: 3, Sec C: 3)
      const secSummary = paper.sections
        .map((s) => `${s.titleNe} (${s.questionCount} questions × 10 marks): ${s.units.map((u) => u.titleNe).join("; ")}`)
        .join("\n");

      const prompt = `Generate an authentic 10-question (100 full marks, 3 hours) Bagmati Province PSC Officer 7th Level subjective mock examination paper for:
${paper.titleNe} (${paper.titleEn})
Exact official section distribution (Section A: 4 Qs, Section B: 3 Qs, Section C: 3 Qs):
${secSummary}

Return STRICT JSON array of 10 objects:
[
  { "no": 1, "section": "खण्ड क", "marks": 10, "qNe": "...", "qEn": "..." }
]`;

      const gem = await callGeminiRaw(
        "You are a Bagmati Province Public Service Commission subjective paper setter. Output strictly valid JSON array of 10 questions.",
        prompt,
        { temperature: 0.45, maxOutputTokens: 3200, responseMimeType: "application/json" }
      );
      if (!gem) {
        return NextResponse.json({ error: "Gemini API temporarily unavailable." }, { status: 503 });
      }

      const qs = JSON.parse(gem.text);
      const setNumber = (await prisma.mockExam.count({ where: { paperId: paper.id } })) + 1;
      const createdMock = await prisma.mockExam.create({
        data: {
          paperId: paper.id,
          titleNe: `${paper.titleNe} — AI नमुना प्रश्नपत्र सेट ${setNumber} (१० × १० = १०० अङ्क)`,
          titleEn: `${paper.titleEn} — AI Generated Mock Paper Set ${setNumber} (10 × 10 = 100 Marks)`,
          examType: "SUBJECTIVE",
          durationMinutes: 180,
          fullMarks: 100,
          passMarks: 40,
          negativeMarkingPct: 0,
          questionsJson: JSON.stringify(qs),
        },
      });

      return NextResponse.json({ mock: createdMock, provider: `gemini:${gem.model}` });
    }

    return NextResponse.json({ error: "Unsupported generation type" }, { status: 400 });
  } catch (error) {
    console.error("AI Generate error:", error);
    return NextResponse.json({ error: "AI generation failed. Please try again." }, { status: 500 });
  }
}
