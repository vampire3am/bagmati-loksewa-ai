import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { getActiveOrDemoUser } from "@/lib/auth/session";
import { SUBJECT_AREA_LABELS } from "../../../../prisma/data/official-syllabus";

export async function GET() {
  try {
    const user = await getActiveOrDemoUser();

    const version = await prisma.syllabusVersion.findFirst({
      where: { isCurrent: true },
      include: {
        papers: {
          orderBy: { sortOrder: "asc" },
          include: {
            sections: {
              orderBy: { sortOrder: "asc" },
              include: {
                units: {
                  orderBy: { sortOrder: "asc" },
                  include: {
                    textbookTopic: {
                      select: { id: true, slug: true, verificationStatus: true, updatedAt: true },
                    },
                    _count: { select: { mcqQuestions: true, flashcards: true } },
                  },
                },
              },
            },
          },
        },
      },
    });

    if (!version) {
      return NextResponse.json({ error: "Syllabus not seeded" }, { status: 404 });
    }

    const progressList = user
      ? await prisma.topicProgress.findMany({ where: { userId: user.id } })
      : [];
    const progressByUnit = new Map(progressList.map((p) => [p.unitId, p]));

    let totalUnits = 0;
    let completedUnits = 0;
    let inProgressUnits = 0;
    let revisedUnits = 0;
    let unitsWithTextbook = 0;
    let humanVerifiedUnits = 0;
    let unitsWithMcqs = 0;
    const subjectStats: Record<
      string,
      { total: number; completed: number; mcqCount: number; labelNe: string; labelEn: string; color: string }
    > = {};

    const enrichedPapers = version.papers.map((paper) => ({
      ...paper,
      sections: paper.sections.map((section) => ({
        ...section,
        units: section.units.map((unit) => {
          totalUnits++;
          const prog = progressByUnit.get(unit.id);
          const status = prog?.status ?? "NOT_STARTED";
          if (status === "COMPLETED" || status === "REVISED") completedUnits++;
          if (status === "IN_PROGRESS") inProgressUnits++;
          if (status === "REVISED") revisedUnits++;
          if (unit.textbookTopic) {
            unitsWithTextbook++;
            if (
              unit.textbookTopic.verificationStatus === "HUMAN_VERIFIED" ||
              unit.textbookTopic.verificationStatus === "PUBLISHED"
            ) {
              humanVerifiedUnits++;
            }
          }
          if (unit._count.mcqQuestions > 0) unitsWithMcqs++;

          if (!subjectStats[unit.subjectArea]) {
            const meta = SUBJECT_AREA_LABELS[unit.subjectArea] ?? {
              ne: unit.subjectArea,
              en: unit.subjectArea,
              color: "#6366f1",
            };
            subjectStats[unit.subjectArea] = {
              total: 0,
              completed: 0,
              mcqCount: 0,
              labelNe: meta.ne,
              labelEn: meta.en,
              color: meta.color,
            };
          }
          subjectStats[unit.subjectArea].total++;
          if (status === "COMPLETED" || status === "REVISED") {
            subjectStats[unit.subjectArea].completed++;
          }
          subjectStats[unit.subjectArea].mcqCount += unit._count.mcqQuestions;

          return {
            ...unit,
            subtopicsNe: JSON.parse(unit.subtopicsNe) as string[],
            subtopicsEn: JSON.parse(unit.subtopicsEn) as string[],
            progress: prog ?? { status: "NOT_STARTED", masteryPercent: 0, revisionCount: 0 },
          };
        }),
      })),
    }));

    return NextResponse.json({
      version: {
        ...version,
        papers: enrichedPapers,
      },
      summary: {
        totalPapers: version.papers.length,
        totalSubjects: Object.keys(subjectStats).length,
        totalUnits,
        completedUnits,
        inProgressUnits,
        revisedUnits,
        remainingUnits: totalUnits - completedUnits,
        completionPct: totalUnits > 0 ? Math.round((completedUnits / totalUnits) * 100) : 0,
        textbookCoveragePct: totalUnits > 0 ? Math.round((unitsWithTextbook / totalUnits) * 100) : 0,
        humanVerifiedUnits,
        unitsWithMcqs,
      },
      subjectStats,
    });
  } catch (error) {
    console.error("Syllabus GET error:", error);
    return NextResponse.json({ error: "Failed to load syllabus" }, { status: 500 });
  }
}
