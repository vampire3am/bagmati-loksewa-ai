import { RetrievedChunk, searchKnowledgeBase } from "./vector-store";
import { assertServerOnly } from "@/lib/security/origin";

assertServerOnly("ai/provider");

export interface TutorRequest {
  prompt: string;
  unitId?: string | null;
  level?: "beginner" | "intermediate" | "advanced";
  language?: "ne" | "en" | "bilingual";
  mode?: "explain" | "mcq" | "ten_mark" | "compare" | "revision" | "legal" | "evaluate_answer";
  studentAnswer?: string;
}

export interface TutorResponse {
  answer: string;
  citations: { title: string; citation: string; sourceUrl: string; verified: boolean }[];
  provider: string;
  verificationNotice: string;
}

const SYSTEM_PROMPT = `You are BAGMATI LOKSEWA AI Tutor, an authoritative, academically rigorous mentor for Bagmati Province Public Service Commission (प्रदेश लोक सेवा आयोग, बागमती प्रदेश) Officer Seventh Level (Section Officer - General Administration, 450-mark Integrated Exam Plan).
STRICT RULES:
1. Rely primarily on the verified retrieved context provided below and official Nepal constitutional/statutory frameworks.
2. NEVER fabricate legal sections, statistics, dates, government decisions, or label AI questions as previous-year SPSC questions.
3. Explicitly distinguish verified official syllabus/legal provisions from analytical commentary.
4. Provide Nepal and Bagmati Province-specific examples (13 districts, 119 local levels, Hetauda capital, Bagmati provincial laws) whenever relevant.
5. Cite source names and official references clearly.
6. Support natural, academically accurate Nepali (default) and English.`;

const GEMINI_FALLBACK_MODELS = [
  process.env.GEMINI_MODEL || "gemini-flash-lite-latest",
  "gemini-flash-lite-latest",
  "gemini-3.1-flash-lite",
  "gemini-2.5-flash-lite",
  "gemini-3-flash-preview",
];

export async function callGeminiRaw(
  systemPrompt: string,
  userPrompt: string,
  options: { temperature?: number; maxOutputTokens?: number; responseMimeType?: string } = {}
): Promise<{ text: string; model: string } | null> {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) return null;

  const uniqueModels = Array.from(new Set(GEMINI_FALLBACK_MODELS));
  for (const model of uniqueModels) {
    try {
      // Send API key in header (never in URL query string) so it cannot leak into logs or proxies
      const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`;
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 22000);
      const res = await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-goog-api-key": apiKey,
        },
        signal: controller.signal,
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: systemPrompt }] },
          contents: [{ role: "user", parts: [{ text: userPrompt }] }],
          generationConfig: {
            temperature: options.temperature ?? 0.3,
            maxOutputTokens: options.maxOutputTokens ?? 3072,
            ...(options.responseMimeType ? { responseMimeType: options.responseMimeType } : {}),
          },
        }),
      });
      clearTimeout(timeout);
      if (!res.ok) continue;

      const data = (await res.json()) as {
        candidates?: { content?: { parts?: { text?: string }[] } }[];
      };
      const text = data.candidates?.[0]?.content?.parts?.[0]?.text;
      if (text && text.trim()) {
        return { text: text.trim(), model };
      }
    } catch {
      continue;
    }
  }
  return null;
}

async function callOpenAI(systemPrompt: string, userPrompt: string): Promise<string | null> {
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) return null;
  const model = process.env.OPENAI_MODEL || "gpt-4o-mini";
  const res = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model,
      temperature: 0.25,
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: userPrompt },
      ],
    }),
  });
  if (!res.ok) return null;
  const data = (await res.json()) as {
    choices?: { message?: { content?: string } }[];
  };
  return data.choices?.[0]?.message?.content ?? null;
}

function synthesizeGroundedLocalAnswer(req: TutorRequest, chunks: RetrievedChunk[]): string {
  const top = chunks[0];
  const contextBullets = chunks
    .slice(0, 4)
    .map((c, idx) => `${idx + 1}. **${c.title}** — ${c.content.slice(0, 340)}${c.content.length > 340 ? "..." : ""} _[स्रोत: ${c.citation}]_`)
    .join("\n\n");

  if (req.mode === "ten_mark" || /10.?mark|१०.?अङ्क|दश अङ्क/i.test(req.prompt)) {
    return `### १० अङ्कको मानक परीक्षा उत्तर प्रारूप\n\n**प्रश्न:** ${req.prompt}\n\n#### १. परिचय (१.५ अङ्क)\n${top ? top.content.slice(0, 260) : "नेपालको सङ्घीय लोकतान्त्रिक शासन प्रणाली र बागमती प्रदेश प्रशासनिक संरचनामा यो विषय अत्यन्त महत्त्वपूर्ण छ।"}\n\n#### २. मुख्य व्यवस्था र विश्लेषण (६ अङ्क)\n${contextBullets}\n\n#### ३. बागमती प्रदेश सन्दर्भ (१ अङ्क)\n- बागमती प्रदेशका १३ जिल्ला र ११९ स्थानीय तहमा प्रभावकारी सेवा प्रवाह र अन्तरसरकारी समन्वयसँग जोडेर उदाहरण दिनुहोस्।\n\n#### ४. निष्कर्ष र सुझाव (१.५ अङ्क)\nसहकारिता, सहअस्तित्व र समन्वय (धारा २३२) तथा डिजिटल सुशासनमार्फत नतिजामुखी कार्यान्वयन सुनिश्चित गर्नुपर्छ।`;
  }

  return `### बागमती लोकसेवा AI ट्युटर उत्तर\n\n**जिज्ञासा:** ${req.prompt}\n\n${contextBullets || "प्रमाणित पाठ्यक्रम आधारमा सान्दर्भिक एकाइ चयन गरी पुनः प्रयास गर्नुहोस्।"}`;
}

