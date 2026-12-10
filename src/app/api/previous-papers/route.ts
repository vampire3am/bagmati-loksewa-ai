import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export async function GET() {
  const papers = await prisma.previousPaper.findMany({
    orderBy: [{ yearBS: "desc" }, { paperCode: "asc" }],
  });

  return NextResponse.json({
    papers: papers.map((p) => ({
      ...p,
      questions: JSON.parse(p.questionsJson),
      topicFrequency: JSON.parse(p.topicFrequencyJson),
    })),
  });
}
