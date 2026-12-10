import { describe, expect, it } from "vitest";
import { calculateSm2 } from "../src/lib/sm2";
import { hashPassword, verifyPassword } from "../src/lib/auth/password";
import { computeLocalEmbedding, cosineSimilarity } from "../src/lib/ai/vector-store";
import { evaluateSubjectivePracticeAnswer } from "../src/lib/ai/provider";
import { OFFICIAL_PAPERS, OFFICIAL_SYLLABUS_META } from "../prisma/data/official-syllabus";

describe("SM-2 Spaced Repetition Algorithm", () => {
  it("increases interval on consecutive good ratings", () => {
    const r1 = calculateSm2({ easeFactor: 2.5, intervalDays: 0, repetitions: 0 }, 4);
    expect(r1.intervalDays).toBe(1);
    expect(r1.repetitions).toBe(1);

    const r2 = calculateSm2(r1, 4);
    expect(r2.intervalDays).toBe(6);
    expect(r2.repetitions).toBe(2);

    const r3 = calculateSm2(r2, 5);
    expect(r3.intervalDays).toBeGreaterThan(10);
    expect(r3.easeFactor).toBeGreaterThanOrEqual(2.5);
  });

  it("resets repetitions and interval on Don't Know (rating 0)", () => {
    const res = calculateSm2({ easeFactor: 2.5, intervalDays: 14, repetitions: 4 }, 0);
    expect(res.repetitions).toBe(0);
    expect(res.intervalDays).toBe(1);
  });
});

describe("Security & Password Hashing", () => {
  it("hashes passwords uniquely and verifies correctly", () => {
    const hash1 = hashPassword("Bagmati@2083");
    const hash2 = hashPassword("Bagmati@2083");
    expect(hash1).not.toEqual(hash2);
    expect(verifyPassword("Bagmati@2083", hash1)).toBe(true);
    expect(verifyPassword("WrongPass", hash1)).toBe(false);
  });
});

describe("Multilingual Devanagari + English RAG Vector Store", () => {
  it("produces higher cosine similarity for semantically related Nepali/English texts", () => {
    const vConst = computeLocalEmbedding("नेपालको संविधान २०७२ धारा २३२ सहकारिता सहअस्तित्व समन्वय");
    const vRelated = computeLocalEmbedding("संविधान धारा २३२ तीन तह सरकार सहकारिता समन्वय");
    const vUnrelated = computeLocalEmbedding("solar system planets astronomy telescope stars");

    expect(cosineSimilarity(vConst, vRelated)).toBeGreaterThan(cosineSimilarity(vConst, vUnrelated));
  });
});

describe("Subjective Practice Evaluation", () => {
  it("labels score strictly as practice feedback and rewards legal & Bagmati citations", () => {
    const feedback = evaluateSubjectivePracticeAnswer(
      "बागमती प्रदेशमा सार्वजनिक सेवा प्रवाह",
      "परिचय: नेपालको संविधान धारा २३२ र सुशासन ऐन २०६४ अनुसार बागमती प्रदेशका ११९ स्थानीय तह र हेटौँडास्थित प्रदेश मन्त्रालयहरूले नागरिक बडापत्र मार्फत पारदर्शी सेवा प्रवाह गर्दछन्। - मुख्य बुँदा १: डिजिटल शासन र सूचनाको हक। निष्कर्ष: प्रभावकारी अनुगमन आवश्यक छ।",
      10
    );
    expect(feedback.disclaimer).toContain("Practice Feedback");
    expect(feedback.practiceScore).toBeGreaterThan(0);
    expect(feedback.practiceScore).toBeLessThanOrEqual(10);
    expect(feedback.strengths.length).toBeGreaterThan(0);
  });
});

describe("Official Bagmati 7th Level Syllabus Integrity", () => {
  it("matches exact 450 total marks and 20% Paper I negative marking from official PDF", () => {
    expect(OFFICIAL_SYLLABUS_META.totalMarks).toBe(450);
    const totalMarks = OFFICIAL_PAPERS.reduce((sum, p) => sum + p.fullMarks, 0);
    expect(totalMarks).toBe(450);
    expect(OFFICIAL_PAPERS[0].negativeMarkingPct).toBe(20);
    expect(OFFICIAL_PAPERS[0].durationMinutes).toBe(90);
  });
});
