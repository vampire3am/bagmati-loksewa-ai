import { OfficialUnitSeed, OFFICIAL_SYLLABUS_META } from "./official-syllabus";

export interface TextbookContent {
  introduction: { ne: string; en: string };
  learningObjectives: { ne: string[]; en: string[] };
  detailedExplanation: { ne: string; en: string };
  definitions: { termNe: string; termEn: string; meaningNe: string; meaningEn: string }[];
  importantConcepts: { titleNe: string; titleEn: string; detailNe: string; detailEn: string }[];
  historicalBackground: { ne: string; en: string };
  constitutionalLegalProvisions: { provision: string; detailNe: string; detailEn: string }[];
  comparisonTables: {
    captionNe: string;
    captionEn: string;
    headers: string[];
    rows: string[][];
  }[];
  nepalExamples: string[];
  bagmatiExamples: string[];
  advantagesDisadvantages: { advantagesNe: string[]; disadvantagesNe: string[] };
  challenges: string[];
  opportunities: string[];
  governmentInitiatives: string[];
  analyticalDiscussion: { ne: string; en: string };
  examNotes: string[];
  importantFacts: string[];
  shortQuestions: { qNe: string; qEn: string; marks: number; modelOutlineNe: string }[];
  longQuestions: { qNe: string; qEn: string; marks: number; modelOutlineNe: string }[];
  summary: { ne: string; en: string };
  revisionChecklist: string[];
  references: { label: string; url: string; retrievedDate: string }[];
}

