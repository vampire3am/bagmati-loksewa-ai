import { PrismaClient } from "@prisma/client";
import { OFFICIAL_PAPERS, OFFICIAL_SYLLABUS_META } from "./data/official-syllabus";
import { buildTextbookContentForUnit } from "./data/textbook-builder";
import { LEGAL_ACTS_DATA } from "./data/legal-acts";
import { MCQ_BANK_DATA } from "./data/mcq-bank";
import {
  FLASHCARDS_DATA,
  INITIAL_CURRENT_AFFAIRS,
  PREVIOUS_PAPERS_DATA,
} from "./data/flashcards-and-more";
import { hashPassword } from "../src/lib/auth/password";
import { computeLocalEmbedding } from "../src/lib/ai/vector-store";

const prisma = new PrismaClient();

async function main() {
  console.log("🚀 Seeding BAGMATI LOKSEWA AI Database...");

  // 1. System Config (Editable Examination Rules)
  await prisma.systemConfig.upsert({
    where: { key: "exam_rules" },
    update: {},
    create: {
      key: "exam_rules",
      valueJson: JSON.stringify({
        paper1NegativeMarkingPct: 20,
        paper1FullMarks: 100,
        paper1PassMarks: 40,
        paper1DurationMinutes: 90,
        paper1CountsInFinalMeritPct: 100,
        lawCutoffMonthsBeforeExam: 3,
      }),
    },
  });

  // 2. Demo Users (Admin + Student)
  const admin = await prisma.user.upsert({
    where: { email: "admin@bagmatiloksewa.np" },
    update: {},
    create: {
      email: "admin@bagmatiloksewa.np",
      name: "प्रशासक (Admin — Bagmati Loksewa)",
      passwordHash: hashPassword("Admin@2083"),
      role: "ADMIN",
      preferredLang: "ne",
      dailyStudyHours: 5,
      targetExamDate: new Date(Date.now() + 90 * 24 * 60 * 60 * 1000),
      streakDays: 14,
    },
  });

  const student = await prisma.user.upsert({
    where: { email: "student@bagmatiloksewa.np" },
    update: {},
    create: {
      email: "student@bagmatiloksewa.np",
      name: "आरोहण श्रेष्ठ (Section Officer Aspirant)",
      passwordHash: hashPassword("Student@2083"),
      role: "STUDENT",
      preferredLang: "ne",
      dailyStudyHours: 4,
      targetExamDate: new Date(Date.now() + 75 * 24 * 60 * 60 * 1000),
      streakDays: 7,
    },
  });

  // 3. Official Syllabus Version + Hierarchy
  const version = await prisma.syllabusVersion.upsert({
    where: { code: OFFICIAL_SYLLABUS_META.code },
    update: {
      sourceUrl: OFFICIAL_SYLLABUS_META.sourceUrl,
      portalPageUrl: OFFICIAL_SYLLABUS_META.portalPageUrl,
    },
    create: {
      ...OFFICIAL_SYLLABUS_META,
      isCurrent: true,
    },
  });

  const unitIdByCode = new Map<string, string>();
  const paperIdByCode = new Map<string, string>();
  let totalUnits = 0;

  // Clear stale chunks for idempotent re-seeding
  await prisma.knowledgeChunk.deleteMany({});

  for (let pIdx = 0; pIdx < OFFICIAL_PAPERS.length; pIdx++) {
    const p = OFFICIAL_PAPERS[pIdx];
    const paper = await prisma.syllabusPaper.upsert({
      where: { code: p.code },
      update: {
        titleNe: p.titleNe,
        titleEn: p.titleEn,
        fullMarks: p.fullMarks,
        passMarks: p.passMarks,
        durationMinutes: p.durationMinutes,
        negativeMarkingPct: p.negativeMarkingPct,
      },
      create: {
        versionId: version.id,
        paperNumber: p.paperNumber,
        code: p.code,
        phase: p.phase,
        titleNe: p.titleNe,
        titleEn: p.titleEn,
        fullMarks: p.fullMarks,
        passMarks: p.passMarks,
        durationMinutes: p.durationMinutes,
        questionFormatNe: p.questionFormatNe,
        questionFormatEn: p.questionFormatEn,
        negativeMarkingPct: p.negativeMarkingPct,
        sortOrder: pIdx + 1,
      },
    });
    paperIdByCode.set(p.code, paper.id);

    for (let sIdx = 0; sIdx < p.sections.length; sIdx++) {
      const s = p.sections[sIdx];
      const section = await prisma.syllabusSection.upsert({
        where: { code: s.code },
        update: {
          titleNe: s.titleNe,
          titleEn: s.titleEn,
          marks: s.marks,
          questionCount: s.questionCount,
        },
        create: {
          paperId: paper.id,
          code: s.code,
          titleNe: s.titleNe,
          titleEn: s.titleEn,
          marks: s.marks,
          questionCount: s.questionCount,
          marksPerQuestion: s.marksPerQuestion,
          sortOrder: sIdx + 1,
        },
      });

      for (let uIdx = 0; uIdx < s.units.length; uIdx++) {
        const u = s.units[uIdx];
        totalUnits++;
        const unit = await prisma.syllabusUnit.upsert({
          where: { code: u.code },
          update: {
            titleNe: u.titleNe,
            titleEn: u.titleEn,
            subjectArea: u.subjectArea,
            subtopicsNe: JSON.stringify(u.subtopicsNe),
            subtopicsEn: JSON.stringify(u.subtopicsEn),
          },
          create: {
            sectionId: section.id,
            code: u.code,
            subjectArea: u.subjectArea,
            titleNe: u.titleNe,
            titleEn: u.titleEn,
            subtopicsNe: JSON.stringify(u.subtopicsNe),
            subtopicsEn: JSON.stringify(u.subtopicsEn),
            isOfficialSyllabus: u.isOfficialSyllabus,
            sortOrder: uIdx + 1,
          },
        });
        unitIdByCode.set(u.code, unit.id);

        // Digital Textbook Topic for 100% of Official Units
        const built = buildTextbookContentForUnit(u, p.titleNe, s.titleNe);
        const slug = u.code.toLowerCase();
        await prisma.textbookTopic.upsert({
          where: { unitId: unit.id },
          update: {
            titleNe: u.titleNe,
            titleEn: u.titleEn,
            contentJson: JSON.stringify(built.content),
            sourceUrlsJson: JSON.stringify(built.sourceUrls),
          },
          create: {
            unitId: unit.id,
            slug,
            titleNe: u.titleNe,
            titleEn: u.titleEn,
            verificationStatus: built.verificationStatus,
            isOfficialSyllabus: u.isOfficialSyllabus,
            contentJson: JSON.stringify(built.content),
            sourceUrlsJson: JSON.stringify(built.sourceUrls),
            lastReviewedBy: admin.name,
            lastReviewedAt: new Date(),
          },
        });

        // Index into RAG KnowledgeChunk Vector Store
        const chunkText = `${u.titleNe} | ${u.titleEn}. ${built.content.introduction.ne} ${built.content.detailedExplanation.ne} ${u.subtopicsNe.join(" ")} ${u.subtopicsEn.join(" ")}`;
        await prisma.knowledgeChunk.create({
          data: {
            sourceType: "TEXTBOOK",
            sourceId: slug,
            unitId: unit.id,
            title: `${u.code}: ${u.titleNe}`,
            language: "bilingual",
            content: chunkText.slice(0, 1600),
            citation: `आधिकारिक पाठ्यक्रम (${u.code}) — ${p.titleNe}`,
            sourceUrl: OFFICIAL_SYLLABUS_META.sourceUrl,
            verified: built.verificationStatus === "HUMAN_VERIFIED",
            embeddingJson: JSON.stringify(computeLocalEmbedding(chunkText)),
          },
        });
      }
    }
  }

  // 4. Legal Framework Acts
  for (const act of LEGAL_ACTS_DATA) {
    await prisma.legalAct.upsert({
      where: { slug: act.slug },
      update: {
        purposeNe: act.purposeNe,
        keyProvisionsJson: JSON.stringify(act.keyProvisions),
      },
      create: {
        slug: act.slug,
        titleNe: act.titleNe,
        titleEn: act.titleEn,
        yearBS: act.yearBS,
        jurisdiction: act.jurisdiction,
        isOfficialSyllabus: act.isOfficialSyllabus,
        mappedUnitCode: act.mappedUnitCode,
        purposeNe: act.purposeNe,
        purposeEn: act.purposeEn,
        scopeNe: act.scopeNe,
        scopeEn: act.scopeEn,
        keyProvisionsJson: JSON.stringify(act.keyProvisions),
        definitionsJson: JSON.stringify(act.definitions),
        authoritiesJson: JSON.stringify(act.authorities),
        amendmentsJson: JSON.stringify(act.amendments),
        practicalExamplesJson: JSON.stringify(act.practicalExamples),
        examQuestionsJson: JSON.stringify(act.examQuestions),
        sourceUrl: act.sourceUrl,
        verificationStatus: "HUMAN_VERIFIED",
      },
    });

    const lawChunk = `${act.titleNe} (${act.titleEn}) ${act.yearBS}. ${act.purposeNe} ${act.keyProvisions.map((k) => `${k.section}: ${k.summaryNe}`).join(" ")}`;
    await prisma.knowledgeChunk.create({
      data: {
        sourceType: "LAW",
        sourceId: act.slug,
        unitId: unitIdByCode.get(act.mappedUnitCode) ?? null,
        title: act.titleNe,
        language: "bilingual",
        content: lawChunk.slice(0, 1600),
        citation: `${act.titleNe} (${act.jurisdiction === "BAGMATI_PROVINCE" ? "बागमती प्रदेश ऐन" : "सङ्घीय ऐन"})`,
        sourceUrl: act.sourceUrl,
        verified: true,
        embeddingJson: JSON.stringify(computeLocalEmbedding(lawChunk)),
      },
    });
  }

  // 5. MCQ Question Bank (idempotent reset & insert)
  await prisma.mcqQuestion.deleteMany({});
  const insertedMcqIds: string[] = [];
  for (const q of MCQ_BANK_DATA) {
    const unitId = unitIdByCode.get(q.unitCode) ?? Array.from(unitIdByCode.values())[0];
    const created = await prisma.mcqQuestion.create({
      data: {
        unitId,
        subjectArea: q.subjectArea,
        difficulty: q.difficulty,
        questionNe: q.questionNe,
        questionEn: q.questionEn,
        optionsJson: JSON.stringify(q.options),
        correctIndex: q.correctIndex,
        explanationNe: q.explanationNe,
        explanationEn: q.explanationEn,
        source: q.source,
        isPreviousYear: q.isPreviousYear,
        verifiedYearBS: q.verifiedYearBS ?? null,
        verificationStatus: "PUBLISHED",
      },
    });
    insertedMcqIds.push(created.id);
  }

  // 6. Flashcards
  await prisma.flashcard.deleteMany({ where: { createdByUserId: null } });
  for (const fc of FLASHCARDS_DATA) {
    await prisma.flashcard.create({
      data: {
        unitId: unitIdByCode.get(fc.unitCode) ?? null,
        category: fc.category,
        frontNe: fc.frontNe,
        frontEn: fc.frontEn,
        backNe: fc.backNe,
        backEn: fc.backEn,
        hintNe: fc.hintNe,
        isAutoGenerated: false,
      },
    });
  }

  // 7. Current Affairs & SyncLog
  const existingCa = await prisma.currentAffair.count();
  if (existingCa === 0) {
    for (const ca of INITIAL_CURRENT_AFFAIRS) {
      await prisma.currentAffair.create({ data: ca });
    }
  }
  const existingSync = await prisma.syncLog.count();
  if (existingSync === 0) {
    await prisma.syncLog.create({
      data: {
        sourceName: "प्रदेश लोक सेवा आयोग, बागमती प्रदेश (Initial Verified Import)",
        sourceUrl: "https://spsc.bagamati.gov.np/",
        status: "SUCCESS",
        itemsFetched: INITIAL_CURRENT_AFFAIRS.length,
        itemsSaved: INITIAL_CURRENT_AFFAIRS.length,
        message: "Verified syllabus & official Bagmati SPSC notices initialized.",
      },
    });
  }

  // 8. Previous Question Papers Registry (Honest — no fabricated papers)
  const existingPrev = await prisma.previousPaper.count();
  if (existingPrev === 0) {
    for (const pp of PREVIOUS_PAPERS_DATA) {
      await prisma.previousPaper.create({ data: pp });
    }
  }

  // 9. Official Mock Exams (Paper I Objective + Papers II, III, IV Subjective)
  await prisma.mockExam.deleteMany({});
  const p1Id = paperIdByCode.get("PAPER-1-AAT")!;
  const p2Id = paperIdByCode.get("PAPER-2-GOV")!;
  const p3Id = paperIdByCode.get("PAPER-3-CONTEMP")!;
  const p4Id = paperIdByCode.get("PAPER-4-SERVICE")!;

  await prisma.mockExam.create({
    data: {
      paperId: p1Id,
      titleNe: "प्रथम पत्र (AAT) — पूर्ण नमुना अभ्यास सेट १ (२०% नेगेटिभ मार्किङ सहित)",
      titleEn: "Paper I (AAT) — Objective Mock Simulation Set 1 (20% Negative Marking)",
      examType: "OBJECTIVE",
      durationMinutes: 90,
      fullMarks: insertedMcqIds.length,
      passMarks: Math.ceil(insertedMcqIds.length * 0.4),
      negativeMarkingPct: 20,
      questionsJson: JSON.stringify(insertedMcqIds),
    },
  });

  await prisma.mockExam.createMany({
    data: [
      {
        paperId: p2Id,
        titleNe: "द्वितीय पत्र: शासन प्रणाली — नमुना विषयगत परीक्षा (१० प्रश्न × १० अङ्क)",
        titleEn: "Paper II: Governance System — Subjective Mock Test (10 Qs × 10 Marks)",
        examType: "SUBJECTIVE",
        durationMinutes: 180,
        fullMarks: 100,
        passMarks: 40,
        negativeMarkingPct: 0,
        questionsJson: JSON.stringify([
          { no: 1, section: "खण्ड क", marks: 10, qNe: "नेपालको संविधान, २०७२ मा व्यवस्था गरिएका मौलिक हक र राज्यका निर्देशक सिद्धान्त बीचको सम्बन्ध र कार्यान्वयनका चुनौती विश्लेषण गर्नुहोस्।", qEn: "Analyze the relationship between Fundamental Rights and Directive Principles in the Constitution of Nepal 2072 and their implementation challenges." },
          { no: 2, section: "खण्ड क", marks: 10, qNe: "सङ्घ, प्रदेश र स्थानीय तहबीच सहकारिता, सहअस्तित्व र समन्वयको सिद्धान्त व्यवहारमा कार्यान्वयन गर्न देखा परेका समस्या र समाधानका उपाय लेख्नुहोस्।", qEn: "Discuss challenges and remedies in operationalizing cooperation, coexistence, and coordination among Nepal's three tiers." },
          { no: 3, section: "खण्ड ख", marks: 10, qNe: "सार्वजनिक सेवा प्रवाहमा क्षतिपूर्ति सहितको नागरिक बडापत्र र विद्युतीय शासनको प्रभावकारिता मूल्याङ्कन गर्नुहोस्।", qEn: "Evaluate the effectiveness of Citizen Charter with compensation and E-Governance in public service delivery." },
          { no: 4, section: "खण्ड ग", marks: 10, qNe: "बागमती प्रदेशको चालू आवधिक योजनाका प्रमुख प्राथमिकताहरू उल्लेख गर्दै योजना कार्यान्वयनमा देखा परेका चुनौती समाधान गर्ने उपाय सुझाउनुहोस्।", qEn: "Outline priorities of Bagmati Province's current Periodic Plan and propose measures to overcome execution bottlenecks." },
        ]),
      },
      {
        paperId: p3Id,
        titleNe: "तृतीय पत्र: समसामयिक विषयहरू — नमुना विषयगत परीक्षा",
        titleEn: "Paper III: Contemporary Issues — Subjective Mock Test",
        examType: "SUBJECTIVE",
        durationMinutes: 180,
        fullMarks: 100,
        passMarks: 40,
        negativeMarkingPct: 0,
        questionsJson: JSON.stringify([
          { no: 1, section: "खण्ड क", marks: 10, qNe: "नेपाल र बागमती प्रदेशको भाषिक तथा सांस्कृतिक विविधता व्यवस्थापनमा सामाजिक एकीकरणको भूमिका चर्चा गर्नुहोस्।", qEn: "Discuss the role of social integration in managing linguistic and cultural diversity in Nepal and Bagmati Province." },
          { no: 2, section: "खण्ड ख", marks: 10, qNe: "नेपालको बढ्दो व्यापार घाटा न्यूनीकरण गर्न आर्थिक कूटनीति र निर्यात प्रवर्द्धनका व्यावहारिक रणनीतिहरू प्रस्तुत गर्नुहोस्।", qEn: "Present practical economic diplomacy and export promotion strategies to reduce Nepal's trade deficit." },
          { no: 3, section: "खण्ड ग", marks: 10, qNe: "जलवायु परिवर्तन, विपद् जोखिम र कार्बन व्यापारको सन्दर्भमा बागमती प्रदेशले अपनाउनुपर्ने दिगो विकास रणनीति उल्लेख गर्नुहोस्।", qEn: "Discuss sustainable development strategies for Bagmati Province regarding climate change, DRR, and carbon trading." },
        ]),
      },
      {
        paperId: p4Id,
        titleNe: "चौथो पत्र: सेवा सम्बन्धी (सामान्य प्रशासन) — नमुना विषयगत परीक्षा",
        titleEn: "Paper IV: Service-Related (General Administration) — Subjective Mock Test",
        examType: "SUBJECTIVE",
        durationMinutes: 180,
        fullMarks: 100,
        passMarks: 40,
        negativeMarkingPct: 0,
        questionsJson: JSON.stringify([
          { no: 1, section: "खण्ड क", marks: 10, qNe: "सार्वजनिक प्रशासनमा निहित स्वार्थ (Conflict of Interest) भन्नाले के बुझिन्छ? नेपालमा यसको व्यवस्थापनका कानुनी तथा नैतिक उपायहरू लेख्नुहोस्।", qEn: "Define Conflict of Interest in public administration and explain legal and ethical mechanisms to manage it in Nepal." },
          { no: 2, section: "खण्ड ख", marks: 10, qNe: "स्थानीय सरकार सञ्चालन ऐन, २०७४ बमोजिम वडा कार्यालयले प्रवाह गर्ने सेवाहरूको प्रभावकारिता बढाउन शाखा अधिकृतको भूमिका कस्तो हुनुपर्छ?", qEn: "What role should a Section Officer play in enhancing ward office service delivery under LGOA 2074?" },
          { no: 3, section: "खण्ड ग", marks: 10, qNe: "अन्तरसरकारी वित्तीय हस्तान्तरण, राजस्व बाँडफाँड र सरकारी बेरुजु फछ्यौटमा आर्थिक प्रशासनको भूमिका विवेचना गर्नुहोस्।", qEn: "Examine the role of financial administration in intergovernmental fiscal transfers, revenue sharing, and Beruju settlement." },
        ]),
      },
    ],
  });

  // 10. Seed Initial Realistic Student Progress & Study Plan for Demo Student
  const sampleCompleted = ["P1-A-01", "P1-A-07", "P1-A-15", "P2-A-02", "P4-B-03"];
  const sampleInProgress = ["P2-A-04", "P2-A-07", "P4-C-04"];
  for (const code of sampleCompleted) {
    const uid = unitIdByCode.get(code);
    if (uid) {
      await prisma.topicProgress.upsert({
        where: { userId_unitId: { userId: student.id, unitId: uid } },
        update: {},
        create: {
          userId: student.id,
          unitId: uid,
          status: "COMPLETED",
          masteryPercent: 85,
          revisionCount: 2,
          lastStudiedAt: new Date(),
        },
      });
    }
  }
  for (const code of sampleInProgress) {
    const uid = unitIdByCode.get(code);
    if (uid) {
      await prisma.topicProgress.upsert({
        where: { userId_unitId: { userId: student.id, unitId: uid } },
        update: {},
        create: {
          userId: student.id,
          unitId: uid,
          status: "IN_PROGRESS",
          masteryPercent: 45,
          revisionCount: 1,
          lastStudiedAt: new Date(),
        },
      });
    }
  }

  const existingPlan = await prisma.studyPlanItem.count({ where: { userId: student.id } });
  if (existingPlan === 0) {
    const today = new Date();
    const tomorrow = new Date(today.getTime() + 86400000);
    await prisma.studyPlanItem.createMany({
      data: [
        { userId: student.id, unitId: unitIdByCode.get("P2-A-04"), title: "अध्ययन: तीन तहका सरकार बीच अन्तरसम्बन्ध (धारा २३२)", scheduledDate: today, plannedMinutes: 60, itemType: "STUDY", completed: false },
        { userId: student.id, unitId: unitIdByCode.get("P1-A-15"), title: "MCQ अभ्यास: व्यवस्थापन सचेतना र प्रशासनिक अभिरुचि (२० प्रश्न)", scheduledDate: today, plannedMinutes: 30, itemType: "MCQ", completed: true, completedAt: today },
        { userId: student.id, unitId: unitIdByCode.get("P4-B-04"), title: "फ्ल्यासकार्ड पुनरावलोकन: बागमती प्रदेशका प्रमुख ऐनहरू", scheduledDate: today, plannedMinutes: 25, itemType: "FLASHCARD", completed: false },
        { userId: student.id, unitId: unitIdByCode.get("P4-C-04"), title: "१० अङ्क उत्तर लेखन अभ्यास: अन्तरसरकारी वित्तीय हस्तान्तरण", scheduledDate: tomorrow, plannedMinutes: 45, itemType: "REVISION", completed: false },
        { userId: student.id, unitId: null, title: "दैनिक समसामयिक र बागमती GK क्विज", scheduledDate: tomorrow, plannedMinutes: 20, itemType: "GK", completed: false },
      ],
    });
  }

  const existingLogs = await prisma.studyLog.count({ where: { userId: student.id } });
  if (existingLogs === 0) {
    for (let d = 6; d >= 0; d--) {
      const dt = new Date(Date.now() - d * 86400000);
      await prisma.studyLog.create({
        data: {
          userId: student.id,
          minutesSpent: 120 + (6 - d) * 20,
          activityType: d % 2 === 0 ? "TEXTBOOK" : "MCQ",
          loggedDate: dt,
        },
      });
    }
  }

  console.log(`✅ Seeded ${OFFICIAL_PAPERS.length} Papers, ${totalUnits} Official Syllabus Units + Digital Textbook Chapters, ${LEGAL_ACTS_DATA.length} Legal Acts, ${MCQ_BANK_DATA.length} MCQs, ${FLASHCARDS_DATA.length} Flashcards, and RAG Vector Index!`);
}

main()
  .catch((e) => {
    console.error("Seed error:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
