import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const jurisdiction = searchParams.get("jurisdiction");
  const q = searchParams.get("q")?.trim();

  const acts = await prisma.legalAct.findMany({
    where: {
      ...(jurisdiction && jurisdiction !== "ALL" ? { jurisdiction } : {}),
    },
    orderBy: [{ isOfficialSyllabus: "desc" }, { jurisdiction: "asc" }, { titleNe: "asc" }],
  });

  const filtered = q
    ? acts.filter((a) =>
        `${a.titleNe} ${a.titleEn} ${a.purposeNe} ${a.keyProvisionsJson}`.toLowerCase().includes(q.toLowerCase())
      )
    : acts;

  return NextResponse.json({
    laws: filtered.map((a) => ({
      ...a,
      keyProvisions: JSON.parse(a.keyProvisionsJson),
      definitions: JSON.parse(a.definitionsJson),
      authorities: JSON.parse(a.authoritiesJson),
      amendments: JSON.parse(a.amendmentsJson),
      practicalExamples: JSON.parse(a.practicalExamplesJson),
      examQuestions: JSON.parse(a.examQuestionsJson),
    })),
  });
}