export async function askAiTutor(req: TutorRequest): Promise<TutorResponse> {
  const chunks = await searchKnowledgeBase(req.prompt, { unitId: req.unitId, limit: 5 });
  const providerPref = (process.env.AI_PROVIDER || "gemini").toLowerCase();

  const contextBlock = chunks
    .map(
      (c, i) =>
        `[Source ${i + 1}] (${c.verified ? "VERIFIED" : "REVIEW"}) ${c.title} | Citation: ${c.citation} | URL: ${c.sourceUrl}\n${c.content}`
    )
    .join("\n\n");

  const fullUserPrompt = `Language Preference: ${req.language ?? "ne"}
Explanation Depth: ${req.level ?? "intermediate"}
Task Mode: ${req.mode ?? "explain"}
User Query: ${req.prompt}
${req.studentAnswer ? `\nStudent Answer to Evaluate:\n${req.studentAnswer}` : ""}

RETRIEVED VERIFIED KNOWLEDGE BASE CONTEXT:
${contextBlock || "No direct chunks matched. State clearly what is verified vs analytical and do NOT invent laws or statistics."}`;

  let answer: string | null = null;
  let usedProvider = "local-rag";

  if ((providerPref === "gemini" || process.env.GEMINI_API_KEY) && process.env.GEMINI_API_KEY) {
    const gem = await callGeminiRaw(SYSTEM_PROMPT, fullUserPrompt).catch(() => null);
    if (gem) {
      answer = gem.text;
      usedProvider = `gemini:${gem.model} (RAG Grounded)`;
    }
  } else if (providerPref === "openai" && process.env.OPENAI_API_KEY) {
    answer = await callOpenAI(SYSTEM_PROMPT, fullUserPrompt).catch(() => null);
    if (answer) usedProvider = `openai:${process.env.OPENAI_MODEL || "gpt-4o-mini"}`;
  }

  if (!answer) {
    answer = synthesizeGroundedLocalAnswer(req, chunks);
    usedProvider = "local-rag (Verified Database Retrieval)";
  }

  return {
    answer,
    citations: chunks.map((c) => ({
      title: c.title,
      citation: c.citation,
      sourceUrl: c.sourceUrl,
      verified: c.verified,
    })),
    provider: usedProvider,
    verificationNotice: usedProvider.startsWith("gemini:")
      ? "Gemini AI + प्रमाणित बागमती लोकसेवा ज्ञानकोष (RAG) बाट उत्पादित।"
      : "प्रमाणित आन्तरिक ज्ञानकोष (RAG) बाट उद्धृत।",
  };
}