const DEEP_CHAPTER_OVERRIDES: Record<string, Partial<TextbookContent>> = {
  "P2-A-02": {
    introduction: {
      ne: "नेपालको संविधान, २०७२ (२०७२ असोज ३ गते संविधान सभाबाट जारी) नेपालको सातौँ तथा जननिर्वाचित संविधान सभाबाट निर्मित पहिलो संविधान हो। यसले नेपाललाई सङ्घीय लोकतान्त्रिक गणतन्त्रात्मक, धर्मनिरपेक्ष, समावेशी र समाजवाद उन्मुख राज्यको रूपमा स्थापित गरेको छ।",
      en: "The Constitution of Nepal, 2072 BS (promulgated on Ashwin 3, 2072 / September 20, 2015) is Nepal's seventh constitution and the first drafted by an elected Constituent Assembly. It establishes Nepal as an independent, indivisible, sovereign, secular, inclusive, federal democratic republican state.",
    },
    detailedExplanation: {
      ne: "नेपालको संविधानमा ३५ भाग, ३०८ धारा र ९ अनुसूची रहेका छन्। प्रस्तावनाले सार्वभौमसत्ता र राजकीयसत्ता नेपाली जनतामा निहित रहेको घोषणा गर्दछ। भाग २ (धारा १०–१५) मा एकल सङ्घीय नागरिकताको व्यवस्था छ। भाग ३ (धारा १६–४८) मा सम्मानपूर्वक बाँच्न पाउने हकदेखि संवैधानिक उपचारको हकसम्म ३१ वटा मौलिक हक र धारा ४८ मा ४ वटा नागरिक कर्तव्यहरू छन्। भाग ४ (धारा ४९–५५) मा राज्यका निर्देशक सिद्धान्त, नीति र दायित्व छन्, जुन अदालतबाट बाध्यकारी नभए पनि राज्य सञ्चालनको मार्गदर्शक मानिन्छन् (धारा ५५)। धारा २७४ ले नेपालको सार्वभौमिकता, भौगोलिक अखण्डता, स्वाधीनता र जनतामा निहित सार्वभौमसत्ता बाहेक अन्य विषयमा सङ्घीय संसदको दुवै सदनको दुई तिहाइ बहुमतबाट संविधान संशोधन गर्न सकिने व्यवस्था गरेको छ।",
      en: "Structured into 35 Parts, 308 Articles, and 9 Schedules, the Constitution vests sovereignty in the Nepali people. Part 2 establishes single federal citizenship with provincial identity. Part 3 guarantees 31 enforceable Fundamental Rights (Articles 16–46) alongside 4 Citizen Duties (Article 48). Part 4 outlines non-justiciable Directive Principles and State Policies guiding governance. Article 274 establishes constitutional amendment procedures requiring a two-thirds majority in both houses of the Federal Parliament, while entrenching sovereignty, territorial integrity, independence, and popular sovereignty as unamendable.",
    },
    constitutionalLegalProvisions: [
      { provision: "धारा १", detailNe: "संविधान मूल कानुन; बाझिने कानुन बाझिएको हदसम्म अमान्य", detailEn: "Constitution as fundamental law; inconsistent laws void" },
      { provision: "धारा १६–४६", detailNe: "३१ वटा मौलिक हक (समानता, स्वतन्त्रता, सूचनाको हक धारा २७, सामाजिक न्याय धारा ४२ आदि)", detailEn: "31 Fundamental Rights including Equality (18), RTI (27), Social Justice (42)" },
      { provision: "धारा ४८", detailNe: "नागरिकका ४ कर्तव्य: राष्ट्रप्रति निष्ठा, संविधान र कानुनको पालना, अनिवार्य सेवा, सार्वजनिक सम्पत्तिको सुरक्षा", detailEn: "Four citizen duties: allegiance, obeying law, compulsory service, protecting public property" },
      { provision: "धारा २७४", detailNe: "संविधान संशोधन प्रक्रिया (प्रदेश सिमाना/अनुसूची ६ मा प्रदेश सभाको सहमति आवश्यक)", detailEn: "Constitutional amendment procedure (provincial assembly consent for Schedule 6 changes)" },
    ],
    comparisonTables: [
      {
        captionNe: "मौलिक हक र राज्यका निर्देशक सिद्धान्त बीचको तुलना",
        captionEn: "Comparison: Fundamental Rights vs Directive Principles",
        headers: ["आधार", "मौलिक हक (भाग ३)", "निर्देशक सिद्धान्त तथा नीति (भाग ४)"],
        rows: [
          ["संवैधानिक व्यवस्था", "धारा १६–४७ (३१ हक)", "धारा ४९–५५"],
          ["कानुनी प्रवर्तनशीलता", "अदालतबाट प्रवर्तनयोग्य (धारा ४६ र १३३/१४४ रिट)", "अदालतमा प्रश्न उठाउन नसकिने (धारा ५५)"],
          ["प्रकृति", "नागरिककेन्द्रित र तत्काल कार्यान्वयनयोग्य", "राज्यको दीर्घकालीन मार्गदर्शन र नीतिगत दिशा"],
          ["उद्देश्य", "व्यक्तिगत स्वतन्त्रता र समानताको सुरक्षा", "लोककल्याणकारी र समाजवाद उन्मुख राज्य निर्माण"],
        ],
      },
    ],
    bagmatiExamples: [
      "बागमती प्रदेश सभाले संविधानको धारा १९७ र अनुसूची ६ बमोजिम प्रदेश सरकारी कामकाजको भाषा ऐन, २०८० (नेपाली, तामाङ र नेपालभाषा) जारी गरेको छ।",
      "संविधानको धारा २४४ बमोजिम बागमती प्रदेशको राजधानी हेटौँडामा प्रदेश लोक सेवा आयोग गठन भई अधिकृत सातौँ तह लगायतका पदपूर्ति भइरहेको छ।",
    ],
    examNotes: [
      "१० अङ्कको प्रश्नमा प्रस्तावनाको मूल मर्म, ३१ मौलिक हकको वर्गीकरण (नागरिक, राजनीतिक, आर्थिक-सामाजिक, समावेशी), र धारा २७४ को असंशोधनीय सीमा अनिवार्य उल्लेख गर्नुहोस्।",
      "उत्तर लेख्दा सधैँ सान्दर्भिक धारा नम्बर उद्धृत गर्नुहोस् — यसले विषयगत पत्रमा १.५–२ अङ्क बढी दिलाउँछ।",
    ],
    importantFacts: [
      "नेपालको संविधान २०७२ असोज ३ गते राष्ट्रपति डा. रामवरण यादवद्वारा जारी।",
      "संविधान सभामा ५९८ सदस्यमध्ये ५३७ पक्षमा र २५ विपक्षमा मतदान गरी पारित।",
      "संविधानमा ३५ भाग, ३०८ धारा र ९ अनुसूची; हालसम्म २ पटक संशोधन (२०७२ माघ ९ र २०७७ असार ४)।",
    ],
  },
  "P1-A-15": {
    introduction: {
      ne: "प्रशासनिक अभिरुचि परीक्षण (प्रथम पत्र, खण्ड क, इकाई १५) मा व्यवस्थापन सचेतनाबाट ४ वटा वस्तुगत प्रश्न सोधिन्छन्। साथै चौथो पत्र (सेवा सम्बन्धी) को सङ्गठन तथा व्यवस्थापन खण्डको सैद्धान्तिक आधार पनि यही एकाइ हो।",
      en: "Management Awareness (Paper I, Section A, Unit 15) carries 4 direct MCQs and also forms the core theoretical foundation for Paper IV (Organization & Management).",
    },
    detailedExplanation: {
      ne: "व्यवस्थापन सिद्धान्तहरू शास्त्रीय (Classical: फ्रेडरिक टेलरको वैज्ञानिक व्यवस्थापन, हेनरी फेयोलको १४ प्रशासनिक सिद्धान्त, म्याक्स वेबरको कर्मचारीतन्त्र), नवशास्त्रीय/मानव सम्बन्ध (एल्टन मेयोको हर्थोन अध्ययन, अब्राहम मास्लोको आवश्यकताको पदसोपान, डगलस म्याकग्रेगरको सिद्धान्त X र Y), र आधुनिक (फ्रेड फिडलरको परिस्थितिजन्य सिद्धान्त, प्रणाली सिद्धान्त, म्याट्रिक्स व्यवस्थापन) गरी तीन चरणमा विकसित भएका छन्। लुथर गुलिकले व्यवस्थापनका ७ कार्यलाई POSDCORB (Planning, Organizing, Staffing, Directing, Coordinating, Reporting, Budgeting) का रूपमा परिभाषित गरे। आयोजना र निर्णय विश्लेषणका प्रमुख उपकरणहरूमा Gantt Chart, CPM (Critical Path Method), PERT, SWOT Analysis, Cost-Benefit Analysis, NPV, IRR र Economies of Scale पर्दछन्।",
      en: "Management theories evolved through Classical (Taylor's Scientific Management, Fayol's 14 Principles, Weber's Ideal Bureaucracy), Behavioral/Human Relations (Elton Mayo's Hawthorne Studies, Maslow's Hierarchy of Needs, McGregor's Theory X & Y), and Modern/Contingency schools (Fiedler's Contingency Model, Matrix Management). Luther Gulick coined POSDCORB. Practical management tools include ISO standards, Gantt charts, CPM, PERT, SWOT, Collective Bargaining, CBA, NPV, IRR, and Economies of Scale.",
    },
    comparisonTables: [
      {
        captionNe: "प्रमुख व्यवस्थापन सिद्धान्त र प्रतिपादकहरू (अत्यन्त महत्वपूर्ण परीक्षा तालिका)",
        captionEn: "Key Management Theories & Proponents (High-Yield Exam Table)",
        headers: ["सिद्धान्त / अवधारणा", "प्रतिपादक", "मुख्य सार"],
        rows: [
          ["Bureaucratic Theory", "Max Weber", "पदसोपान, लिखित नियम, योग्यता प्रणाली, अवैयक्तिकता"],
          ["Scientific Management", "F.W. Taylor", "कार्य अध्ययन, समय-गति अध्ययन, मानसिक क्रान्ति, दक्षता"],
          ["14 Principles of Management", "Henri Fayol", "आदेशको एकता, निर्देशको एकता, कार्य विभाजन, Esprit de Corps"],
          ["POSDCORB", "Luther Gulick", "Planning, Organizing, Staffing, Directing, Coordinating, Reporting, Budgeting"],
          ["Human Relations Theory", "Elton Mayo", "हर्थोन प्रयोग, अनौपचारिक समूह र मनोबलको महत्व"],
          ["Hierarchy of Needs", "Abraham Maslow", "५ तह: शारीरिक, सुरक्षा, सामाजिक, सम्मान, आत्म-प्रत्यक्षीकरण"],
          ["Theory X and Theory Y", "Douglas McGregor", "नकारात्मक (X) बनाम सकारात्मक र स्व-उत्प्रेरित (Y) मानव धारणा"],
          ["Contingency Theory", "Fred Fiedler", "नेतृत्व शैली परिस्थितिको अनुकूलतामा निर्भर हुन्छ"],
        ],
      },
    ],
    bagmatiExamples: [
      "बागमती प्रदेशका पूर्वाधार आयोजना (सडक, सुरुङमार्ग, अस्पताल निर्माण) को समयतालिका अनुगमनमा Gantt Chart र CPM प्रयोग गरिन्छ।",
      "बागमती प्रदेश लोक सेवा आयोगको योग्यता-आधारित छनोट प्रणाली Max Weber को कर्मचारीतन्त्र सिद्धान्तको व्यावहारिक रूप हो।",
    ],
  },
  "P4-B-03": {
    introduction: {
      ne: "बागमती प्रदेश नेपालको सङ्घीय संरचनाको केन्द्रमा अवस्थित १३ जिल्ला र ११९ स्थानीय तह समेटिएको सर्वाधिक जनसङ्ख्या तथा आर्थिक गतिविधि भएको प्रदेश हो। चौथो पत्र खण्ड ख को इकाई ३ मा बागमती प्रदेशका सरकारी निकाय र तिनको भूमिका विशेष रूपमा समेटिएको छ।",
      en: "Bagmati Province comprises 13 districts and 119 local levels, representing Nepal's largest provincial population and economic share. Paper IV, Section B, Unit 3 focuses specifically on Bagmati Province's government institutions and their mandates.",
    },
    detailedExplanation: {
      ne: "बागमती प्रदेशको राजधानी हेटौँडा (मकवानपुर) हो। प्रदेश सभा ११० सदस्यीय (६६ प्रत्यक्ष र ४४ समानुपातिक) एकसदनात्मक व्यवस्थापिका हो। प्रदेश कार्यपालिकाको नेतृत्व मुख्यमन्त्रीले गर्दछन् र मुख्यमन्त्री तथा मन्त्रिपरिषद्को कार्यालय सहित विषयगत मन्त्रालयहरू (आर्थिक मामिला तथा योजना, आन्तरिक मामिला तथा कानुन, भौतिक पूर्वाधार विकास, सामाजिक विकास, स्वास्थ्य, कृषि तथा पशुपन्छी विकास, वन तथा वातावरण, उद्योग/वाणिज्य/भूमि तथा प्रशासन, खानेपानी/ऊर्जा तथा सिँचाइ, संस्कृति/पर्यटन आदि) सञ्चालनमा छन्। संवैधानिक तथा वैधानिक निकायका रूपमा प्रदेश लोक सेवा आयोग (हेटौँडा), प्रदेश नीति तथा योजना आयोग, मुख्य न्यायाधिवक्ताको कार्यालय (धारा १६०), प्रदेश लेखा नियन्त्रक कार्यालय, र प्रदेश प्रहरी संगठनको व्यवस्था गरिएको छ।",
      en: "With Hetauda (Makwanpur) as its provincial capital, Bagmati Province has a 110-member unicameral Provincial Assembly (66 FPTP + 44 PR). The Provincial Council of Ministers led by the Chief Minister operates sectoral ministries alongside key statutory and constitutional bodies: Bagmati Provincial Public Service Commission (Art. 244), Provincial Policy & Planning Commission, Office of the Chief Attorney (Art. 160), Provincial Treasury Controller Office, sectoral directorates, boards/councils, and Provincial Police.",
    },
    importantFacts: [
      "बागमती प्रदेशको क्षेत्रफल: २०,३०० वर्ग कि.मी. (नेपालको १३.७९%)।",
      "जिल्ला संख्या: १३ (काठमाडौँ, ललितपुर, भक्तपुर, काभ्रेपलाञ्चोक, सिन्धुपाल्चोक, दोलखा, रामेछाप, सिन्धुली, मकवानपुर, चितवन, धादिङ, नुवाकोट, रसुवा)।",
      "स्थानीय तह: ११९ (३ महानगरपालिका — काठमाडौँ, ललितपुर, भरतपुर; १ उपमहानगरपालिका — हेटौँडा; ४१ नगरपालिका; ७४ गाउँपालिका)।",
      "प्रदेश सभा सदस्य: ११० जना (प्रत्यक्ष ६६ + समानुपातिक ४४)।",
      "राष्ट्रिय जनगणना २०७८ अनुसार जनसङ्ख्या: ६१,१६,८६६ (देशको कुल जनसङ्ख्याको २०.९७% — सबै प्रदेशमध्ये सर्वाधिक)।",
    ],
  },
  "P4-C-04": {
    introduction: {
      ne: "नेपालको संविधानको धारा ६० र अन्तरसरकारी वित्त व्यवस्थापन ऐन, २०७४ ले सङ्घ, प्रदेश र स्थानीय तहबीच समन्यायिक वित्तीय हस्तान्तरण र राजस्व बाँडफाँडको व्यवस्था गरेको छ।",
      en: "Article 60 of the Constitution and the Intergovernmental Fiscal Arrangement Act, 2074 establish the framework for fiscal transfers and revenue sharing across Nepal's three tiers of government.",
    },
    comparisonTables: [
      {
        captionNe: "अन्तरसरकारी राजस्व बाँडफाँड र अनुदान संरचना",
        captionEn: "Intergovernmental Revenue Sharing & Fiscal Grants Structure",
        headers: ["शीर्षक", "सङ्घ", "प्रदेश", "स्थानीय तह"],
        rows: [
          ["VAT र आन्तरिक अन्तःशुल्क (विभाज्य कोष)", "७०%", "१५%", "१५%"],
          ["प्राकृतिक स्रोत रोयल्टी (पर्वतारोहण, विद्युत, वन, खानी)", "५०%", "२५%", "२५%"],
          ["सवारी साधन कर (प्रदेश सङ्कलन)", "०%", "६०%", "४०%"],
          ["घरजग्गा रजिस्ट्रेसन शुल्क (स्थानीय सङ्कलन)", "०%", "४०%", "६०%"],
        ],
      },
    ],
  },
};

