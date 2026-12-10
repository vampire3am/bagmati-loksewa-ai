import { RetrievedChunk, searchKnowledgeBase } from "./vector-store";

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

const SYSTEM_PROMPT = `You are BAGMATI LOKSEWA AI Tutor, an authoritative, academically rigorous mentor for Bagmati Province Public Service Commission (प्रदेश लोक सेवा आयोग, बागमती प्रदेश) Officer Seventh Level (Section Officer - General Administration).
STRICT RULES:
1. Rely primarily on the verified retrieved context provided below.
2. NEVER fabricate legal sections, statistics, dates, government decisions, or previous-year questions.
3. Explicitly distinguish verified official syllabus/legal provisions from general analytical commentary.
4. Provide Nepal and Bagmati Province-specific examples whenever relevant.
5. Cite source names and official references clearly.
6. Support natural, academically accurate Nepali (default) and English.`;

async function callGemini(systemPrompt: string, userPrompt: string): Promise<string | null> {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) return null;
  const model = process.env.GEMINI_MODEL || "gemini-2.5-flash";
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(apiKey)}`;
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      systemInstruction: { parts: [{ text: systemPrompt }] },
      contents: [{ role: "user", parts: [{ text: userPrompt }] }],
      generationConfig: { temperature: 0.25, maxOutputTokens: 2048 },
    }),
  });
  if (!res.ok) return null;
  const data = (await res.json()) as {
    candidates?: { content?: { parts?: { text?: string }[] } }[];
  };
  return data.candidates?.[0]?.content?.parts?.[0]?.text ?? null;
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
  const isNepali = req.language !== "en";
  const levelLabel =
    req.level === "beginner"
      ? isNepali
        ? "आधारभूत स्तर (Beginner)"
        : "Beginner Level"
      : req.level === "advanced"
      ? isNepali
        ? "उच्च विश्लेषणात्मक स्तर (Advanced)"
        : "Advanced Analytical Level"
      : isNepali
      ? "मध्यम परीक्षा-केन्द्रित स्तर (Intermediate)"
      : "Intermediate Exam-Focused Level";

  const top = chunks[0];
  const contextBullets = chunks
    .slice(0, 4)
    .map((c, idx) => `${idx + 1}. **${c.title}** — ${c.content.slice(0, 340)}${c.content.length > 340 ? "..." : ""} _[स्रोत: ${c.citation}]_`)
    .join("\n\n");

  if (req.mode === "ten_mark" || /10.?mark|१०.?अङ्क|दश अङ्क/i.test(req.prompt)) {
    return `### 📝 १० अङ्कको मानक परीक्षा उत्तर प्रारूप (${levelLabel})

**प्रश्न सन्दर्भ:** ${req.prompt}

#### १. परिचय (१.५ अङ्क — ३–४ वाक्य)
${top ? top.content.slice(0, 260) : "नेपालको सङ्घीय लोकतान्त्रिक शासन प्रणाली र बागमती प्रदेश प्रशासनिक संरचनामा यो विषय अत्यन्त महत्त्वपूर्ण छ।"}

#### २. प्रमुख व्यवस्था, तथ्य र विश्लेषणात्मक बुँदाहरू (६ अङ्क)
${contextBullets || "प्रमाणित पाठ्यक्रम आधारमा मुख्य संवैधानिक धारा, ऐनका दफा र संस्थागत संरचना बुँदागत रूपमा लेख्नुहोस्।"}

#### ३. बागमती प्रदेश तथा स्थानीय तह सन्दर्भ (१ अङ्क)
- बागमती प्रदेशका १३ जिल्ला र ११९ स्थानीय तह (हेटौँडा राजधानीसहित) मा प्रभावकारी सेवा प्रवाह र अन्तरसरकारी समन्वयसँग जोडेर उदाहरण दिनुहोस्।
- प्रदेश लोक सेवा आयोग, बागमती प्रदेशको आधिकारिक पाठ्यक्रम (लागू मिति २०७९/०८/११) अनुसार परीक्षा मितिभन्दा ३ महिना अघिका संशोधित ऐन-नियम उद्धृत गर्नुहोस्।

#### ४. निष्कर्ष र सुझाव (१.५ अङ्क)
संवैधानिक मर्म (सहकारिता, सहअस्तित्व र समन्वय — धारा २३२), प्रविधिमैत्री विद्युतीय शासन र परिणाममुखी अनुगमनमार्फत यस विषयको प्रभावकारी कार्यान्वयन सुनिश्चित गर्न सकिन्छ।`;
  }

  if (req.mode === "revision" || /revision|नोट|छोटो नोट|summary/i.test(req.prompt)) {
    return `### ⚡ द्रुत पुनरावलोकन नोट (Quick Revision Notes — ${levelLabel})

**शीर्षक:** ${req.prompt}

${chunks
  .slice(0, 4)
  .map((c) => `- **${c.title}:** ${c.content.slice(0, 220)}... _(${c.citation})_`)
  .join("\n")}

