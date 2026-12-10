import fs from "node:fs/promises";
import path from "node:path";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  const version = await prisma.syllabusVersion.findFirst({
    where: { isCurrent: true },
    include: {
      papers: {
        orderBy: { sortOrder: "asc" },
        include: {
          sections: {
            orderBy: { sortOrder: "asc" },
            include: {
              units: {
                orderBy: { sortOrder: "asc" },
                include: {
                  textbookTopic: true,
                  _count: { select: { mcqQuestions: true, flashcards: true } },
                },
              },
            },
          },
        },
      },
    },
  });

  if (!version) throw new Error("No syllabus version found.");

  let total = 0;
  let withTextbook = 0;
  let humanVerified = 0;
  const lines: string[] = [
    "# BAGMATI LOKSEWA AI — Official Syllabus Content Completeness Report",
    "",
    `- **Official Syllabus:** ${version.titleNe}`,
    `- **Effective Date:** ${version.effectiveDateBS} (${version.effectiveDateAD})`,
    `- **Official PDF Source:** ${version.sourceUrl}`,
    `- **Generated At:** ${new Date().toISOString()}`,
    "",
    "| Unit Code | Paper | Official Title (Nepali) | Textbook | Verification Status | MCQs | Flashcards |",
    "| :--- | :--- | :--- | :---: | :---: | :---: | :---: |",
  ];

  for (const p of version.papers) {
    for (const s of p.sections) {
      for (const u of s.units) {
        total++;
        const hasTb = Boolean(u.textbookTopic);
        if (hasTb) withTextbook++;
        const st = u.textbookTopic?.verificationStatus ?? "MISSING";
        if (st === "HUMAN_VERIFIED" || st === "PUBLISHED") humanVerified++;
        lines.push(
          `| \`${u.code}\` | ${p.code} | ${u.titleNe} | ${hasTb ? "✅" : "❌"} | ${st} | ${u._count.mcqQuestions} | ${u._count.flashcards} |`
        );
      }
    }
  }

  lines.splice(
    6,
    0,
    `- **Total Official Syllabus Units:** ${total}`,
    `- **Units Mapped with Digital Textbook Chapters:** ${withTextbook}/${total} (${Math.round((withTextbook / total) * 100)}%)`,
    `- **Human Verified Deep Chapters:** ${humanVerified} | **AI Reviewed (Ready for Human Verification in Admin CMS):** ${withTextbook - humanVerified}`,
    ""
  );

  const outPath = path.join(process.cwd(), "docs", "CONTENT_COMPLETENESS_REPORT.md");
  await fs.writeFile(outPath, lines.join("\n"), "utf-8");
  console.log(`✅ Completeness report written to ${outPath} (${withTextbook}/${total} units mapped).`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
