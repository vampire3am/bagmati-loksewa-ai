/**
 * Official Bagmati Province Public Service Commission (प्रदेश लोक सेवा आयोग, बागमती प्रदेश)
 * Officer Seventh Level (Administration Service — General Administration)
 * Integrated Examination Plan (450 Marks) Official Scoring Engine
 * Source: Official Syllabus PDF (Effective 2079/08/11 BS), Pages 1–3 & 18–19
 */

export interface ObjectiveScoreResult {
  totalQuestions: number;
  attempted: number;
  correct: number;
  wrong: number;
  skipped: number;
  positiveMarks: number;
  negativeDeduction: number;
  netScore: number;
  percentage: number;
  accuracyPct: number;
  passMarks: number;
  passed: boolean;
  scaledOutOf100: number;
}

export function scorePaper1Objective(params: {
  totalQuestions: number;
  correct: number;
  wrong: number;
  skipped: number;
  negativeMarkingPct?: number;
  passRatio?: number;
}): ObjectiveScoreResult {
  const negPct = params.negativeMarkingPct ?? 20; // Official rule: 20% deduction per wrong MCQ
  const passRatio = params.passRatio ?? 0.4; // Official pass marks: 40/100 (40%)
  const attempted = params.correct + params.wrong;
  const positiveMarks = params.correct;
  const negativeDeduction = Number((params.wrong * (negPct / 100)).toFixed(2));
  const netScore = Number(Math.max(0, positiveMarks - negativeDeduction).toFixed(2));
  const total = Math.max(1, params.totalQuestions);
  const passMarks = Number((total * passRatio).toFixed(2));
  const percentage = Number(((netScore / total) * 100).toFixed(2));
  const accuracyPct = attempted > 0 ? Math.round((params.correct / attempted) * 100) : 0;

  return {
    totalQuestions: params.totalQuestions,
    attempted,
    correct: params.correct,
    wrong: params.wrong,
    skipped: params.skipped,
    positiveMarks,
    negativeDeduction,
    netScore,
    percentage,
    accuracyPct,
    passMarks,
    passed: netScore >= passMarks,
    scaledOutOf100: percentage,
  };
}

/**
 * Official Syllabus Pages 18–19 Typing Speed & Marks Rubric
 * Formula: Net WPM = (Total words typed - Wrong words) / 5
 */
export function scoreOfficialTyping(
  language: "ne" | "en",
  totalWordsTyped: number,
  wrongWords: number
): { netWpm: number; marks: number; maxMarks: number } {
  const netWpm = Math.max(0, Number(((totalWordsTyped - wrongWords) / 5).toFixed(2)));
  let marks = 0;

  if (language === "ne") {
    // Official Nepali Traditional Unicode brackets (Page 18)
    if (netWpm < 5) marks = 0;
    else if (netWpm >= 25) marks = 2.5;
    else marks = Number((0.5 + Math.floor((netWpm - 5) / 2.5) * 0.25).toFixed(2));
  } else {
    // Official English Typing brackets (Page 19)
    if (netWpm < 6) marks = 0;
    else if (netWpm >= 30) marks = 2.5;
    else marks = Number((0.5 + Math.floor((netWpm - 6) / 3) * 0.25).toFixed(2));
  }

  return { netWpm, marks, maxMarks: 2.5 };
}

export interface IntegratedMeritInput {
  paper1: number; // 0–100 (Pass >= 40, 100% carried over per Official Note 12)
  paper2: number; // 0–100 (Pass >= 40)
  paper3: number; // 0–100 (Pass >= 40)
  paper4: number; // 0–100 (Pass >= 40)
  itSkill: number; // 0–10
  groupTest: number; // 0–10
  interview: number; // 0–30
}

export interface IntegratedMeritResult {
  writtenTotal: number; // out of 400 (Paper I 100% + Papers II-IV 300)
  finalPhaseTotal: number; // out of 50
  grandTotal: number; // out of 450
  overallPercentage: number;
  passedPaper1: boolean;
  passedAllWritten: boolean;
  failedPapers: string[];
  qualificationStatusNe: string;
  qualificationStatusEn: string;
}

export function computeIntegratedMerit450(input: IntegratedMeritInput): IntegratedMeritResult {
  const p1 = Math.max(0, Math.min(100, input.paper1));
  const p2 = Math.max(0, Math.min(100, input.paper2));
  const p3 = Math.max(0, Math.min(100, input.paper3));
  const p4 = Math.max(0, Math.min(100, input.paper4));
  const it = Math.max(0, Math.min(10, input.itSkill));
  const gt = Math.max(0, Math.min(10, input.groupTest));
  const iv = Math.max(0, Math.min(30, input.interview));

  const failedPapers: string[] = [];
  if (p1 < 40) failedPapers.push("प्रथम पत्र (AAT < 40)");
  if (p2 < 40) failedPapers.push("द्वितीय पत्र (शासन प्रणाली < 40)");
  if (p3 < 40) failedPapers.push("तृतीय पत्र (समसामयिक < 40)");
  if (p4 < 40) failedPapers.push("चौथो पत्र (सेवा सम्बन्धी < 40)");

  const passedPaper1 = p1 >= 40;
  const passedAllWritten = failedPapers.length === 0;
  const writtenTotal = Number((p1 + p2 + p3 + p4).toFixed(2));
  const finalPhaseTotal = Number((it + gt + iv).toFixed(2));
  const grandTotal = Number((writtenTotal + finalPhaseTotal).toFixed(2));
  const overallPercentage = Number(((grandTotal / 450) * 100).toFixed(2));

  let qualificationStatusNe = "असफल — न्यूनतम उत्तीर्णङ्क (४०%) नपुगेको";
  let qualificationStatusEn = "Below Cutoff — Failed mandatory 40% minimum in one or more papers";

  if (passedAllWritten) {
    if (overallPercentage >= 70) {
      qualificationStatusNe = "उत्कृष्ट प्रतिस्पर्धी मेरिट (Top Recommendation Zone)";
      qualificationStatusEn = "Highly Competitive Merit (Top Recommendation Zone)";
    } else if (overallPercentage >= 55) {
      qualificationStatusNe = "लिखित तथा अन्तिम चरण उत्तीर्ण — राम्रो प्रतिस्पर्धी स्तर";
      qualificationStatusEn = "Qualified All Phases — Competitive Standing";
    } else {
      qualificationStatusNe = "न्यूनतम उत्तीर्ण — मेरिटका लागि अङ्क बढाउन आवश्यक";
      qualificationStatusEn = "Passed Minimum Cutoffs — Improve Score for Merit Rank";
    }
  } else if (passedPaper1) {
    qualificationStatusNe = "प्रथम चरण उत्तीर्ण, तर द्वितीय चरणको लिखित पत्रमा ४०% नपुगेको";
    qualificationStatusEn = "Passed Phase I, but below 40% in one or more Phase II written papers";
  }

  return {
    writtenTotal,
    finalPhaseTotal,
    grandTotal,
    overallPercentage,
    passedPaper1,
    passedAllWritten,
    failedPapers,
    qualificationStatusNe,
    qualificationStatusEn,
  };
}
