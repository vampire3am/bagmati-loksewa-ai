import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/db";
import { getActiveOrDemoUser } from "@/lib/auth/session";
import { evaluateSubjectiveWithGemini } from "@/lib/ai/provider";
import { scorePaper1Objective } from "@/lib/scoring";

const submitObjectiveSchema = z.object({
  type: z.literal("OBJECTIVE"),
  mockExamId: z.string().min(1),
  answers: z.record(z.string(), z.number().int().min(0).max(3)),
  timeTakenSec: z.number().int().min(0),
});

const submitSubjectiveSchema = z.object({
  type: z.literal("SUBJECTIVE"),
  paperCode: z.string().min(1),
  questionNe: z.string().min(5),
  questionEn: z.string().optional(),
  marks: z.number().int().min(5).max(20).default(10),
  answerText: z.string().min(15).max(12000),
  language: z.enum(["ne", "en"]).default("ne"),
});

export async function GET() {
  const user = await getActiveOrDemoUser();
  const mocks = await prisma.mockExam.findMany({
    include: {
      paper: { select: { code: true, paperNumber: true, titleNe: true, titleEn: true } },
    },
    orderBy: { paper: { paperNumber: "asc" } },
  });

  const allMcqs = await prisma.mcqQuestion.findMany({
    include: { unit: { select: { code: true, titleNe: true } } },
  });
  const mcqMap = new Map(allMcqs.map((m) => [m.id, m]));

  const configRow = await prisma.systemConfig.findUnique({ where: { key: "exam_rules" } });
  const examRules = configRow ? JSON.parse(configRow.valueJson) : { paper1NegativeMarkingPct: 20 };

  const enrichedMocks = mocks.map((m) => {
    const rawQs = JSON.parse(m.questionsJson);
    if (m.examType === "OBJECTIVE") {
      const qs = (rawQs as string[])
        .map((id) => mcqMap.get(id))
        .filter((x): x is NonNullable<typeof x> => Boolean(x))
        .map((q) => ({
          id: q.id,
          unitCode: q.unit.code,
          subjectArea: q.subjectArea,
          questionNe: q.questionNe,
          questionEn: q.questionEn,
          options: JSON.parse(q.optionsJson),
          correctIndex: q.correctIndex,
          explanationNe: q.explanationNe,
          explanationEn: q.explanationEn,
        }));
      return {
        ...m,
        negativeMarkingPct: examRules.paper1NegativeMarkingPct ?? m.negativeMarkingPct,
        questions: qs,
      };
    }
    return { ...m, questions: rawQs };
  });

  const recentAttempts = user
    ? await prisma.mockAttempt.findMany({
        where: { userId: user.id },
        include: { mockExam: { select: { titleNe: true, examType: true } } },
        orderBy: { submittedAt: "desc" },
        take: 10,
      })
    : [];

  const recentSubjective = user
    ? await prisma.subjectiveSubmission.findMany({
        where: { userId: user.id },
        orderBy: { createdAt: "desc" },
        take: 10,
      })
    : [];

  return NextResponse.json({
    mocks: enrichedMocks,
    recentAttempts,
    recentSubjective: recentSubjective.map((s) => ({
      ...s,
      aiFeedback: JSON.parse(s.aiFeedbackJson),
    })),
  });
}

export async function POST(request: Request) {
  const user = await getActiveOrDemoUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  try {
    const body = await request.json();

    if (body?.type === "SUBJECTIVE") {
      const parsed = submitSubjectiveSchema.safeParse(body);
      if (!parsed.success) {
        return NextResponse.json({ error: "उत्तर कम्तीमा १५ अक्षरको हुनुपर्छ। (Answer too short)" }, { status: 400 });
      }
      const feedback = await evaluateSubjectiveWithGemini(
        parsed.data.paperCode,
        parsed.data.questionNe,
        parsed.data.answerText,
        parsed.data.marks
      );
      const saved = await prisma.subjectiveSubmission.create({
        data: {
          userId: user.id,
          paperCode: parsed.data.paperCode,
          questionNe: parsed.data.questionNe,
          questionEn: parsed.data.questionEn || parsed.data.questionNe,
          marks: parsed.data.marks,
          answerText: parsed.data.answerText,
          language: parsed.data.language,
          aiFeedbackJson: JSON.stringify(feedback),
        },
      });
      await prisma.studyLog.create({
        data: { userId: user.id, minutesSpent: 18, activityType: "MOCK" },
      });
      return NextResponse.json({ submission: saved, feedback }, { status: 201 });
    }

    const parsed = submitObjectiveSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid mock submission" }, { status: 400 });
    }

    const mock = await prisma.mockExam.findUnique({ where: { id: parsed.data.mockExamId } });
    if (!mock) return NextResponse.json({ error: "Mock exam not found" }, { status: 404 });

    const configRow = await prisma.systemConfig.findUnique({ where: { key: "exam_rules" } });
    const examRules = configRow ? JSON.parse(configRow.valueJson) : { paper1NegativeMarkingPct: 20 };
    const negPct = examRules.paper1NegativeMarkingPct ?? mock.negativeMarkingPct ?? 20;

    const qIds = JSON.parse(mock.questionsJson) as string[];
    const questions = await prisma.mcqQuestion.findMany({ where: { id: { in: qIds } } });

    let correctCount = 0;
    let wrongCount = 0;
    let skippedCount = 0;
    const subjectBreakdown: Record<string, { correct: number; total: number }> = {};

    for (const q of questions) {
      if (!subjectBreakdown[q.subjectArea]) {
        subjectBreakdown[q.subjectArea] = { correct: 0, total: 0 };
      }
      subjectBreakdown[q.subjectArea].total += 1;

      const selected = parsed.data.answers[q.id];
      if (selected === undefined) {
        skippedCount += 1;
      } else if (selected === q.correctIndex) {
        correctCount += 1;
        subjectBreakdown[q.subjectArea].correct += 1;
      } else {
        wrongCount += 1;
      }
    }

    const officialScore = scorePaper1Objective({
      totalQuestions: questions.length,
      correct: correctCount,
      wrong: wrongCount,
      skipped: skippedCount,
      negativeMarkingPct: negPct,
    });

    const attempt = await prisma.mockAttempt.create({
      data: {
        userId: user.id,
        mockExamId: mock.id,
        examType: "OBJECTIVE",
        answersJson: JSON.stringify(parsed.data.answers),
        score: officialScore.netScore,
        maxScore: questions.length,
        correctCount,
        wrongCount,
        skippedCount,
        accuracyPct: officialScore.accuracyPct,
        timeTakenSec: parsed.data.timeTakenSec,
        subjectBreakdownJson: JSON.stringify(subjectBreakdown),
      },
    });

    await prisma.studyLog.create({
      data: {
        userId: user.id,
        minutesSpent: Math.max(5, Math.round(parsed.data.timeTakenSec / 60)),
        activityType: "MOCK",
      },
    });

    return NextResponse.json(
      {
        attempt,
        officialScore,
        negativeDeduction: officialScore.negativeDeduction,
        passed: officialScore.passed,
        subjectBreakdown,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Mock POST error:", error);
    return NextResponse.json({ error: "Mock submission failed" }, { status: 500 });
  }
}