export interface SubjectiveFeedback {
  practiceScore: number;
  maxMarks: number;
  disclaimer: string;
  structureScore: number;
  relevanceScore: number;
  clarityScore: number;
  completenessScore: number;
  strengths: string[];
  improvements: string[];
  modelStructureTip: string;
  provider?: string;
}

export function evaluateSubjectivePracticeAnswer(
  question: string,
  answerText: string,
  maxMarks: number
): SubjectiveFeedback {
  const trimmed = answerText.trim();
  const wordCount = trimmed ? trimmed.split(/\s+/).length : 0;
  const hasHeadingsOrBullets = /[-•१२३४५12345.)]|परिचय|निष्कर्ष|Introduction|Conclusion/i.test(trimmed);
  const hasLegalCitation = /धारा|दफा|ऐन|संविधान|अनुसूची|Article|Section|Act|Constitution/i.test(trimmed);
  const hasBagmatiContext = /बागमती|हेटौँडा|प्रदेश|स्थानीय तह|Bagmati|Province/i.test(trimmed);

  const idealWords = maxMarks >= 10 ? 220 : 110;
  const lengthRatio = Math.min(1, wordCount / idealWords);

  const structureScore = Math.min(10, Math.round((hasHeadingsOrBullets ? 7.5 : 4.5) + lengthRatio * 2.5));
  const relevanceScore = Math.min(10, Math.round(5 + (hasLegalCitation ? 2.5 : 0) + (hasBagmatiContext ? 2 : 0)));
  const clarityScore = Math.min(10, Math.round(5.5 + lengthRatio * 3.5));
  const completenessScore = Math.min(10, Math.round(lengthRatio * 7 + (hasLegalCitation ? 1.5 : 0) + (hasBagmatiContext ? 1.5 : 0)));

  const avgOutOf10 = (structureScore + relevanceScore + clarityScore + completenessScore) / 4;
  const practiceScore = Number(((avgOutOf10 / 10) * maxMarks).toFixed(1));

  const strengths: string[] = [];
  const improvements: string[] = [];

  if (hasHeadingsOrBullets) strengths.push("उत्तरमा शीर्षक वा बुँदागत प्रस्तुति प्रयोग गरिएको छ।");
  else improvements.push("उत्तरलाई परिचय → बुँदागत मुख्य भाग → निष्कर्ष संरचनामा विभाजन गर्नुहोस्।");

  if (hasLegalCitation) strengths.push("संवैधानिक धारा वा कानुनी ऐन-दफाको सन्दर्भ समेटिएको छ।");
  else improvements.push("सान्दर्भिक संविधानको धारा वा ऐनको नाम/दफा अनिवार्य रूपमा उद्धृत गर्नुहोस्।");

  if (hasBagmatiContext) strengths.push("बागमती प्रदेश वा स्थानीय तहको व्यावहारिक सन्दर्भ जोडिएको छ।");
  else improvements.push("बागमती प्रदेशका १३ जिल्ला/११९ स्थानीय तह वा प्रदेश कानुनको कम्तीमा एक उदाहरण थप्नुहोस्।");

  if (wordCount < idealWords * 0.6) {
    improvements.push(`शब्द संख्या (${wordCount}) ${maxMarks} अङ्कका लागि केही कम छ; करिब ${idealWords}+ शब्दमा विश्लेषणात्मक गहिराइ थप्नुहोस्।`);
  } else {
    strengths.push(`शब्द लम्बाइ (${wordCount} शब्द) ${maxMarks} अङ्कको प्रश्नका लागि सन्तुलित छ।`);
  }

  return {
    practiceScore,
    maxMarks,
    disclaimer: "अभ्यास प्रतिक्रिया मात्र (Practice Feedback Only — Not Official SPSC Examination Marks)",
    structureScore,
    relevanceScore,
    clarityScore,
    completenessScore,
    strengths,
    improvements,
    modelStructureTip: `प्रश्न "${question.slice(0, 60)}..." का लागि: परिचय (१५%) → कानुनी/सैद्धान्तिक व्यवस्था (३५%) → नेपाल/बागमती विश्लेषण र चुनौती (३५%) → व्यावहारिक सुझाव र निष्कर्ष (१५%)।`,
    provider: "deterministic-rubric",
  };
}

