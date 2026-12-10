import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/db";
import { getActiveOrDemoUser } from "@/lib/auth/session";
import { calculateSm2 } from "@/lib/sm2";

const reviewSchema = z.object({
  action: z.literal("review"),
  flashcardId: z.string().min(1),
  rating: z.number().int().min(0).max(5), // 0=Don't Know, 3=Hard, 4=Medium, 5=Easy
});

const createCardSchema = z.object({
  action: z.literal("create"),
  category: z.string().min(2).max(80),
  frontNe: z.string().min(2).max(500),
  frontEn: z.string().max(500).optional(),
  backNe: z.string().min(2).max(1200),
  backEn: z.string().max(1200).optional(),
  hintNe: z.string().max(200).optional(),
});

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const category = searchParams.get("category");
  const dueOnly = searchParams.get("dueOnly") === "true";

  const user = await getActiveOrDemoUser();
  const cards = await prisma.flashcard.findMany({
    where: {
      ...(category && category !== "ALL" ? { category } : {}),
      OR: [{ createdByUserId: null }, ...(user ? [{ createdByUserId: user.id }] : [])],
    },
    include: {
      unit: { select: { code: true, titleNe: true } },
      reviews: user ? { where: { userId: user.id } } : false,
    },
    orderBy: { createdAt: "desc" },
  });

  const now = new Date();
  const enriched = cards.map((card) => {
    const rev = Array.isArray(card.reviews) ? card.reviews[0] : undefined;
    const isDue = !rev || new Date(rev.dueAt) <= now;
    return {
      id: card.id,
      category: card.category,
      frontNe: card.frontNe,
      frontEn: card.frontEn,
      backNe: card.backNe,
      backEn: card.backEn,
      hintNe: card.hintNe,
      unitCode: card.unit?.code ?? null,
      isPersonal: Boolean(card.createdByUserId),
      isDue,
      review: rev ?? { easeFactor: 2.5, intervalDays: 0, repetitions: 0, dueAt: now.toISOString(), lastRating: 0 },
    };
  });

  const filtered = dueOnly ? enriched.filter((c) => c.isDue) : enriched;
  const dueCount = enriched.filter((c) => c.isDue).length;

  return NextResponse.json({
    flashcards: filtered,
    dueCount,
    totalCount: enriched.length,
  });
}

export async function POST(request: Request) {
  const user = await getActiveOrDemoUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  try {
    const body = await request.json();

    if (body?.action === "create") {
      const parsed = createCardSchema.safeParse(body);
      if (!parsed.success) {
        return NextResponse.json({ error: "Invalid flashcard fields" }, { status: 400 });
      }
      const created = await prisma.flashcard.create({
        data: {
          category: parsed.data.category,
          frontNe: parsed.data.frontNe,
          frontEn: parsed.data.frontEn || parsed.data.frontNe,
          backNe: parsed.data.backNe,
          backEn: parsed.data.backEn || parsed.data.backNe,
          hintNe: parsed.data.hintNe || "",
          createdByUserId: user.id,
        },
      });
      return NextResponse.json({ flashcard: created }, { status: 201 });
    }

    const parsed = reviewSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid review payload" }, { status: 400 });
    }

    const existing = await prisma.flashcardReview.findUnique({
      where: { userId_flashcardId: { userId: user.id, flashcardId: parsed.data.flashcardId } },
    });

    const next = calculateSm2(
      {
        easeFactor: existing?.easeFactor ?? 2.5,
        intervalDays: existing?.intervalDays ?? 0,
        repetitions: existing?.repetitions ?? 0,
      },
      parsed.data.rating
    );

    const review = await prisma.flashcardReview.upsert({
      where: { userId_flashcardId: { userId: user.id, flashcardId: parsed.data.flashcardId } },
      update: {
        easeFactor: next.easeFactor,
        intervalDays: next.intervalDays,
        repetitions: next.repetitions,
        dueAt: next.dueAt,
        lastRating: parsed.data.rating,
      },
      create: {
        userId: user.id,
        flashcardId: parsed.data.flashcardId,
        easeFactor: next.easeFactor,
        intervalDays: next.intervalDays,
        repetitions: next.repetitions,
        dueAt: next.dueAt,
        lastRating: parsed.data.rating,
      },
    });

    await prisma.studyLog.create({
      data: { userId: user.id, minutesSpent: 2, activityType: "FLASHCARD" },
    });

    return NextResponse.json({ review });
  } catch (error) {
    console.error("Flashcard POST error:", error);
    return NextResponse.json({ error: "Flashcard operation failed" }, { status: 500 });
  }
}
