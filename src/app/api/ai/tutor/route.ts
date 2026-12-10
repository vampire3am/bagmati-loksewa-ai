import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/db";
import { getActiveOrDemoUser } from "@/lib/auth/session";
import { askAiTutor } from "@/lib/ai/provider";
import { checkRateLimit, getClientIp } from "@/lib/security/rate-limit";
import { isTrustedOrigin } from "@/lib/security/origin";

const tutorSchema = z.object({
  prompt: z.string().min(2).max(2500),
  conversationId: z.string().optional(),
  unitId: z.string().nullable().optional(),
  level: z.enum(["beginner", "intermediate", "advanced"]).optional(),
  language: z.enum(["ne", "en", "bilingual"]).optional(),
  mode: z.enum(["explain", "mcq", "ten_mark", "compare", "revision", "legal", "evaluate_answer"]).optional(),
});

export async function GET() {
  const user = await getActiveOrDemoUser();
  if (!user) return NextResponse.json({ conversations: [] });

  const conversations = await prisma.aiConversation.findMany({
    where: { userId: user.id },
    include: {
      messages: { orderBy: { createdAt: "asc" }, take: 30 },
    },
    orderBy: { updatedAt: "desc" },
    take: 15,
  });

  return NextResponse.json({
    conversations: conversations.map((c) => ({
      ...c,
      messages: c.messages.map((m) => ({
        ...m,
        citations: JSON.parse(m.citationsJson),
      })),
    })),
  });
}

export async function POST(request: Request) {
  if (!isTrustedOrigin(request)) {
    return NextResponse.json({ error: "Forbidden cross-origin request" }, { status: 403 });
  }
  const rl = checkRateLimit(`ai:${getClientIp(request)}`, 20, 60_000);
  if (!rl.allowed) {
    return NextResponse.json({ error: "AI rate limit exceeded. Please wait a moment." }, { status: 429 });
  }

  const user = await getActiveOrDemoUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  try {
    const body = await request.json();
    const parsed = tutorSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid question", details: parsed.error.flatten() }, { status: 400 });
    }

    let convId = parsed.data.conversationId;
    if (!convId) {
      const conv = await prisma.aiConversation.create({
        data: {
          userId: user.id,
          unitId: parsed.data.unitId ?? null,
          title: parsed.data.prompt.slice(0, 70),
        },
      });
      convId = conv.id;
    }

    await prisma.aiMessage.create({
      data: {
        conversationId: convId,
        role: "USER",
        content: parsed.data.prompt,
      },
    });

    const aiRes = await askAiTutor({
      prompt: parsed.data.prompt,
      unitId: parsed.data.unitId,
      level: parsed.data.level ?? "intermediate",
      language: parsed.data.language ?? (user.preferredLang as "ne" | "en" | "bilingual"),
      mode: parsed.data.mode ?? "explain",
    });

    const assistantMsg = await prisma.aiMessage.create({
      data: {
        conversationId: convId,
        role: "ASSISTANT",
        content: aiRes.answer,
        citationsJson: JSON.stringify(aiRes.citations),
        provider: aiRes.provider,
      },
    });

    await prisma.aiConversation.update({
      where: { id: convId },
      data: { updatedAt: new Date() },
    });

    await prisma.studyLog.create({
      data: { userId: user.id, unitId: parsed.data.unitId ?? null, minutesSpent: 5, activityType: "AI_TUTOR" },
    });

    return NextResponse.json({
      conversationId: convId,
      message: {
        ...assistantMsg,
        citations: aiRes.citations,
      },
      provider: aiRes.provider,
      verificationNotice: aiRes.verificationNotice,
    });
  } catch (error) {
    console.error("AI Tutor POST error:", error);
    return NextResponse.json({ error: "AI Tutor encountered an error" }, { status: 500 });
  }
}
