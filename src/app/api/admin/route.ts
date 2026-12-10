import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth/session";
import { computeLocalEmbedding } from "@/lib/ai/vector-store";
import { isTrustedOrigin } from "@/lib/security/origin";

export async function GET() {
  const authed = await getCurrentUser();
  const isAdmin = authed && (authed.role === "ADMIN" || authed.role === "REVIEWER");

  const [topics, users, syncLogs, configRow, mcqCount, flashcardCount, lawCount, chunkCount] =
    await Promise.all([
      prisma.textbookTopic.findMany({
        include: {
          unit: {
            select: {
              code: true,
              subjectArea: true,
              isOfficialSyllabus: true,
              section: { select: { paper: { select: { code: true, titleNe: true } } } },
              _count: { select: { mcqQuestions: true, flashcards: true } },
            },
          },
        },
        orderBy: { unit: { code: "asc" } },
      }),
      prisma.user.findMany({
        select: { id: true, name: true, email: true, role: true, streakDays: true, createdAt: true },
        orderBy: { createdAt: "desc" },
      }),
      prisma.syncLog.findMany({ orderBy: { syncedAt: "desc" }, take: 15 }),
      prisma.systemConfig.findUnique({ where: { key: "exam_rules" } }),
      prisma.mcqQuestion.count(),
      prisma.flashcard.count(),
      prisma.legalAct.count(),
      prisma.knowledgeChunk.count(),
    ]);

  const statusCounts = {
    DRAFT: topics.filter((t) => t.verificationStatus === "DRAFT").length,
    AI_REVIEWED: topics.filter((t) => t.verificationStatus === "AI_REVIEWED").length,
    HUMAN_VERIFIED: topics.filter((t) => t.verificationStatus === "HUMAN_VERIFIED").length,
    PUBLISHED: topics.filter((t) => t.verificationStatus === "PUBLISHED").length,
  };

  return NextResponse.json({
    isAdmin: Boolean(isAdmin),
    stats: {
      totalTopics: topics.length,
      mcqCount,
      flashcardCount,
      lawCount,
      chunkCount,
      userCount: users.length,
      statusCounts,
    },
    examRules: configRow ? JSON.parse(configRow.valueJson) : { paper1NegativeMarkingPct: 20 },
    completenessReport: topics.map((t) => ({
      id: t.id,
      slug: t.slug,
      unitCode: t.unit.code,
      paperCode: t.unit.section.paper.code,
      subjectArea: t.unit.subjectArea,
      titleNe: t.titleNe,
      isOfficialSyllabus: t.isOfficialSyllabus,
      verificationStatus: t.verificationStatus,
      mcqCount: t.unit._count.mcqQuestions,
      flashcardCount: t.unit._count.flashcards,
      lastReviewedAt: t.lastReviewedAt,
    })),
    users: isAdmin ? users : [],
    syncLogs,
  });
}

const workflowSchema = z.object({
  action: z.literal("update_topic_status"),
  topicId: z.string().min(1),
  verificationStatus: z.enum(["DRAFT", "AI_REVIEWED", "HUMAN_VERIFIED", "PUBLISHED"]),
});

const rulesSchema = z.object({
  action: z.literal("update_exam_rules"),
  paper1NegativeMarkingPct: z.number().min(0).max(50),
  paper1PassMarks: z.number().min(20).max(80).optional(),
  paper1DurationMinutes: z.number().min(30).max(180).optional(),
});

const addMcqSchema = z.object({
  action: z.literal("add_mcq"),
  unitCode: z.string().min(1),
  questionNe: z.string().min(5),
  questionEn: z.string().optional(),
  options: z.array(z.string().min(1)).length(4),
  correctIndex: z.number().int().min(0).max(3),
  explanationNe: z.string().min(5),
  source: z.string().min(2),
  difficulty: z.enum(["LEVEL_1", "LEVEL_2", "HARD"]).default("LEVEL_1"),
});

