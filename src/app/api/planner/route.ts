import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/db";
import { getActiveOrDemoUser } from "@/lib/auth/session";

const createPlanSchema = z.object({
  action: z.literal("create"),
  title: z.string().min(2).max(200),
  scheduledDate: z.string(),
  plannedMinutes: z.number().int().min(10).max(480).default(45),
  itemType: z.enum(["STUDY", "REVISION", "MCQ", "FLASHCARD", "MOCK", "GK"]).default("STUDY"),
});

const togglePlanSchema = z.object({
  action: z.literal("toggle"),
  id: z.string().min(1),
});

export async function GET() {
  const user = await getActiveOrDemoUser();
  if (!user) return NextResponse.json({ items: [], daysRemaining: 90 });

  const items = await prisma.studyPlanItem.findMany({
    where: { userId: user.id },
    include: { unit: { select: { code: true, titleNe: true } } },
    orderBy: [{ scheduledDate: "asc" }, { createdAt: "asc" }],
  });

  const target = user.targetExamDate ? new Date(user.targetExamDate) : new Date(Date.now() + 75 * 86400000);
  const daysRemaining = Math.max(0, Math.ceil((target.getTime() - Date.now()) / 86400000));

  return NextResponse.json({
    items,
    daysRemaining,
    dailyStudyHours: user.dailyStudyHours,
    streakDays: user.streakDays,
    targetExamDate: target.toISOString(),
  });
}

export async function POST(request: Request) {
  const user = await getActiveOrDemoUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = await request.json();

  if (body?.action === "toggle") {
    const parsed = togglePlanSchema.safeParse(body);
    if (!parsed.success) return NextResponse.json({ error: "Invalid toggle" }, { status: 400 });
    const item = await prisma.studyPlanItem.findFirst({ where: { id: parsed.data.id, userId: user.id } });
    if (!item) return NextResponse.json({ error: "Not found" }, { status: 404 });
    const updated = await prisma.studyPlanItem.update({
      where: { id: item.id },
      data: { completed: !item.completed, completedAt: !item.completed ? new Date() : null },
    });
    return NextResponse.json({ item: updated });
  }

  if (body?.action === "generate") {
    // Intelligent personalized 7-day plan based on uncompleted units & daily study hours
    const progress = await prisma.topicProgress.findMany({ where: { userId: user.id } });
    const completedIds = new Set(
      progress.filter((p) => p.status === "COMPLETED" || p.status === "REVISED").map((p) => p.unitId)
    );
    const remainingUnits = await prisma.syllabusUnit.findMany({
      where: { id: { notIn: Array.from(completedIds) } },
      take: 7,
      orderBy: { code: "asc" },
    });

    const dailyMins = Math.round((user.dailyStudyHours || 4) * 60);
    const createdItems = [];
    for (let i = 0; i < remainingUnits.length; i++) {
      const dt = new Date(Date.now() + i * 86400000);
      const u = remainingUnits[i];
      const item = await prisma.studyPlanItem.create({
        data: {
          userId: user.id,
          unitId: u.id,
          title: `अध्ययन (${u.code}): ${u.titleNe}`,
          scheduledDate: dt,
          plannedMinutes: Math.min(120, Math.round(dailyMins * 0.5)),
          itemType: "STUDY",
        },
      });
      createdItems.push(item);
    }
    return NextResponse.json({ generated: createdItems.length, items: createdItems }, { status: 201 });
  }

  const parsed = createPlanSchema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: "Invalid study plan item" }, { status: 400 });

  const item = await prisma.studyPlanItem.create({
    data: {
      userId: user.id,
      title: parsed.data.title,
      scheduledDate: new Date(parsed.data.scheduledDate),
      plannedMinutes: parsed.data.plannedMinutes,
      itemType: parsed.data.itemType,
    },
  });

  return NextResponse.json({ item }, { status: 201 });
}