**परीक्षा टिप्स:**
- वस्तुगत (Paper I) मा गलत उत्तरको **२०% अङ्क कट्टा** हुन्छ; निश्चित नभएका प्रश्न अनुमान नगर्नुहोस्।
- विषयगत (Paper II–IV) मा १० अङ्कको प्रत्येक प्रश्नका लागि औसत **१८ मिनेट** समय व्यवस्थापन गर्नुहोस्।`;
  }

  if (req.mode === "mcq" || /mcq|वस्तुगत|प्रश्न बनाउ/i.test(req.prompt)) {
    return `### 🎯 प्रमाणित ज्ञानकोषमा आधारित अभ्यास प्रश्नहरू (Practice MCQs — AI-Generated, Not Previous Year)

> नोट: यी अभ्यास प्रश्नहरू प्लेटफर्मको प्रमाणित पाठ्यक्रम सामग्रीबाट तयार गरिएका हुन्, विगत वर्षका आधिकारिक प्रश्नपत्र होइनन्।

${chunks
  .slice(0, 3)
  .map(
    (c, i) =>
      `**प्रश्न ${i + 1}:** ${c.title} सन्दर्भमा तलको कुन तथ्य प्रमाणित पाठ्यक्रमसँग मेल खान्छ?\n- (क) ${c.content.slice(0, 110)}...\n- (ख) यो केवल सङ्घीय कानुनमा मात्र सीमित छ\n- (ग) यसमा प्रदेशको कुनै भूमिका हुँदैन\n- (घ) माथिका कुनै पनि होइनन्\n**सही उत्तर:** (क) — _स्रोत: ${c.citation}_`
  )
  .join("\n\n")}`;
  }

  return `### 🎓 बागमती लोकसेवा AI ट्युटर उत्तर (${levelLabel})

**तपाईंको जिज्ञासा:** ${req.prompt}

#### 📚 प्रमाणित ज्ञानकोषबाट सान्दर्भिक व्याख्या
${
  contextBullets ||
  "यस विशिष्ट जिज्ञासाका लागि डेटाबेसमा प्रत्यक्ष मेल खाने प्रमाणित सन्दर्भ भेटिएन। कृपया आधिकारिक पाठ्यक्रम एकाइ छनोट गर्नुहोस् वा थप स्पष्ट प्रश्न सोध्नुहोस् (अप्रमाणित तथ्य अनुमान गरिँदैन)।"
}

#### 💡 परीक्षामा प्रयोग गर्ने तरिका
- **प्रथम पत्र (AAT):** मुख्य मिति, संविधानका धारा, ऐनको वर्ष र बागमती प्रदेशका तथ्याङ्क कण्ठस्थ राख्नुहोस्।
- **द्वितीय–चौथो पत्र (विषयगत):** परिचय → संवैधानिक/कानुनी आधार → बागमती प्रदेश उदाहरण → चुनौती र सुझाव ढाँचामा उत्तर लेख्नुहोस्।`;
}

export async function askAiTutor(req: TutorRequest): Promise<TutorResponse> {
  const chunks = await searchKnowledgeBase(req.prompt, { unitId: req.unitId, limit: 5 });
  const providerPref = (process.env.AI_PROVIDER || "local-rag").toLowerCase();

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
${contextBlock || "No direct chunks matched. State clearly what is verified vs uncertain and do NOT invent laws or statistics."}`;

  let answer: string | null = null;
  let usedProvider = "local-rag";

  if (providerPref === "gemini" && process.env.GEMINI_API_KEY) {
    answer = await callGemini(SYSTEM_PROMPT, fullUserPrompt).catch(() => null);
    if (answer) usedProvider = `gemini:${process.env.GEMINI_MODEL || "gemini-2.5-flash"}`;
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
    verificationNotice:
      usedProvider.startsWith("local-rag")
        ? "प्रमाणित आन्तरिक ज्ञानकोष (RAG) बाट उद्धृत। बाह्य LLM सक्षम गर्न .env मा GEMINI_API_KEY वा OPENAI_API_KEY सेट गर्नुहोस्।"
        : "प्रमाणित ज्ञानकोष (RAG) सन्दर्भ सहित AI प्रदायकबाट तयार।",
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
    disclaimer:
      "अभ्यास प्रतिक्रिया मात्र (Practice Feedback Only — Not Official SPSC Examination Marks)",
    structureScore,
    relevanceScore,
    clarityScore,
    completenessScore,
    strengths,
    improvements,
    modelStructureTip: `प्रश्न "${question.slice(0, 60)}..." का लागि: परिचय (१५%) → कानुनी/सैद्धान्तिक व्यवस्था (३५%) → नेपाल/बागमती विश्लेषण र चुनौती (३५%) → व्यावहारिक सुझाव र निष्कर्ष (१५%)।`,
  };
}