export async function POST(request: Request) {
  if (!isTrustedOrigin(request)) {
    return NextResponse.json({ error: "Forbidden cross-origin request" }, { status: 403 });
  }
  const authed = await getCurrentUser();
  if (!authed || (authed.role !== "ADMIN" && authed.role !== "REVIEWER")) {
    return NextResponse.json(
      { error: "प्रशासक अनुमति आवश्यक छ। कृपया /settings मा Admin खाताबाट लगइन गर्नुहोस्।" },
      { status: 403 }
    );
  }
  const active = authed;

  try {
    const body = await request.json();

    if (body?.action === "update_topic_status") {
      const parsed = workflowSchema.safeParse(body);
      if (!parsed.success) return NextResponse.json({ error: "Invalid status update" }, { status: 400 });
      const updated = await prisma.textbookTopic.update({
        where: { id: parsed.data.topicId },
        data: {
          verificationStatus: parsed.data.verificationStatus,
          lastReviewedBy: active.name,
          lastReviewedAt: new Date(),
        },
      });
      return NextResponse.json({ topic: updated });
    }

    if (body?.action === "update_exam_rules") {
      const parsed = rulesSchema.safeParse(body);
      if (!parsed.success) return NextResponse.json({ error: "Invalid exam rules" }, { status: 400 });
      const existing = await prisma.systemConfig.findUnique({ where: { key: "exam_rules" } });
      const merged = {
        ...(existing ? JSON.parse(existing.valueJson) : {}),
        paper1NegativeMarkingPct: parsed.data.paper1NegativeMarkingPct,
        ...(parsed.data.paper1PassMarks ? { paper1PassMarks: parsed.data.paper1PassMarks } : {}),
        ...(parsed.data.paper1DurationMinutes ? { paper1DurationMinutes: parsed.data.paper1DurationMinutes } : {}),
      };
      await prisma.systemConfig.upsert({
        where: { key: "exam_rules" },
        update: { valueJson: JSON.stringify(merged) },
        create: { key: "exam_rules", valueJson: JSON.stringify(merged) },
      });
      return NextResponse.json({ examRules: merged });
    }

    if (body?.action === "add_mcq") {
      const parsed = addMcqSchema.safeParse(body);
      if (!parsed.success) return NextResponse.json({ error: "Invalid MCQ fields", details: parsed.error.flatten() }, { status: 400 });
      const unit = await prisma.syllabusUnit.findUnique({ where: { code: parsed.data.unitCode } });
      if (!unit) return NextResponse.json({ error: "Syllabus unit code not found" }, { status: 404 });

      const mcq = await prisma.mcqQuestion.create({
        data: {
          unitId: unit.id,
          subjectArea: unit.subjectArea,
          difficulty: parsed.data.difficulty,
          questionNe: parsed.data.questionNe,
          questionEn: parsed.data.questionEn || parsed.data.questionNe,
          optionsJson: JSON.stringify(parsed.data.options.map((o) => ({ ne: o, en: o }))),
          correctIndex: parsed.data.correctIndex,
          explanationNe: parsed.data.explanationNe,
          explanationEn: parsed.data.explanationNe,
          source: parsed.data.source,
          isPreviousYear: false,
          verificationStatus: "PUBLISHED",
        },
      });

      // Also index MCQ explanation into RAG vector store
      const chunkText = `${mcq.questionNe} ${mcq.explanationNe}`;
      await prisma.knowledgeChunk.create({
        data: {
          sourceType: "TEXTBOOK",
          sourceId: mcq.id,
          unitId: unit.id,
          title: `MCQ (${unit.code})`,
          language: "ne",
          content: chunkText,
          citation: mcq.source,
          sourceUrl: "https://spsc.bagamati.gov.np/",
          verified: true,
          embeddingJson: JSON.stringify(computeLocalEmbedding(chunkText)),
        },
      });

      return NextResponse.json({ mcq }, { status: 201 });
    }

    return NextResponse.json({ error: "Unknown admin action" }, { status: 400 });
  } catch (error) {
    console.error("Admin POST error:", error);
    return NextResponse.json({ error: "Admin action failed" }, { status: 500 });
  }
}
