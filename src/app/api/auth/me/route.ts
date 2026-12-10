import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/db";
import { getActiveOrDemoUser, getCurrentUser } from "@/lib/auth/session";

const updateSchema = z.object({
  name: z.string().min(2).max(100).optional(),
  preferredLang: z.enum(["ne", "en", "bilingual"]).optional(),
  dailyStudyHours: z.number().min(0.5).max(16).optional(),
  targetExamDate: z.string().nullable().optional(),
});

export async function GET() {
  const authenticated = await getCurrentUser();
  const active = authenticated ?? (await getActiveOrDemoUser());
  return NextResponse.json({
    authenticated: Boolean(authenticated),
    user: active,
  });
}

export async function PATCH(request: Request) {
  const user = await getActiveOrDemoUser();
  if (!user) return NextResponse.json({ error: "No user found" }, { status: 401 });

  try {
    const body = await request.json();
    const parsed = updateSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid settings", details: parsed.error.flatten() }, { status: 400 });
    }

    const updated = await prisma.user.update({
      where: { id: user.id },
      data: {
        ...(parsed.data.name ? { name: parsed.data.name } : {}),
        ...(parsed.data.preferredLang ? { preferredLang: parsed.data.preferredLang } : {}),
        ...(parsed.data.dailyStudyHours !== undefined ? { dailyStudyHours: parsed.data.dailyStudyHours } : {}),
        ...(parsed.data.targetExamDate !== undefined
          ? { targetExamDate: parsed.data.targetExamDate ? new Date(parsed.data.targetExamDate) : null }
          : {}),
      },
      select: {
        id: true,
        email: true,
        name: true,
        role: true,
        preferredLang: true,
        dailyStudyHours: true,
        targetExamDate: true,
        streakDays: true,
      },
    });

    return NextResponse.json({ user: updated });
  } catch (error) {
    console.error("Update user error:", error);
    return NextResponse.json({ error: "Failed to update settings" }, { status: 500 });
  }
}
