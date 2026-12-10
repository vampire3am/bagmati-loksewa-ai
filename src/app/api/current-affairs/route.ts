import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { syncOfficialBagmatiNotices } from "@/lib/sync/current-affairs";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const category = searchParams.get("category");
  const period = searchParams.get("period");

  const items = await prisma.currentAffair.findMany({
    where: {
      ...(category && category !== "ALL" ? { category } : {}),
      ...(period && period !== "ALL" ? { period } : {}),
    },
    orderBy: { retrievedAt: "desc" },
  });

  const lastSync = await prisma.syncLog.findFirst({
    orderBy: { syncedAt: "desc" },
  });

  const syncLogs = await prisma.syncLog.findMany({
    orderBy: { syncedAt: "desc" },
    take: 8,
  });

  return NextResponse.json({
    items: items.map((i) => ({
      ...i,
      mcqs: JSON.parse(i.mcqJson || "[]"),
    })),
    lastSync,
    syncLogs,
  });
}

export async function POST() {
  const result = await syncOfficialBagmatiNotices();
  return NextResponse.json({ sync: result });
}
