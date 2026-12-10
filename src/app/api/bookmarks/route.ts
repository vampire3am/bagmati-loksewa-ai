import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/db";
import { getActiveOrDemoUser } from "@/lib/auth/session";

const bookmarkSchema = z.object({
  itemType: z.enum(["TOPIC", "MCQ", "FLASHCARD", "CURRENT_AFFAIRS", "LAW", "PREVIOUS_PAPER"]),
  itemId: z.string().min(1),
  label: z.string().min(1).max(200),
});

export async function GET() {
  const user = await getActiveOrDemoUser();
  if (!user) return NextResponse.json({ bookmarks: [] });

  const bookmarks = await prisma.bookmark.findMany({
    where: { userId: user.id },
    orderBy: { createdAt: "desc" },
  });
  return NextResponse.json({ bookmarks });
}

export async function POST(request: Request) {
  const user = await getActiveOrDemoUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = await request.json();
  const parsed = bookmarkSchema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: "Invalid bookmark" }, { status: 400 });

  const existing = await prisma.bookmark.findUnique({
    where: {
      userId_itemType_itemId: {
        userId: user.id,
        itemType: parsed.data.itemType,
        itemId: parsed.data.itemId,
      },
    },
  });

  if (existing) {
    await prisma.bookmark.delete({ where: { id: existing.id } });
    return NextResponse.json({ bookmarked: false });
  }

  const created = await prisma.bookmark.create({
    data: {
      userId: user.id,
      itemType: parsed.data.itemType,
      itemId: parsed.data.itemId,
      label: parsed.data.label,
    },
  });

  return NextResponse.json({ bookmarked: true, bookmark: created }, { status: 201 });
}
