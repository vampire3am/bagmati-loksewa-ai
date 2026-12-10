import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { getActiveOrDemoUser } from "@/lib/auth/session";

export async function GET(
  _request: Request,
  context: { params: Promise<{ slug: string }> }
) {
  try {
    const { slug } = await context.params;
    const user = await getActiveOrDemoUser();

    const topic = await prisma.textbookTopic.findUnique({
      where: { slug: slug.toLowerCase() },
      include: {
        unit: {
          include: {
            section: { include: { paper: true } },
            mcqQuestions: { take: 10 },
            flashcards: { take: 10 },
          },
        },
      },
    });

    if (!topic) {
      return NextResponse.json({ error: "Topic not found" }, { status: 404 });
    }

    const progress = user
      ? await prisma.topicProgress.findUnique({
          where: { userId_unitId: { userId: user.id, unitId: topic.unitId } },
        })
      : null;

    const bookmark = user
      ? await prisma.bookmark.findUnique({
          where: {
            userId_itemType_itemId: {
              userId: user.id,
              itemType: "TOPIC",
              itemId: topic.slug,
            },
          },
        })
      : null;

    const relatedLaws = await prisma.legalAct.findMany({
      where: { mappedUnitCode: topic.unit.code },
    });

    return NextResponse.json({
      topic: {
        id: topic.id,
        slug: topic.slug,
        unitId: topic.unitId,
        unitCode: topic.unit.code,
        subjectArea: topic.unit.subjectArea,
        titleNe: topic.titleNe,
        titleEn: topic.titleEn,
        verificationStatus: topic.verificationStatus,
        isOfficialSyllabus: topic.isOfficialSyllabus,
        content: JSON.parse(topic.contentJson),
        sourceUrls: JSON.parse(topic.sourceUrlsJson),
        lastReviewedBy: topic.lastReviewedBy,
        lastReviewedAt: topic.lastReviewedAt,
        paper: topic.unit.section.paper,
        section: topic.unit.section,
        subtopicsNe: JSON.parse(topic.unit.subtopicsNe),
        subtopicsEn: JSON.parse(topic.unit.subtopicsEn),
        mcqs: topic.unit.mcqQuestions.map((m) => ({
          ...m,
          options: JSON.parse(m.optionsJson),
        })),
        flashcards: topic.unit.flashcards,
        relatedLaws,
      },
      progress: progress ?? { status: "NOT_STARTED", masteryPercent: 0, revisionCount: 0, notes: "" },
      bookmarked: Boolean(bookmark),
    });
  } catch (error) {
    console.error("Topic GET error:", error);
    return NextResponse.json({ error: "Failed to load textbook chapter" }, { status: 500 });
  }
}
