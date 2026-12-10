import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/db";
import { getActiveOrDemoUser } from "@/lib/auth/session";

const attemptSchema = z.object({
  questionId: z.string().min(1),
  selectedIndex: z.number().int().min(0).max(3),
  timeSpentSec: z.number().int().min(0).max(3600).optional(),
  mode: z.enum(["PRACTICE", "TIMED", "MOCK"]).optional(),
});

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const subjectArea = searchParams.get("subjectArea");
  const unitCode = searchParams.get("unitCode");
  const difficulty = searchParams.get("difficulty");
  const onlyIncorrect = searchParams.get("incorrect") === "true";
  const shuffle = searchParams.get("shuffle") === "true";

  const user = await getActiveOrDemoUser();
  const configRow = await prisma.systemConfig.findUnique({ where: { key: "exam_rules" } });
  const examRules = configRow ? JSON.parse(configRow.valueJson) : { paper1NegativeMarkingPct: 20 };

  let incorrectIds: string[] | undefined;
  if (onlyIncorrect && user) {
    const wrongAttempts = await prisma.mcqAttempt.findMany({
      where: { userId: user.id, isCorrect: false },
      select: { questionId: true },
      distinct: ["questionId"],
    });
    incorrectIds = wrongAttempts.map((a) => a.questionId);
  }

  const questions = await prisma.mcqQuestion.findMany({
    where: {
      ...(subjectArea && subjectArea !== "ALL" ? { subjectArea } : {}),
      ...(difficulty && difficulty !== "ALL" ? { difficulty } : {}),
      ...(unitCode ? { unit: { code: unitCode } } : {}),
      ...(incorrectIds ? { id: { in: incorrectIds } } : {}),
    },
    include: {
      unit: { select: { code: true, titleNe: true, titleEn: true } },
    },
    orderBy: { createdAt: "desc" },
  });

  const formatted = questions.map((q) => ({
    id: q.id,
    unitId: q.unitId,
    unitCode: q.unit.code,
    unitTitleNe: q.unit.titleNe,
    subjectArea: q.subjectArea,
    difficulty: q.difficulty,
    questionNe: q.questionNe,
    questionEn: q.questionEn,
    options: JSON.parse(q.optionsJson) as { ne: string; en: string }[],
    correctIndex: q.correctIndex,
    explanationNe: q.explanationNe,
    explanationEn: q.explanationEn,
    source: q.source,
    isPreviousYear: q.isPreviousYear,
    verifiedYearBS: q.verifiedYearBS,
  }));

  if (shuffle) {
    for (let i = formatted.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [formatted[i], formatted[j]] = [formatted[j], formatted[i]];
    }
  }

  return NextResponse.json({
    questions: formatted,
    negativeMarkingPct: examRules.paper1NegativeMarkingPct ?? 20,
    total: formatted.length,
  });
}

export async function POST(request: Request) {
  const user = await getActiveOrDemoUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  try {
    const body = await request.json();
    const parsed = attemptSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid attempt" }, { status: 400 });
    }

    const question = await prisma.mcqQuestion.findUnique({ where: { id: parsed.data.questionId } });
    if (!question) return NextResponse.json({ error: "Question not found" }, { status: 404 });

    const isCorrect = question.correctIndex === parsed.data.selectedIndex;

    const attempt = await prisma.mcqAttempt.create({
      data: {
        userId: user.id,
        questionId: question.id,
        selectedIndex: parsed.data.selectedIndex,
        isCorrect,
        timeSpentSec: parsed.data.timeSpentSec ?? 25,
        mode: parsed.data.mode ?? "PRACTICE",
      },
    });

    await prisma.studyLog.create({
      data: {
        userId: user.id,
        unitId: question.unitId,
        minutesSpent: Math.max(1, Math.round((parsed.data.timeSpentSec ?? 25) / 60)),
        activityType: "MCQ",
      },
    });

    return NextResponse.json({
      attempt,
      isCorrect,
      correctIndex: question.correctIndex,
      explanationNe: question.explanationNe,
      explanationEn: question.explanationEn,
    });
  } catch (error) {
    console.error("MCQ POST error:", error);
    return NextResponse.json({ error: "Failed to record attempt" }, { status: 500 });
  }
}
