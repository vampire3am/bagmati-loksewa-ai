import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { getActiveOrDemoUser } from "@/lib/auth/session";
import { SUBJECT_AREA_LABELS } from "../../../../prisma/data/official-syllabus";

export async function GET() {
  const user = await getActiveOrDemoUser();
  if (!user) return NextResponse.json({ error: "No active user" }, { status: 401 });

  const [totalUnits, progress, mcqAttempts, mockAttempts, flashcardReviews, totalFlashcards, studyLogs] =
    await Promise.all([
      prisma.syllabusUnit.count(),
      prisma.topicProgress.findMany({
        where: { userId: user.id },
        include: { unit: { select: { subjectArea: true, code: true, titleNe: true } } },
      }),
      prisma.mcqAttempt.findMany({
        where: { userId: user.id },
        include: { question: { select: { subjectArea: true } } },
      }),
      prisma.mockAttempt.findMany({
        where: { userId: user.id },
        orderBy: { submittedAt: "asc" },
        take: 12,
      }),
      prisma.flashcardReview.findMany({ where: { userId: user.id } }),
      prisma.flashcard.count(),
      prisma.studyLog.findMany({
        where: { userId: user.id },
        orderBy: { loggedDate: "desc" },
        take: 60,
      }),
    ]);

  const completedUnits = progress.filter((p) => p.status === "COMPLETED" || p.status === "REVISED").length;
  const totalMcqAttempts = mcqAttempts.length;
  const correctMcqAttempts = mcqAttempts.filter((a) => a.isCorrect).length;
  const mcqAccuracyPct = totalMcqAttempts > 0 ? Math.round((correctMcqAttempts / totalMcqAttempts) * 100) : 0;

  // Subject accuracy & progress
  const allUnits = await prisma.syllabusUnit.findMany({ select: { id: true, subjectArea: true } });
  const subjectMap: Record<
    string,
    {
      subjectArea: string;
      labelNe: string;
      labelEn: string;
      color: string;
      totalUnits: number;
      completedUnits: number;
      mcqAttempts: number;
      mcqCorrect: number;
      accuracyPct: number;
    }
  > = {};

  for (const u of allUnits) {
    if (!subjectMap[u.subjectArea]) {
      const meta = SUBJECT_AREA_LABELS[u.subjectArea] ?? { ne: u.subjectArea, en: u.subjectArea, color: "#6366f1" };
      subjectMap[u.subjectArea] = {
        subjectArea: u.subjectArea,
        labelNe: meta.ne,
        labelEn: meta.en,
        color: meta.color,
        totalUnits: 0,
        completedUnits: 0,
        mcqAttempts: 0,
        mcqCorrect: 0,
        accuracyPct: 0,
      };
    }
    subjectMap[u.subjectArea].totalUnits += 1;
  }

  for (const p of progress) {
    if ((p.status === "COMPLETED" || p.status === "REVISED") && subjectMap[p.unit.subjectArea]) {
      subjectMap[p.unit.subjectArea].completedUnits += 1;
    }
  }
  for (const a of mcqAttempts) {
    const s = subjectMap[a.question.subjectArea];
    if (s) {
      s.mcqAttempts += 1;
      if (a.isCorrect) s.mcqCorrect += 1;
    }
  }
  for (const s of Object.values(subjectMap)) {
    s.accuracyPct = s.mcqAttempts > 0 ? Math.round((s.mcqCorrect / s.mcqAttempts) * 100) : 0;
  }

  const subjects = Object.values(subjectMap);
  const sortedByCompletion = [...subjects].sort(
    (a, b) => a.completedUnits / Math.max(1, a.totalUnits) - b.completedUnits / Math.max(1, b.totalUnits)
  );
  const weakestSubjects = sortedByCompletion.slice(0, 3);
  const strongestSubjects = [...sortedByCompletion].reverse().slice(0, 3);

  const now = new Date();
  const dueFlashcards =
    totalFlashcards -
    flashcardReviews.filter((r) => new Date(r.dueAt) > now).length;
  const flashcardRetentionPct =
    flashcardReviews.length > 0
      ? Math.round(
          (flashcardReviews.filter((r) => r.lastRating >= 4).length / flashcardReviews.length) * 100
        )
      : 0;

  const totalStudyMinutes = studyLogs.reduce((sum, l) => sum + l.minutesSpent, 0);

  // 7-day study trend
  const dailyTrend: { date: string; minutes: number }[] = [];
  for (let i = 6; i >= 0; i--) {
    const d = new Date(Date.now() - i * 86400000);
    const key = d.toISOString().slice(0, 10);
    const mins = studyLogs
      .filter((l) => l.loggedDate.toISOString().slice(0, 10) === key)
      .reduce((sum, l) => sum + l.minutesSpent, 0);
    dailyTrend.push({ date: key.slice(5), minutes: mins });
  }

  const recommendations: string[] = [];
  if (weakestSubjects[0]) {
    recommendations.push(
      `सबैभन्दा कम पूरा भएको क्षेत्र "${weakestSubjects[0].labelNe}" मा यस हप्ता कम्तीमा २ एकाइ अध्ययन गर्नुहोस्।`
    );
  }
  if (dueFlashcards > 0) {
    recommendations.push(`${dueFlashcards} वटा फ्ल्यासकार्ड आज पुनरावलोकन (SM-2) का लागि बाँकी छन्।`);
  }
  if (mockAttempts.length === 0) {
    recommendations.push("आफ्नो आधारभूत स्तर मापन गर्न प्रथम पत्र (AAT) को ९०-मिनेट नमुना परीक्षा दिनुहोस्।");
  } else if (mcqAccuracyPct < 70) {
    recommendations.push("MCQ शुद्धता ७०% भन्दा कम छ; २०% नेगेटिभ मार्किङबाट बच्न गलत प्रश्न सङ्ग्रह पुनरावलोकन गर्नुहोस्।");
  } else {
    recommendations.push("तपाईंको MCQ शुद्धता उत्कृष्ट छ! अब द्वितीय–चौथो पत्रको १० अङ्क विषयगत लेखन अभ्यास बढाउनुहोस्।");
  }

  return NextResponse.json({
    overview: {
      totalUnits,
      completedUnits,
      syllabusCompletionPct: totalUnits > 0 ? Math.round((completedUnits / totalUnits) * 100) : 0,
      totalMcqAttempts,
      mcqAccuracyPct,
      mockCount: mockAttempts.length,
      avgMockScore:
        mockAttempts.length > 0
          ? Number((mockAttempts.reduce((s, m) => s + m.score, 0) / mockAttempts.length).toFixed(2))
          : 0,
      dueFlashcards,
      flashcardRetentionPct,
      totalStudyHours: Number((totalStudyMinutes / 60).toFixed(1)),
      streakDays: user.streakDays,
    },
    subjects,
    weakestSubjects,
    strongestSubjects,
    dailyTrend,
    mockTrend: mockAttempts.map((m) => ({
      date: m.submittedAt.toISOString().slice(5, 10),
      score: m.score,
      accuracyPct: m.accuracyPct,
    })),
    recommendations,
  });
}
