import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/db";
import { getActiveOrDemoUser } from "@/lib/auth/session";

const progressSchema = z.object({
  unitId: z.string().min(1),
  status: z.enum(["NOT_STARTED", "IN_PROGRESS", "COMPLETED", "REVISED"]),
  masteryPercent: z.number().min(0).max(100).optional(),
  notes: z.string().max(4000).optional(),
  minutesSpent: z.number().min(0).max(480).optional(),
});

export async function POST(request: Request) {
  const user = await getActiveOrDemoUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  try {
    const body = await request.json();
    const parsed = progressSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid progress data" }, { status: 400 });
    }

    const existing = await prisma.topicProgress.findUnique({
      where: { userId_unitId: { userId: user.id, unitId: parsed.data.unitId } },
    });

    const mastery =
      parsed.data.masteryPercent ??
      (parsed.data.status === "REVISED"
        ? 95
        : parsed.data.status === "COMPLETED"
        ? 80
        : parsed.data.status === "IN_PROGRESS"
        ? 40
        : 0);

    const record = await prisma.topicProgress.upsert({
      where: { userId_unitId: { userId: user.id, unitId: parsed.data.unitId } },
      update: {
        status: parsed.data.status,
        masteryPercent: mastery,
        revisionCount:
          parsed.data.status === "REVISED"
            ? (existing?.revisionCount ?? 0) + 1
            : existing?.revisionCount ?? 0,
        lastStudiedAt: new Date(),
        ...(parsed.data.notes !== undefined ? { notes: parsed.data.notes } : {}),
      },
      create: {
        userId: user.id,
        unitId: parsed.data.unitId,
        status: parsed.data.status,
        masteryPercent: mastery,
        revisionCount: parsed.data.status === "REVISED" ? 1 : 0,
        lastStudiedAt: new Date(),
        notes: parsed.data.notes ?? "",
      },
    });

    if (parsed.data.minutesSpent && parsed.data.minutesSpent > 0) {
      await prisma.studyLog.create({
        data: {
          userId: user.id,
          unitId: parsed.data.unitId,
          minutesSpent: parsed.data.minutesSpent,
          activityType: "TEXTBOOK",
        },
      });
    }

    return NextResponse.json({ progress: record });
  } catch (error) {
    console.error("Progress POST error:", error);
    return NextResponse.json({ error: "Failed to save progress" }, { status: 500 });
  }
}