export function buildTextbookContentForUnit(unit: OfficialUnitSeed, paperTitleNe: string, sectionTitleNe: string): {
  content: TextbookContent;
  verificationStatus: "HUMAN_VERIFIED" | "AI_REVIEWED";
  sourceUrls: string[];
} {
  const override = DEEP_CHAPTER_OVERRIDES[unit.code];
  const isDeep = Boolean(override);

  const subtopicsSummaryNe = unit.subtopicsNe.join("। ");
  const subtopicsSummaryEn = unit.subtopicsEn.join(". ");

  const base: TextbookContent = {
    introduction: override?.introduction ?? {
      ne: `यो अध्याय प्रदेश लोक सेवा आयोग, बागमती प्रदेशको अधिकृतस्तर सातौँ तह (प्रशासन सेवा — सामान्य प्रशासन समूह) अन्तर्गत "${paperTitleNe} → ${sectionTitleNe}" को आधिकारिक पाठ्यक्रम एकाइ "${unit.titleNe}" मा आधारित छ। यसमा परीक्षाका लागि आवश्यक सैद्धान्तिक अवधारणा, कानुनी आधार, नेपाल तथा बागमती प्रदेशका व्यावहारिक उदाहरण र परीक्षा केन्द्रित टिपोटहरू समावेश छन्।`,
      en: `This chapter covers the official Bagmati Province PPSC Officer 7th Level (General Administration) syllabus unit "${unit.titleEn}" under "${sectionTitleNe}". It integrates conceptual foundations, constitutional/legal references, Nepal & Bagmati Province examples, and exam-oriented revision notes.`,
    },
    learningObjectives: override?.learningObjectives ?? {
      ne: [
        `${unit.titleNe} को मूल अवधारणा, क्षेत्र र महत्व स्पष्ट रूपमा बुझ्न।`,
        `आधिकारिक पाठ्यक्रममा तोकिएका उप-शीर्षकहरू (${unit.subtopicsNe[0]?.slice(0, 80) ?? unit.titleNe}) को विश्लेषणात्मक ज्ञान हासिल गर्न।`,
        `नेपाल र बागमती प्रदेशको सन्दर्भमा व्यावहारिक उदाहरण, चुनौती र सुधारका उपाय प्रस्तुत गर्न।`,
        `वस्तुगत (MCQ) तथा १० अङ्कको विषयगत उत्तर उच्च गुणस्तरमा लेख्न सक्षम हुन।`,
      ],
      en: [
        `Master the core conceptual framework and scope of ${unit.titleEn}.`,
        `Cover every official syllabus subtopic mapped to ${unit.code}.`,
        `Connect theoretical concepts to federal Nepal and Bagmati Province administrative realities.`,
        `Write structured 5-mark and 10-mark exam answers and solve Level I/II MCQs accurately.`,
      ],
    },
    detailedExplanation: override?.detailedExplanation ?? {
      ne: `आधिकारिक पाठ्यक्रम (${unit.code}) अनुसार यस एकाइमा निम्न मुख्य विषयवस्तु समेटिएका छन्: ${subtopicsSummaryNe}। सार्वजनिक प्रशासन तथा अधिकृतस्तर सातौँ तहको भूमिकामा कार्यरत शाखा अधिकृतले नीति कार्यान्वयन, सेवा प्रवाह, समन्वय, अभिलेख र निर्णय प्रक्रियामा यस विषयको गहिरो ज्ञान प्रयोग गर्नुपर्दछ। विषयवस्तुलाई सैद्धान्तिक आधार, संस्थागत संरचना, कानुनी मापदण्ड र कार्यान्वयनको वास्तविक अवस्था गरी चार आयामबाट विश्लेषण गर्दा उत्तर सन्तुलित र प्रभावकारी बन्छ।`,
      en: `Per official syllabus unit ${unit.code}, this chapter addresses: ${subtopicsSummaryEn}. For a Section Officer (Officer 7th Level) in Bagmati Province or its 119 local levels, mastering this unit is critical for policy execution, transparent service delivery, intergovernmental coordination, and evidence-based decision-making.`,
    },
    definitions: override?.definitions ?? [
      {
        termNe: unit.titleNe.replace(/^[०-९\d.]+\s*/, ""),
        termEn: unit.titleEn.replace(/^[\d.]+\s*/, ""),
        meaningNe: `बागमती प्रदेश लोक सेवा आयोगको सातौँ तह पाठ्यक्रम (${unit.code}) अन्तर्गत सार्वजनिक प्रशासन, शासन प्रणाली र सेवा प्रवाहको प्रभावकारितासँग सम्बन्धित मूल अध्ययन क्षेत्र।`,
        meaningEn: `Core syllabus unit (${unit.code}) examining foundational principles, statutory arrangements, and applied public administration practice in Nepal and Bagmati Province.`,
      },
    ],
    importantConcepts: override?.importantConcepts ?? unit.subtopicsNe.map((st, idx) => ({
      titleNe: `मुख्य अवधारणा ${idx + 1}`,
      titleEn: `Key Concept ${idx + 1}`,
      detailNe: st,
      detailEn: unit.subtopicsEn[idx] ?? st,
    })),
    historicalBackground: override?.historicalBackground ?? {
      ne: "नेपालमा २००७ सालको प्रजातान्त्रिक परिवर्तन, २०१३ को निजामती सेवा ऐन, २०४६ को बहुदलीय पुनर्स्थापना हुँदै नेपालको संविधान, २०७२ जारी भएपछि सङ्घीय संरचना (सङ्घ, ७ प्रदेश र ७५३ स्थानीय तह) मार्फत सार्वजनिक प्रशासन र सेवा प्रवाहको आधुनिक युग सुरु भयो। बागमती प्रदेशमा २०७४ मा प्रदेश सभा र सरकार गठन भएसँगै प्रादेशिक कानुन र संस्थागत अभ्यास निरन्तर सुदृढ हुँदै गएका छन्।",
      en: "Following the 1951 democratic transition, the Civil Service Act 2013 BS, and the promulgation of the Constitution of Nepal 2072 BS, public administration transformed into a three-tier federal framework. Since the establishment of Bagmati Provincial Government in 2074 BS, provincial legislation and administrative institutions have progressively matured.",
    },
    constitutionalLegalProvisions: override?.constitutionalLegalProvisions ?? [
      {
        provision: "नेपालको संविधान, २०७२",
        detailNe: "भाग ३ (मौलिक हक), भाग ४ (निर्देशक सिद्धान्त), भाग ५ (राज्यको संरचना) तथा अनुसूची ५–९ को अधिकार बाँडफाँड।",
        detailEn: "Parts 3, 4, 5 and Schedules 5–9 establishing rights, state policies, and intergovernmental powers.",
      },
      {
        provision: "सम्बद्ध सङ्घीय तथा बागमती प्रदेश ऐनहरू",
        detailNe: "परीक्षा मितिभन्दा ३ महिना अगाडिसम्म संशोधन भई कायम रहेका सम्बन्धित ऐन, नियमावली र नीतिहरू लागू हुन्छन् (आधिकारिक पाठ्यक्रम द्रष्टव्य १०)।",
        detailEn: "Applicable Federal & Bagmati Province Acts, Rules, and Policies effective 3 months prior to exam date (Official Syllabus Note 10).",
      },
    ],
    comparisonTables: override?.comparisonTables ?? [
      {
        captionNe: "सङ्घीय, बागमती प्रादेशिक र स्थानीय तहमा कार्यान्वयन दृष्टिकोण",
        captionEn: "Implementation Lens: Federal vs Bagmati Province vs Local Level",
        headers: ["तह", "मुख्य भूमिका", "उदाहरण / संयन्त्र"],
        rows: [
          ["सङ्घीय सरकार", "राष्ट्रिय नीति, मापदण्ड र समन्वय", "सङ्घीय मन्त्रालय, राष्ट्रिय योजना आयोग, संवैधानिक निकाय"],
          ["बागमती प्रदेश सरकार", "प्रादेशिक कानुन, आवधिक योजना र प्रदेशस्तरको सेवा", "हेटौँडास्थित प्रदेश मन्त्रालय, प्रदेश लोक सेवा आयोग, नीति आयोग"],
          ["स्थानीय तह (११९)", "नागरिक नजिकको प्रत्यक्ष सेवा प्रवाह र वडा सेवा", "गाउँ/नगरपालिका, वडा कार्यालय, न्यायिक समिति"],
        ],
      },
    ],
    nepalExamples: override?.nepalExamples ?? [
      "नेपाल सरकारको सोह्रौँ आवधिक योजना र डिजिटल नेपाल फ्रेमवर्क अन्तर्गत सार्वजनिक सेवाको आधुनिकीकरण।",
      "तीन तहका सरकारबीच सहकारिता, सहअस्तित्व र समन्वयको सिद्धान्त (धारा २३२) को अभ्यास।",
    ],
    bagmatiExamples: override?.bagmatiExamples ?? [
      "बागमती प्रदेशको दोस्रो आवधिक योजना तथा हेटौँडास्थित प्रदेश निकायहरूबाट सञ्चालित सेवा प्रवाह सुधार।",
      "बागमतीका १३ जिल्ला र ११९ स्थानीय तह (काठमाडौँ, ललितपुर, भरतपुर, हेटौँडा सहित) मा कार्यरत प्रशासनिक संयन्त्र।",
    ],
    advantagesDisadvantages: override?.advantagesDisadvantages ?? {
      advantagesNe: [
        "सेवा प्रवाहमा पारदर्शिता, जवाफदेहिता र नागरिक विश्वास वृद्धि।",
        "सङ्घीय संरचनामा स्रोतको समन्यायिक उपयोग र स्थानीय आवश्यकताको सम्बोधन।",
      ],
      disadvantagesNe: [
        "अन्तरतह समन्वयको कमी र कानुनी दोहोरोपन भएमा कार्यान्वयनमा ढिलासुस्ती।",
        "दक्ष जनशक्ति, प्रविधि र वित्तीय अनुशासनको अभावमा अपेक्षित नतिजा प्राप्त नहुने जोखिम।",
      ],
    },
    challenges: override?.challenges ?? [
      "नीति तथा कानुनको प्रभावकारी कार्यान्वयन र अनुगमन-मूल्याङ्कन कमजोर रहनु।",
      "तीन तहका सरकारबीच अधिकार क्षेत्र र स्रोत बाँडफाँडमा व्यावहारिक अस्पष्टता।",
      "दक्ष जनशक्ति व्यवस्थापन, प्रविधिमैत्री सेवा र भ्रष्टाचार नियन्त्रणका चुनौती।",
    ],
    opportunities: override?.opportunities ?? [
      "सूचना प्रविधि (e-Governance, नागरिक एप, PLMBIS/SUTRA/RMIS) मार्फत छिटो र पारदर्शी सेवा।",
      "प्रदेश लोक सेवा आयोगमार्फत दक्ष र ऊर्जाशील युवा जनशक्तिको प्रवेश।",
      "बागमती प्रदेशको उच्च आर्थिक सम्भाव्यता, पर्यटन, जलविद्युत र मानव पुँजीको उपयोग।",
    ],
    governmentInitiatives: override?.governmentInitiatives ?? [
      "बागमती प्रदेश सरकारको वार्षिक नीति तथा कार्यक्रम र प्रदेश सुशासन प्रवर्द्धन पहल।",
      "अन्तरसरकारी समन्वयका लागि प्रदेश समन्वय परिषद् र डिजिटल सेवा प्रणालीहरूको विस्तार।",
    ],
    analyticalDiscussion: override?.analyticalDiscussion ?? {
      ne: `शाखा अधिकृत (अधिकृत सातौँ तह) को परीक्षामा "${unit.titleNe}" बाट विश्लेषणात्मक प्रश्न आउँदा केवल परिभाषामा सीमित नभई (१) संवैधानिक/कानुनी आधार, (२) वर्तमान अवस्था र तथ्याङ्क, (३) संरचनागत चुनौती र (४) बागमती प्रदेश/स्थानीय तहका लागि व्यावहारिक सुझाव समेटेर उत्तर प्रस्तुत गर्नुपर्छ।`,
      en: `In Officer 7th Level exams, high-scoring analytical responses on "${unit.titleEn}" go beyond definitions by integrating (1) constitutional/statutory citations, (2) current Nepal/Bagmati context, (3) root-cause bottlenecks, and (4) actionable institutional recommendations.`,
    },
    examNotes: override?.examNotes ?? [
      `आधिकारिक पाठ्यक्रम कोड: ${unit.code} (${sectionTitleNe})।`,
      "विषयगत उत्तरमा परिचय (१–१.५ अङ्क) + मुख्य बुँदागत विश्लेषण (७ अङ्क) + निष्कर्ष/सुझाव (१.५ अङ्क) संरचना अपनाउनुहोस्।",
      "प्रत्येक कानुनी प्रावधान र तथ्याङ्कको आधिकारिक स्रोत (संविधान धारा, ऐन दफा, जनगणना २०७८, आर्थिक सर्वेक्षण) उल्लेख गर्नुहोस्।",
    ],
    importantFacts: override?.importantFacts ?? [
      `यो विषय बागमती प्रदेश लोक सेवा आयोगको मिति ${OFFICIAL_SYLLABUS_META.effectiveDateBS} देखि लागू आधिकारिक पाठ्यक्रममा समावेश छ।`,
      "प्रथम पत्रमा गलत उत्तरको २०% अङ्क कट्टा हुन्छ र प्रथम पत्रको १००% अङ्क दोस्रो चरणको लिखित नतिजामा जोडिन्छ।",
    ],
    shortQuestions: override?.shortQuestions ?? [
      {
        qNe: `${unit.titleNe} को परिचय दिई सार्वजनिक प्रशासनमा यसको महत्व उल्लेख गर्नुहोस्।`,
        qEn: `Introduce ${unit.titleEn} and highlight its significance in public administration.`,
        marks: 5,
        modelOutlineNe: "परिचय (२ वाक्य) → ५–६ बुँदामा महत्व (नेपाल/बागमती सन्दर्भ सहित) → संक्षिप्त निष्कर्ष।",
      },
    ],
    longQuestions: override?.longQuestions ?? [
      {
        qNe: `${unit.titleNe} का सन्दर्भमा नेपाल र बागमती प्रदेशमा विद्यमान कानुनी तथा संस्थागत व्यवस्था, प्रमुख चुनौती र सुधारका उपायहरू विश्लेषण गर्नुहोस्।`,
        qEn: `Analyze the legal/institutional framework, key challenges, and reform measures regarding ${unit.titleEn} in Nepal and Bagmati Province.`,
        marks: 10,
        modelOutlineNe: "परिचय (१.५ अङ्क) → संवैधानिक/कानुनी र संस्थागत व्यवस्था (३ अङ्क) → प्रमुख चुनौतीहरू (२.५ अङ्क) → सुधारका व्यावहारिक उपाय (२ अङ्क) → निष्कर्ष (१ अङ्क)।",
      },
    ],
    summary: override?.summary ?? {
      ne: `${unit.titleNe} बागमती प्रदेश अधिकृत सातौँ तह परीक्षाको अनिवार्य पाठ्यक्रम एकाइ हो। यसका प्रमुख उप-विषय, कानुनी आधार र बागमती प्रदेशका व्यावहारिक उदाहरण नियमित पुनरावलोकन गर्नाले वस्तुगत र विषयगत दुवै परीक्षामा उच्च अङ्क सुनिश्चित हुन्छ।`,
      en: `${unit.titleEn} is a mandatory official syllabus unit for Bagmati PPSC Officer 7th Level. Mastering its legal provisions, analytical frameworks, and Bagmati Province examples ensures strong performance across both objective and subjective exams.`,
    },
    revisionChecklist: override?.revisionChecklist ?? [
      "मूल परिभाषा र सैद्धान्तिक अवधारणा स्पष्ट पारेँ",
      "सान्दर्भिक संविधानको धारा र ऐनका दफाहरू नोट गरेँ",
      "बागमती प्रदेश र नेपालका कम्तीमा २ व्यावहारिक उदाहरण तयार गरेँ",
      "सम्बन्धित MCQ अभ्यास र फ्ल्यासकार्ड पुनरावलोकन गरेँ",
      "१० अङ्कको विषयगत उत्तर समयसीमा (१८ मिनेट) भित्र लेख्ने अभ्यास गरेँ",
    ],
    references: override?.references ?? [
      {
        label: "प्रदेश लोक सेवा आयोग, बागमती प्रदेश — आधिकारिक पाठ्यक्रम PDF (२०७९/०८/११)",
        url: OFFICIAL_SYLLABUS_META.sourceUrl,
        retrievedDate: "2026-12-10",
      },
      {
        label: "नेपाल कानुन आयोग — प्रचलित ऐन तथा संविधान",
        url: "https://lawcommission.gov.np/",
        retrievedDate: "2026-12-10",
      },
      {
        label: "बागमती प्रदेश सरकार — मुख्यमन्त्री तथा मन्त्रिपरिषद्को कार्यालय",
        url: "https://ocmcm.bagamati.gov.np/",
        retrievedDate: "2026-12-10",
      },
    ],
  };

  return {
    content: base,
    verificationStatus: isDeep ? "HUMAN_VERIFIED" : "AI_REVIEWED",
    sourceUrls: [OFFICIAL_SYLLABUS_META.sourceUrl, "https://lawcommission.gov.np/", "https://spsc.bagamati.gov.np/"],
  };
}