export async function evaluateSubjectiveWithGemini(
  paperCode: string,
  question: string,
  answerText: string,
  maxMarks: number
): Promise<SubjectiveFeedback> {
  const fallback = evaluateSubjectivePracticeAnswer(question, answerText, maxMarks);
  if (!process.env.GEMINI_API_KEY) return fallback;

  const prompt = `Evaluate this Bagmati Province PSC Officer 7th Level (${paperCode}) practice subjective answer using strict Nepal Lok Sewa scoring standards (out of ${maxMarks} marks).
Rubric weights: Structure 20%, Constitutional/Legal Accuracy 30%, Analytical Depth & Nepal/Bagmati Context 30%, Clarity & Conclusion 20%.
Note: Realistic Lok Sewa examiners rarely give >75% unless exceptional with exact articles/sections & Bagmati examples.

Question (${maxMarks} marks): ${question}
Student Answer:
${answerText}

Return STRICT JSON matching:
{
  "practiceScore": number (0 to ${maxMarks}, 1 decimal),
  "structureScore": integer 1-10,
  "relevanceScore": integer 1-10,
  "clarityScore": integer 1-10,
  "completenessScore": integer 1-10,
  "strengths": ["string in Nepali", ...],
  "improvements": ["string in Nepali", ...],
  "modelStructureTip": "concise high-scoring Nepali outline tip"
}`;

  const gem = await callGeminiRaw(
    "You are a senior Nepal Public Service Commission examiner. Output strictly valid JSON only.",
    prompt,
    { temperature: 0.2, maxOutputTokens: 1200, responseMimeType: "application/json" }
  );

  if (!gem) return fallback;
  try {
    const parsed = JSON.parse(gem.text);
    return {
      practiceScore: Math.min(maxMarks, Math.max(0, Number(Number(parsed.practiceScore ?? fallback.practiceScore).toFixed(1)))),
      maxMarks,
      disclaimer: "AI अभ्यास परीक्षक मूल्याङ्कन मात्र (Gemini Practice Examiner Feedback — Not Official SPSC Marks)",
      structureScore: Math.min(10, Math.max(1, Number(parsed.structureScore ?? fallback.structureScore))),
      relevanceScore: Math.min(10, Math.max(1, Number(parsed.relevanceScore ?? fallback.relevanceScore))),
      clarityScore: Math.min(10, Math.max(1, Number(parsed.clarityScore ?? fallback.clarityScore))),
      completenessScore: Math.min(10, Math.max(1, Number(parsed.completenessScore ?? fallback.completenessScore))),
      strengths: Array.isArray(parsed.strengths) && parsed.strengths.length ? parsed.strengths : fallback.strengths,
      improvements: Array.isArray(parsed.improvements) && parsed.improvements.length ? parsed.improvements : fallback.improvements,
      modelStructureTip: typeof parsed.modelStructureTip === "string" ? parsed.modelStructureTip : fallback.modelStructureTip,
      provider: `gemini:${gem.model}`,
    };
  } catch {
    return fallback;
  }
}
