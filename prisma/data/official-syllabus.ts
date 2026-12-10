export interface OfficialUnitSeed {
  code: string;
  subjectArea:
    | "ADMIN_APTITUDE"
    | "GOVERNANCE"
    | "PUBLIC_ADMIN"
    | "CIVIL_SERVICE"
    | "OFFICE_MGMT"
    | "NEPAL_BAGMATI_GK"
    | "LAW"
    | "ECONOMICS"
    | "LANGUAGE_COMPETENCY"
    | "CONTEMPORARY_ISSUES"
    | "IT_SKILL_INTERVIEW";
  titleNe: string;
  titleEn: string;
  subtopicsNe: string[];
  subtopicsEn: string[];
  isOfficialSyllabus: boolean;
}

export interface OfficialSectionSeed {
  code: string;
  titleNe: string;
  titleEn: string;
  marks: number;
  questionCount: number;
  marksPerQuestion: number;
  units: OfficialUnitSeed[];
}

export interface OfficialPaperSeed {
  paperNumber: number;
  code: string;
  phase: "FIRST_PHASE_OBJECTIVE" | "SECOND_PHASE_SUBJECTIVE" | "FINAL_PHASE";
  titleNe: string;
  titleEn: string;
  fullMarks: number;
  passMarks: number;
  durationMinutes: number;
  questionFormatNe: string;
  questionFormatEn: string;
  negativeMarkingPct: number;
  sections: OfficialSectionSeed[];
}

export const OFFICIAL_SYLLABUS_META = {
  code: "BAGMATI-SPSC-7TH-ADMIN-2079",
  titleNe:
    "प्रदेश लोक सेवा आयोग, बागमती प्रदेश — अप्राविधिकतर्फ सातौँ तह, प्रशासन सेवा (सामान्य प्रशासन, राजश्व समूह) अधिकृत पदको एकीकृत परीक्षा योजना पाठ्यक्रम",
  titleEn:
    "Bagmati Province Public Service Commission — Non-Technical Officer Seventh Level, Administration Service (General Administration & Revenue Group) Integrated Examination Plan Syllabus",
  effectiveDateBS: "२०७९/०८/११",
  effectiveDateAD: "2022-11-27",
  sourceUrl:
    "https://giwmscdnone.gov.np/media/pdf_upload/7th-%E0%A4%AA%E0%A5%8D%E0%A4%B0%E0%A4%B6%E0%A4%BE%E0%A4%B8%E0%A4%A8-1669817330_yuj1isz.pdf",
  portalPageUrl:
    "https://spsc.bagamati.gov.np/content/96/seventh-fifters--administration-service--general-administration--relative-/",
  officialPdfPath: "docs/syllabus/7th-administration-official.pdf",
  totalMarks: 450,
  notesNe:
    "प्रथम चरणमा गलत उत्तर वापत २०% अङ्क कट्टा हुनेछ। प्रथम चरणमा प्राप्त शतप्रतिशत अङ्क दोस्रो चरणको लिखित परीक्षामा गणना गरिनेछ। पाठ्यक्रममा परेका कानुन, ऐन, नियम तथा नीतिहरू परीक्षाको मितिभन्दा ३ महिना अगाडि कायम रहेकालाई मानिनेछ।",
  notesEn:
    "20% marks deducted per wrong MCQ in First Phase. 100% of First Phase marks are added to Second Phase written score. Laws, Acts, Rules, and Policies effective 3 months prior to the exam date apply.",
};

export const OFFICIAL_PAPERS: OfficialPaperSeed[] = [
  {
    paperNumber: 1,
    code: "PAPER-1-AAT",
    phase: "FIRST_PHASE_OBJECTIVE",
    titleNe: "प्रथम पत्र: प्रशासनिक अभिरुचि परीक्षण (Administrative Aptitude Test)",
    titleEn: "Paper I: Administrative Aptitude Test (AAT)",
    fullMarks: 100,
    passMarks: 40,
    durationMinutes: 90,
    questionFormatNe: "१०० वस्तुगत बहुवैकल्पिक प्रश्न × १ अङ्क (गलत उत्तरमा २०% अङ्क कट्टा)",
    questionFormatEn: "100 Objective MCQs × 1 mark (20% negative marking per wrong answer)",
    negativeMarkingPct: 20,
    sections: [
      {
        code: "P1-SEC-A",
        titleNe: "खण्ड क: सामान्य सचेतना (General Awareness)",
        titleEn: "Section A: General Awareness (Level I: 60%, Level II: 40%)",
        marks: 60,
        questionCount: 60,
        marksPerQuestion: 1,
        units: [
          {
            code: "P1-A-01",
            subjectArea: "NEPAL_BAGMATI_GK",
            titleNe: "१. भूगोल (विश्व र नेपालको भूगोल)",
            titleEn: "1. Geography (World & Nepal Geography)",
            subtopicsNe: [
              "१.१ विश्वको भूगोल: महादेशहरू, प्रमुख नदी तथा महासागरहरू, हावापानी र जलवायु, सभ्यता, भूपरिवेष्ठित मुलुकहरू, जनसङ्ख्या र आकारमा विश्वका १० ठूला तथा साना मुलुकहरू",
              "१.२ नेपालको भूगोल: हिमाल, पहाड र तराई; नदी नाला; वन जङ्गल; राष्ट्रिय निकुञ्ज र आरक्षणहरू; बसोबास र बसाइँ सराइ; सहरीकरण; सीमाना (बागमती प्रदेशका १३ जिल्ला सहित)",
              "१.३ समसामयिक भौगोलिक महत्वका विषयहरू",
            ],
            subtopicsEn: [
              "1.1 World Geography: Continents, major rivers & oceans, climate, civilizations, landlocked countries, top 10 largest/smallest countries by population & area",
              "1.2 Geography of Nepal: Mountain, Hill & Terai, rivers, forests, national parks & reserves, settlement & migration, urbanization, borders (including Bagmati's 13 districts)",
              "1.3 Contemporary geographical issues",
            ],
            isOfficialSyllabus: true,
          },
          {
            code: "P1-A-02",
            subjectArea: "NEPAL_BAGMATI_GK",
            titleNe: "२. इतिहास (विश्व र नेपालको इतिहास)",
            titleEn: "2. History (World & Nepal History)",
            subtopicsNe: [
              "२.१ विश्व इतिहास: पहिलो र दोस्रो विश्वयुद्ध, स्पेनिस फ्लु (१९१८-१९२०), भारतको स्वतन्त्रता सङ्ग्राम, भारत-पाकिस्तान सम्बन्ध, बङ्गलादेश स्वतन्त्रता, सिक्किम विलय, श्रीलङ्काको सिभिल वार (१९९८-२००८), सोभियत सङ्घ विघटन, ९/११ आतङ्कवाद, चीनको सांस्कृतिक क्रान्ति र आर्थिक विकास",
              "२.२ नेपालको इतिहास: बाइसे चौबीसे राज्यहरू, नेपालको एकीकरण, सुगौली सन्धि, जहानिया शासन, नेपाल-भारत मैत्री सन्धि, प्रजातन्त्रको स्थापना, जनमत सङ्ग्रह, बहुदलीय व्यवस्था, सशस्त्र द्वन्द्व र असर, विस्तृत शान्ति सम्झौता, गणतन्त्रको स्थापना, संविधान सभा र सरकारको गठन",
            ],
            subtopicsEn: [
              "2.1 World History: WWI & WWII, Spanish Flu (1918/1920), Indian Independence, India-Pakistan relations, Bangladesh, Sikkim merger, Sri Lanka Civil War, USSR dissolution, 9/11, China's Cultural Revolution & economic rise",
              "2.2 History of Nepal: Baise-Chaubise states, Unification of Nepal, Treaty of Sugauli, Rana rule, 1950 Treaty, Democracy 2007, Referendum 2037, Multiparty 2046, Armed Conflict, Comprehensive Peace Accord, Republic & Constituent Assembly",
            ],
            isOfficialSyllabus: true,
          },
          {
            code: "P1-A-03",
            subjectArea: "ECONOMICS",
            titleNe: "३. अर्थव्यवस्था (विश्व र नेपालको अर्थव्यवस्था)",
            titleEn: "3. Economy (World & Nepal Economy)",
            subtopicsNe: [
              "३.१ विश्व अर्थव्यवस्था: महान मन्दी (१९२९-१९३९), बजार अर्थव्यवस्था, समाजवादी अर्थव्यवस्था, सन् २००७/०८ को वित्तीय सङ्कट, भूमण्डलीकरण (Globalization), निजीकरण, सहकारी अर्थव्यवस्थाको विश्व अभ्यास",
              "३.२ नेपालको अर्थव्यवस्था: स्रोत तथा पूर्वाधारहरू, योजनाबद्ध विकास, चालू पञ्चवर्षीय योजना (सङ्घ र बागमती प्रदेश) को प्राथमिकता र उद्देश्य, वैदेशिक व्यापार र लगानी, निजी क्षेत्र, सहकारी क्षेत्र, समग्र आर्थिक अवस्था, देशको गरिबी र प्रादेशिक अवस्था, वित्त तथा मौद्रिक नीति, बैंक तथा वित्तीय संस्थाहरू",
            ],
            subtopicsEn: [
              "3.1 World Economy: Great Depression (1929-1939), Market & Socialist economies, 2007/08 Financial Crisis, Globalization, Privatization, Global cooperative economy",
              "3.2 Nepal Economy: Resources & infrastructure, Planned development, Current Periodic Plan (Federal & Bagmati Province), Foreign trade & investment, Private & Cooperative sectors, Poverty (National & Provincial), Fiscal & Monetary policy, BFIs",
            ],
            isOfficialSyllabus: true,
          },
          {
            code: "P1-A-04",
            subjectArea: "NEPAL_BAGMATI_GK",
            titleNe: "४. नेपालको शिक्षा र रोजगारी",
            titleEn: "4. Education and Employment in Nepal",
            subtopicsNe: [
              "साक्षरता, विद्यालय शिक्षा, उच्च शिक्षा, प्राविधिक जनशक्ति",
              "रोजगारीको अवस्था, वैदेशिक रोजगारी, विप्रेषण आय र अर्थतन्त्रसँगको सम्बन्ध, रोजगार वृद्धिका कार्यक्रमहरू",
            ],
            subtopicsEn: [
              "Literacy, school education, higher education, technical human resources",
              "Employment status, foreign employment, remittance & economy linkage, employment generation programs",
            ],
            isOfficialSyllabus: true,
          },
          {
            code: "P1-A-05",
            subjectArea: "NEPAL_BAGMATI_GK",
            titleNe: "५. स्वास्थ्य",
            titleEn: "5. Health",
            subtopicsNe: [
              "विश्व एवम् नेपालको प्रमुख स्वास्थ्य सूचकहरू",
              "घातक सरुवा रोगहरू, नसर्ने घातक रोगहरू, एचआइभी एड्स, महामारी, कोभिड-१९ सम्बन्धी विविध जानकारी",
            ],
            subtopicsEn: [
              "Major health indicators of World & Nepal",
              "Communicable & non-communicable diseases, HIV/AIDS, epidemics, COVID-19",
            ],
            isOfficialSyllabus: true,
          },
          {
            code: "P1-A-06",
            subjectArea: "NEPAL_BAGMATI_GK",
            titleNe: "६. विपद् र वातावरण",
            titleEn: "6. Disaster and Environment",
            subtopicsNe: [
              "भोकमरी, कुपोषण, भूकम्प, साइक्लोन, भोल्कानो, टोर्नाडो, बाढी पहिरो, सडक दुर्घटना",
              "मौसम परिवर्तन, कार्बन व्यापार, सहस्राब्दी विकास लक्ष्य (MDGs) तथा दिगो विकासका लक्ष्यहरू (SDGs)",
              "वातावरण सम्बन्धी महत्वपूर्ण सभा सम्मेलन तथा सहमतिहरू, विश्व/क्षेत्रीय सङ्गठनहरू",
            ],
            subtopicsEn: [
              "Famine, malnutrition, earthquake, cyclone, volcano, tornado, flood & landslide, road accidents",
              "Climate change, carbon trading, MDGs & SDGs",
              "Major environmental conventions, agreements, and global/regional organizations",
            ],
            isOfficialSyllabus: true,
          },
          {
            code: "P1-A-07",
            subjectArea: "GOVERNANCE",
            titleNe: "७. शासकीय प्रणाली",
            titleEn: "7. Governance System",
            subtopicsNe: [
              "नेपालको संविधानहरू, सङ्घीयता, राजनीतिक दलहरू, निर्वाचन पद्धति",
              "विभिन्न तहका शासकीय संरचना (सङ्घ, प्रदेश र स्थानीय तह) र एकल तथा साझा अधिकार क्षेत्रहरू",
              "विभिन्न तहका शासकीय संरचनाहरू बीच आपसी समन्वय र सहकार्यका क्षेत्रहरू, स्रोतको बाँडफाँड",
            ],
            subtopicsEn: [
              "Constitutions of Nepal, federalism, political parties, electoral system",
              "Governance structures (Federal, Provincial, Local) and exclusive/concurrent powers",
              "Intergovernmental coordination, cooperation, and resource sharing",
            ],
            isOfficialSyllabus: true,
          },
          {
            code: "P1-A-08",
            subjectArea: "NEPAL_BAGMATI_GK",
            titleNe: "८. नेपालका सांस्कृतिक सम्पदा र पर्यटन",
            titleEn: "8. Cultural Heritage and Tourism of Nepal",
            subtopicsNe: [
              "नेपालका सांस्कृतिक सम्पदा, पर्यटकीय स्थल तथा प्रमुख पर्यटकीय गतिविधिहरू (बागमतीका विश्व सम्पदा सहित)",
              "पर्यटन उद्योग व्यवसायको अवस्था, पर्यटन पूर्वाधार एवम् प्राकृतिक सम्पदाहरू",
              "विश्व आर्थिक विकासमा पर्यटन उद्योगको अवधारणा",
            ],
            subtopicsEn: [
              "Cultural heritage, tourist destinations & activities (including UNESCO sites in Bagmati Province)",
              "Tourism industry status, tourism infrastructure & natural heritage",
              "Role of tourism industry in world economic development",
            ],
            isOfficialSyllabus: true,
          },
          {
            code: "P1-A-09",
            subjectArea: "NEPAL_BAGMATI_GK",
            titleNe: "९. विज्ञान",
            titleEn: "9. Science",
            subtopicsNe: [
              "सौर्यमण्डल, ग्रह र नक्षत्रहरू, मेजरमेण्ट (मापन एकाइहरू)",
              "मानव जीवनमा प्रभाव पार्ने प्रमुख अन्वेषण र आविष्कारहरू, प्रसिद्ध वैज्ञानिक तथा उनीहरूको योगदान",
            ],
            subtopicsEn: [
              "Solar system, planets & stars, measurement units",
              "Major inventions & discoveries impacting human life, famous scientists and their contributions",
            ],
            isOfficialSyllabus: true,
          },
          {
            code: "P1-A-10",
            subjectArea: "OFFICE_MGMT",
            titleNe: "१०. कम्प्युटर र इन्टरनेट प्रविधि",
            titleEn: "10. Computer and Internet Technology",
            subtopicsNe: [
              "World Wide Web को स्थापना र प्रयोग, कम्प्युटर प्रविधिको विकास र उपलब्धि",
              "स्याटेलाइट प्रविधिको विकास र प्रभाव, इन्टरनेट र सामाजिक सञ्जालको उपयोग",
              "कम्प्युटर उपयोगमा प्रयोग गरिने महत्वपूर्ण शब्दावलीहरू (Glossary), सूचना प्रविधि सम्बन्धी समसामयिक ज्ञान",
            ],
            subtopicsEn: [
              "Origin & use of WWW, evolution & achievements of computer technology",
              "Satellite technology impact, Internet & social media usage",
              "Important ICT glossary and contemporary IT developments",
            ],
            isOfficialSyllabus: true,
          },
          {
            code: "P1-A-11",
            subjectArea: "GOVERNANCE",
            titleNe: "११. राजनीति",
            titleEn: "11. Politics",
            subtopicsNe: [
              "(क) विश्वका राजनीतिक व्यवस्थाहरू: संवैधानिक राजतन्त्र, निरङ्कुश राजतन्त्र, गणतन्त्र, बहुदलीय व्यवस्था, एकात्मक र सङ्घीय, कार्यकारी राष्ट्रपति/प्रधानमन्त्री, साम्यवादी र संसदीय व्यवस्था",
              "(ख) नेपाल र विश्वमा प्रचलनमा रहेका राजनीतिक प्रतिनिधित्व प्रणालीहरू एवम् अभ्यास",
              "(ग) विश्वका प्रमुख राजनीतिक नेता र योगदान: महात्मा गान्धी, नेल्सन मण्डेला, माओत्सेतुङ्ग, लेनिन, मार्टिन लुथर किङ्ग, लि क्वान यु, किम इल सुङ, पार्क चुङ्ग ही आदि",
              "(घ) नेपालका प्रमुख राजनीतिक व्यक्तित्वहरू बारे सामान्य जानकारी",
            ],
            subtopicsEn: [
              "(a) Political systems: Constitutional & Absolute Monarchy, Republic, Multiparty, Unitary & Federal, Presidential/Prime Ministerial, Communist & Parliamentary systems",
              "(b) Political representation systems in Nepal and the world",
              "(c) Major world political leaders: Gandhi, Mandela, Mao, Lenin, MLK Jr., Lee Kuan Yew, Kim Il-sung, Park Chung-hee",
              "(d) General overview of prominent political figures of Nepal",
            ],
            isOfficialSyllabus: true,
          },
          {
            code: "P1-A-12",
            subjectArea: "GOVERNANCE",
            titleNe: "१२. मानव अधिकार",
            titleEn: "12. Human Rights",
            subtopicsNe: [
              "सन् १९४८ को विश्वव्यापी मानव अधिकार घोषणापत्र (UDHR)",
              "अन्तर्राष्ट्रिय अदालत (ICJ), IHRC, Global Watch, Human Rights Watch, UNHCR, Amnesty International, ICRC",
              "नेपालको राष्ट्रिय मानव अधिकार आयोग र भूमिका, मानव अधिकार सम्बन्धी समसामयिक घटनाहरू",
            ],
            subtopicsEn: [
              "Universal Declaration of Human Rights (UDHR 1948)",
              "ICJ, IHRC, Global Watch, HRW, UNHCR, Amnesty International, ICRC",
              "National Human Rights Commission of Nepal and contemporary human rights issues",
            ],
            isOfficialSyllabus: true,
          },
          {
            code: "P1-A-13",
            subjectArea: "NEPAL_BAGMATI_GK",
            titleNe: "१३. खेल, साहित्य, सङ्गीत, कला र पुरस्कार",
            titleEn: "13. Sports, Literature, Music, Art and Awards",
            subtopicsNe: [
              "ओलम्पिक, विश्वकप (फुटबल र क्रिकेट), साफ (SAG) खेलकुद, नेपालका प्रमुख खेलाडीहरू",
              "नेपाली साहित्य, कला र सङ्गीत एवम् राष्ट्रियस्तरका पुरस्कार सम्बन्धी जानकारी",
            ],
            subtopicsEn: [
              "Olympics, FIFA/Cricket World Cup, South Asian Games, prominent Nepali athletes",
              "Nepali literature, art, music, and national-level awards (Madan Puraskar, etc.)",
            ],
            isOfficialSyllabus: true,
          },
          {
            code: "P1-A-14",
            subjectArea: "NEPAL_BAGMATI_GK",
            titleNe: "१४. क्षेत्रीय तथा अन्तर्राष्ट्रिय सङ्गठन/निकायहरू",
            titleEn: "14. Regional and International Organizations",
            subtopicsNe: [
              "(क) BIMSTEC, SAARC, ASEAN, EU, G-20, PATA, ADB",
              "(ख) UN, UNDP, ILO, WTO, World Bank, IMF, WHO, ICA, WIPO, ITU, UNICEF, UNWTO, FAO, Transparency International, FATF, INTERPOL",
            ],
            subtopicsEn: [
              "(a) BIMSTEC, SAARC, ASEAN, European Union, G-20, PATA, Asian Development Bank (ADB)",
              "(b) UN, UNDP, ILO, WTO, World Bank, IMF, WHO, ICA, WIPO, ITU, UNICEF, UNWTO, FAO, Transparency International, FATF, INTERPOL",
            ],
            isOfficialSyllabus: true,
          },
          {
            code: "P1-A-15",
            subjectArea: "PUBLIC_ADMIN",
            titleNe: "१५. व्यवस्थापन सचेतना (Management Awareness)",
            titleEn: "15. Management Awareness",
            subtopicsNe: [
              "Bureaucratic Theory (Max Weber), Scientific Management (F.W. Taylor), Administrative Management (Henri Fayol)",
              "Hierarchy of Needs (Maslow), Theory X & Y (McGregor), Human Relation Theory (Elton Mayo), Contingency Management (Fred Fiedler)",
              "Classical, Modern & Matrix Management, POSDCORB (Luther Gulick), ISO Standards",
              "Gantt Chart, CPM, PERT Chart, SWOT Analysis, Collective Bargaining, Cost-Benefit Analysis, NPV, IRR, Economies of Scale",
            ],
            subtopicsEn: [
              "Weber's Bureaucracy, Taylor's Scientific Management, Fayol's 14 Principles",
              "Maslow's Needs, McGregor's Theory X & Y, Elton Mayo's Human Relations, Fiedler's Contingency",
              "Classical, Modern & Matrix Management, Gulick's POSDCORB, ISO",
              "Gantt, CPM, PERT, SWOT, Collective Bargaining, CBA, NPV, IRR, Economies of Scale",
            ],
            isOfficialSyllabus: true,
          },
        ],
      },
      {
        code: "P1-SEC-B",
        titleNe: "खण्ड ख: अभिरुचि परीक्षण (Aptitude Test)",
        titleEn: "Section B: Aptitude Test (3 questions per unit)",
        marks: 15,
        questionCount: 15,
        marksPerQuestion: 1,
        units: [
          {
            code: "P1-B-01",
            subjectArea: "ADMIN_APTITUDE",
            titleNe: "१. शाब्दिक तर्कशक्ति (Verbal Reasoning)",
            titleEn: "1. Verbal Reasoning",
            subtopicsNe: [
              "Series, analogy, classification, coding-decoding, insert missing character",
              "Common property, matrices, direction & distance sense, ranking order, assertion & reason, induction, deduction, course of action",
            ],
            subtopicsEn: [
              "Series, analogy, classification, coding-decoding, missing character",
              "Common property, matrices, direction & distance, ranking, assertion-reason, induction, deduction, course of action",
            ],
            isOfficialSyllabus: true,
          },
          {
            code: "P1-B-02",
            subjectArea: "ADMIN_APTITUDE",
            titleNe: "२. अशाब्दिक तर्कशक्ति (Non-Verbal Reasoning)",
            titleEn: "2. Non-Verbal Reasoning",
            subtopicsNe: [
              "Series, analogy, classification, Venn diagrams, matrices",
              "Construction of squares & triangles, figure formation & analysis, dot situation, water images, mirror images, embedded figures",
            ],
            subtopicsEn: [
              "Series, analogy, classification, Venn diagrams, matrices",
              "Squares/triangles construction, figure analysis, dot situation, water/mirror images, embedded figures",
            ],
            isOfficialSyllabus: true,
          },
          {
            code: "P1-B-03",
            subjectArea: "ADMIN_APTITUDE",
            titleNe: "३. संख्यात्मक अभिरुचि (Quantitative Aptitude)",
            titleEn: "3. Quantitative Aptitude",
            subtopicsNe: [
              "Arithmetical reasoning/operation, percentage, fraction, decimal, ratio",
              "Average, profit & loss, date/calendar, time and work",
            ],
            subtopicsEn: [
              "Arithmetical operations, percentage, fractions, decimals, ratio",
              "Average, profit & loss, date/calendar, time and work",
            ],
            isOfficialSyllabus: true,
          },
          {
            code: "P1-B-04",
            subjectArea: "ADMIN_APTITUDE",
            titleNe: "४. सामान्य मानसिक क्षमता र विश्लेषणात्मक तर्कशक्ति",
            titleEn: "4. General Mental Ability, Logical & Analytical Reasoning",
            subtopicsNe: [
              "General mental ability, syllogisms, logical puzzles, administrative judgement",
              "Analytical reasoning and structured decision making",
            ],
            subtopicsEn: [
              "General mental ability, syllogisms, logical puzzles, administrative judgement",
              "Analytical reasoning and structured decision making",
            ],
            isOfficialSyllabus: true,
          },
          {
            code: "P1-B-05",
            subjectArea: "ADMIN_APTITUDE",
            titleNe: "५. तथ्याङ्क विश्लेषण (Data Interpretation)",
            titleEn: "5. Data Interpretation",
            subtopicsNe: [
              "Charts (bar, pie, line), graphs, statistical tables",
              "Data sufficiency and numerical inference",
            ],
            subtopicsEn: [
              "Charts (bar, pie, line), graphs, statistical tables",
              "Data sufficiency and numerical inference",
            ],
            isOfficialSyllabus: true,
          },
        ],
      },
      {
        code: "P1-SEC-C",
        titleNe: "खण्ड ग: भाषा परीक्षण (नेपाली र अङ्ग्रेजी)",
        titleEn: "Section C: Language Competency (Nepali 10 + English 15)",
        marks: 25,
        questionCount: 25,
        marksPerQuestion: 1,
        units: [
          {
            code: "P1-C-01",
            subjectArea: "LANGUAGE_COMPETENCY",
            titleNe: "१. नेपाली शुद्धाशुद्धि सम्बन्धी (१० अङ्क)",
            titleEn: "1. Nepali Grammar & Official Writing Accuracy (10 Marks)",
            subtopicsNe: [
              "सरकारी कामकाजको लेखाइ: टिप्पणी र आदेश, पत्राचार, परिपत्र, निर्देशन, विज्ञप्ति, सूचना, राजपत्र, प्रतिवेदन, ऐन-नियमावली, माइन्युट, करारनामा, बयान आदि",
              "वर्णविन्यास, पदसङ्गति, पदवर्ग (नाम, सर्वनाम, विशेषण, क्रिया, अव्यय), काल, वाच्य, कारक र विभक्ति, लिङ्ग, वचन, पुरुष",
              "शब्द भण्डार र निर्माण: तत्सम, तद्भव, आगन्तुक, उपसर्ग, प्रत्यय, समास, द्वित्व, ह्रस्व-दीर्घ, श/ष/स, ब/व, शिरबिन्दु र चन्द्रबिन्दु",
            ],
            subtopicsEn: [
              "Official Nepali drafting accuracy: Tippani & Adesh, circulars, directives, gazettes, minutes, reports, contracts",
              "Orthography (Varnavinyas), agreement, parts of speech, tense, voice, case markers, gender/number",
              "Word formation: Tatsam, Tadbhav, loanwords, prefixes, suffixes, compounds, spelling rules",
            ],
            isOfficialSyllabus: true,
          },
          {
            code: "P1-C-02",
            subjectArea: "LANGUAGE_COMPETENCY",
            titleNe: "२.१ English Comprehension (५ अङ्क)",
            titleEn: "2.1 English Reading Comprehension (5 Marks)",
            subtopicsNe: [
              "Passage-based fact finding, inferential questions, core theme identification",
              "True/false identification, issues raised, and language-based comprehension",
            ],
            subtopicsEn: [
              "Passage-based fact finding, inferential reasoning, core theme",
              "True/false identification, issues raised, language-based questions",
            ],
            isOfficialSyllabus: true,
          },
          {
            code: "P1-C-03",
            subjectArea: "LANGUAGE_COMPETENCY",
            titleNe: "२.२ English Vocabulary (५ अङ्क)",
            titleEn: "2.2 English Vocabulary (5 Marks)",
            subtopicsNe: [
              "Literal, figurative & contextual meaning of words, single word substitution",
              "Synonyms, antonyms, derivatives, homonyms & homophones",
            ],
            subtopicsEn: [
              "Literal/figurative/contextual word meaning, one-word substitution",
              "Synonyms/antonyms, derivatives, homonyms/homophones",
            ],
            isOfficialSyllabus: true,
          },
          {
            code: "P1-C-04",
            subjectArea: "LANGUAGE_COMPETENCY",
            titleNe: "२.३ English Syntactic Ability (५ अङ्क)",
            titleEn: "2.3 English Syntactic Ability (5 Marks)",
            subtopicsNe: [
              "Subject-verb agreement, tense, parallel structures, clauses, modifiers, conditionals",
              "Phrasal expressions, shifts (tense/number/person), transformations, prepositions/conjunctions, parts of speech",
            ],
            subtopicsEn: [
              "Agreement, tense, parallel structures, clauses, modifiers, conditionals",
              "Phrasal expressions, shifts, transformations, prepositions/conjunctions, parts of speech",
            ],
            isOfficialSyllabus: true,
          },
        ],
      },
    ],
  },
  {
    paperNumber: 2,
    code: "PAPER-2-GOV",
    phase: "SECOND_PHASE_SUBJECTIVE",
    titleNe: "द्वितीय पत्र: शासन प्रणाली (Governance System)",
    titleEn: "Paper II: Governance System",
    fullMarks: 100,
    passMarks: 40,
    durationMinutes: 180,
    questionFormatNe: "१० विषयगत प्रश्न × १० अङ्क (खण्ड क: ४, खण्ड ख: ३, खण्ड ग: ३)",
    questionFormatEn: "10 Subjective Questions × 10 marks (Sec A: 4, Sec B: 3, Sec C: 3)",
    negativeMarkingPct: 0,
    sections: [
      {
        code: "P2-SEC-A",
        titleNe: "खण्ड क: संविधान र कानुनी व्यवस्था (४० अङ्क)",
        titleEn: "Section A: Constitution and Legal Framework (40 Marks)",
        marks: 40,
        questionCount: 4,
        marksPerQuestion: 10,
        units: [
          {
            code: "P2-A-01",
            subjectArea: "GOVERNANCE",
            titleNe: "१. नेपालको संवैधानिक विकास",
            titleEn: "1. Constitutional Development of Nepal",
            subtopicsNe: [
              "नेपाल सरकार वैधानिक कानुन २००४ देखि नेपालको संविधान २०७२ सम्मको ऐतिहासिक विकासक्रम",
              "विभिन्न संविधानहरूको तुलनात्मक विशेषता र संवैधानिक उपलब्धिहरू",
            ],
            subtopicsEn: [
              "Evolution from Government of Nepal Act 2004 BS to Constitution of Nepal 2072 BS",
              "Comparative features and constitutional milestones",
            ],
            isOfficialSyllabus: true,
          },
          {
            code: "P2-A-02",
            subjectArea: "GOVERNANCE",
            titleNe: "२. नेपालको संविधान २०७२: मूलभूत विशेषता, मौलिक हक र निर्देशक सिद्धान्त",
            titleEn: "2. Constitution of Nepal 2072: Core Features, Rights & Directive Principles",
            subtopicsNe: [
              "मूलभूत विशेषताहरू, प्रस्तावना, संविधान संशोधन प्रक्रिया (धारा २७४)",
              "नागरिकता (भाग २), मौलिक हक र कर्तव्य (धारा १६–४८)",
              "राज्यका निर्देशक सिद्धान्त, नीति तथा दायित्व (भाग ४, धारा ४९–५५)",
            ],
            subtopicsEn: [
              "Salient features, Preamble, Constitutional Amendment (Art. 274)",
              "Citizenship (Part 2), Fundamental Rights & Duties (Art. 16–48)",
              "Directive Principles, Policies & Obligations of the State (Part 4, Art. 49–55)",
            ],
            isOfficialSyllabus: true,
          },
          {
            code: "P2-A-03",
            subjectArea: "GOVERNANCE",
            titleNe: "३. सङ्घ, प्रदेश र स्थानीय तहका अङ्गहरू तथा नियन्त्रण र सन्तुलन",
            titleEn: "3. Organs of Federal, Provincial & Local Governments and Checks & Balances",
            subtopicsNe: [
              "सङ्घ, प्रदेश (बागमती प्रदेश सभा/सरकार सहित) र स्थानीय तहको व्यवस्थापिका, कार्यपालिका र न्यायपालिकाको स्वरूप",
              "शक्ति पृथकीकरण तथा नियन्त्रण र सन्तुलन (Checks and Balances) सम्बन्धी संवैधानिक व्यवस्था",
            ],
            subtopicsEn: [
              "Structure of Legislature, Executive, and Judiciary across Federal, Provincial (Bagmati) and Local levels",
              "Separation of powers and constitutional checks and balances",
            ],
            isOfficialSyllabus: true,
          },
          {
            code: "P2-A-04",
            subjectArea: "GOVERNANCE",
            titleNe: "४. तीन तहका सरकार बीच अन्तरसम्बन्ध र कामको बाँडफाँड",
            titleEn: "4. Intergovernmental Relations and Division of Powers",
            subtopicsNe: [
              "सहकारिता, सहअस्तित्व र समन्वयको सिद्धान्त (धारा २३२)",
              "अनुसूची ५, ६, ७, ८, ९ बमोजिम एकल र साझा अधिकार सूची तथा अवशिष्ट अधिकार",
              "अन्तरप्रदेश परिषद् र समन्वय संयन्त्रहरू",
            ],
            subtopicsEn: [
              "Principles of cooperation, coexistence, and coordination (Art. 232)",
              "Exclusive, concurrent (Schedules 5–9) and residual powers",
              "Inter-Provincial Council and intergovernmental coordination mechanisms",
            ],
            isOfficialSyllabus: true,
          },
          {
            code: "P2-A-05",
            subjectArea: "GOVERNANCE",
            titleNe: "५. संसदीय समितिहरू र संवैधानिक निकायहरूको व्यवस्था",
            titleEn: "5. Parliamentary Committees and Constitutional Bodies",
            subtopicsNe: [
              "सङ्घीय संसद र बागमती प्रदेश सभाका विषयगत तथा विशेष संसदीय समितिहरू र संसदीय निगरानी",
              "अख्तियार दुरुपयोग अनुसन्धान आयोग, महालेखापरीक्षक, लोक सेवा आयोग, प्रदेश लोक सेवा आयोग, निर्वाचन आयोग, राष्ट्रिय मानव अधिकार आयोग, राष्ट्रिय प्राकृतिक स्रोत तथा वित्त आयोग लगायत १३ संवैधानिक निकाय",
            ],
            subtopicsEn: [
              "Federal & Bagmati Provincial Parliamentary Committees and legislative oversight",
              "CIAA, OAG, PSC, Provincial PSC (Bagmati), ECN, NHRC, NNRFC, and inclusive commissions",
            ],
            isOfficialSyllabus: true,
          },
          {
            code: "P2-A-06",
            subjectArea: "LAW",
            titleNe: "६. कानुनका स्रोतहरू तथा नेपालमा कानुन निर्माणको प्रक्रिया",
            titleEn: "6. Sources of Law and Legislative Process in Nepal",
            subtopicsNe: [
              "कानुनका प्राथमिक र सहायक स्रोतहरू (संविधान, ऐन, नजिर, प्रथा, प्रत्यायोजित विधायन)",
              "सङ्घीय संसद, बागमती प्रदेश सभा र स्थानीय सभामा विधेयक तर्जुमा, प्रस्तुति, दफावार छलफल, प्रमाणीकरण र राजपत्र प्रकाशन प्रक्रिया",
            ],
            subtopicsEn: [
              "Primary & secondary sources of law (Constitution, statutes, precedent, custom, delegated legislation)",
              "Law-making process at Federal Parliament, Bagmati Provincial Assembly, and Local Assemblies",
            ],
            isOfficialSyllabus: true,
          },
          {
            code: "P2-A-07",
            subjectArea: "LAW",
            titleNe: "७. महत्वपूर्ण कानुनी व्यवस्थाहरू (प्रमुख ९ सङ्घीय ऐनहरू)",
            titleEn: "7. Major Legal Provisions (9 Official Core Federal Acts)",
            subtopicsNe: [
              "स्थानीय प्रशासन ऐन, २०२८ | भ्रष्टाचार निवारण ऐन, २०५९ | अख्तियार दुरुपयोग अनुसन्धान ऐन, २०४८",
              "स्थानीय सरकार सञ्चालन ऐन, २०७४ | सहकारी ऐन, २०७४ | सम्पत्ति शुद्धिकरण (मनी लाउन्डरिङ) निवारण ऐन, २०६४",
              "सार्वजनिक खरिद ऐन, २०६३ | श्रम ऐन, २०७४ | मुलुकी देवानी संहिता, २०७४",
            ],
            subtopicsEn: [
              "Local Administration Act 2028 | Prevention of Corruption Act 2059 | CIAA Act 2048",
              "Local Government Operation Act 2074 | Cooperatives Act 2074 | Asset (Money) Laundering Prevention Act 2064",
              "Public Procurement Act 2063 | Labour Act 2074 | National Civil Code 2074",
            ],
            isOfficialSyllabus: true,
          },
        ],
      },
      {
        code: "P2-SEC-B",
        titleNe: "खण्ड ख: सार्वजनिक सेवा र सुशासन (३० अङ्क)",
        titleEn: "Section B: Public Service and Good Governance (30 Marks)",
        marks: 30,
        questionCount: 3,
        marksPerQuestion: 10,
        units: [
          {
            code: "P2-B-01",
            subjectArea: "CIVIL_SERVICE",
            titleNe: "१. सार्वजनिक सेवा: अवधारणा, भूमिका, सदाचार र नैतिक मूल्यहरू",
            titleEn: "1. Public Service: Concept, Role, Integrity and Ethical Values",
            subtopicsNe: [
              "सार्वजनिक सेवाको अवधारणा, क्षेत्र, विशेषता र भूमिका",
              "प्रतिबद्ध, निष्पक्ष, तटस्थ, पारदर्शी र उत्तरदायी भूमिकाको आशय र महत्व",
              "सार्वजनिक सम्पत्ति र कोषको सुरक्षा तथा उपयोग, सार्वजनिक सेवामा सदाचार र नैतिक मूल्यहरू",
            ],
            subtopicsEn: [
              "Concept, scope, characteristics, and role of public service",
              "Commitment, impartiality, neutrality, transparency, and accountability",
              "Protection of public property/funds, ethics and integrity in public service",
            ],
            isOfficialSyllabus: true,
          },
          {
            code: "P2-B-02",
            subjectArea: "CIVIL_SERVICE",
            titleNe: "२. सेवा प्रवाहको प्रभावकारिता",
            titleEn: "2. Effectiveness of Public Service Delivery",
            subtopicsNe: [
              "कर्मचारी अनुशासन र आचरण, सूचनाको हक र सूचना सम्प्रेषण सम्बन्धी व्यवस्था",
              "क्षतिपूर्ति सहितको नागरिक बडापत्र, गुनासो व्यवस्थापन, सार्वजनिक सुनुवाइ",
              "सूचना प्रविधिको उपयोग र विद्युतीय शासन (E-Governance), सुपरिवेक्षण र अनुगमन, विभागीय कारवाही र पुरस्कार",
            ],
            subtopicsEn: [
              "Civil servant discipline & code of conduct, Right to Information (RTI)",
              "Citizen Charter with compensation, grievance handling, public hearing",
              "ICT & E-Governance, supervision & monitoring, departmental action and rewards",
            ],
            isOfficialSyllabus: true,
          },
          {
            code: "P2-B-03",
            subjectArea: "GOVERNANCE",
            titleNe: "३. सुशासन (Good Governance)",
            titleEn: "3. Good Governance",
            subtopicsNe: [
              "सुशासनको अवधारणा र विशेषताहरू (सुशासन ऐन २०६४ सहित)",
              "सुशासनका लागि भएका कानुनी र संरचनागत व्यवस्थाहरू, प्रमुख समस्या र कारणहरू",
            ],
            subtopicsEn: [
              "Concept and attributes of Good Governance (including Good Governance Act 2064)",
              "Legal & institutional arrangements, major challenges and root causes",
            ],
            isOfficialSyllabus: true,
          },
          {
            code: "P2-B-04",
            subjectArea: "GOVERNANCE",
            titleNe: "४. नागरिक समाज एवम् सञ्चार जगतको भूमिका",
            titleEn: "4. Role of Civil Society and Media",
            subtopicsNe: [
              "लोकतान्त्रिक शासन, सार्वजनिक उत्तरदायित्व र भ्रष्टाचार नियन्त्रणमा नागरिक समाजको भूमिका",
              "चौँथो अङ्गको रूपमा सञ्चार जगत, खोज पत्रकारिता, नीति पैरवी र सामाजिक सञ्जालको जिम्मेवारी",
            ],
            subtopicsEn: [
              "Role of civil society in accountability, inclusion, and anti-corruption",
              "Role of mass media as fourth estate, investigative journalism, and responsible media",
            ],
            isOfficialSyllabus: true,
          },
        ],
      },
      {
        code: "P2-SEC-C",
        titleNe: "खण्ड ग: नीति तथा योजना र जनशक्ति व्यवस्थापन (३० अङ्क)",
        titleEn: "Section C: Policy, Planning and Human Resource Management (30 Marks)",
        marks: 30,
        questionCount: 3,
        marksPerQuestion: 10,
        units: [
          {
            code: "P2-C-01",
            subjectArea: "PUBLIC_ADMIN",
            titleNe: "१. सार्वजनिक नीति तथा महत्वपूर्ण राष्ट्रिय नीतिहरू",
            titleEn: "1. Public Policy and Key National Policies",
            subtopicsNe: [
              "सार्वजनिक नीति: परिचय, नीति तर्जुमा, नीति विश्लेषण, कार्यान्वयन र मूल्याङ्कन",
              "महत्वपूर्ण राष्ट्रिय नीतिहरू: कृषि, उद्योग, जलस्रोत, पर्यटन, सहकारी र श्रम नीति",
            ],
            subtopicsEn: [
              "Public policy cycle: formulation, analysis, implementation, monitoring & evaluation",
              "Key National Policies: Agriculture, Industry, Water Resources, Tourism, Cooperatives & Labour",
            ],
            isOfficialSyllabus: true,
          },
          {
            code: "P2-C-02",
            subjectArea: "ECONOMICS",
            titleNe: "२. आवधिक योजना, बागमती प्रदेशको चालू पञ्चवर्षीय योजना र आयोजना व्यवस्थापन",
            titleEn: "2. Periodic Planning, Bagmati Current Five-Year Plan & Project Management",
            subtopicsNe: [
              "आवधिक योजनाको अवधारणा र नेपालमा योजनाबद्ध विकासको पृष्ठभूमि (प्रथमदेखि सोह्रौँ योजना)",
              "बागमती प्रदेशको चालू पञ्चवर्षीय (दोस्रो आवधिक) योजनाको लक्ष्य, उद्देश्य र प्राथमिकताहरू",
              "आयोजना वा परियोजनाको अवधारणा तथा विभिन्न चरणहरू (Project Cycle)",
            ],
            subtopicsEn: [
              "Concept of periodic planning and planned development history in Nepal",
              "Goals, objectives & priorities of Bagmati Province's current Periodic Plan",
              "Concept of projects and stages of the Project Management Cycle",
            ],
            isOfficialSyllabus: true,
          },
          {
            code: "P2-C-03",
            subjectArea: "CIVIL_SERVICE",
            titleNe: "३. जनशक्ति व्यवस्थापन (HRM)",
            titleEn: "3. Human Resource Management",
            subtopicsNe: [
              "जनशक्ति प्राप्ति (Acquisition: योजना, भर्ना, छनोट, पदस्थापना)",
              "विकास (Development: तालिम, क्षमता विकास, वृत्ति विकास)",
              "उपयोग (Utilization: कार्यसम्पादन, उत्प्रेरणा) र सम्भार (Maintenance: पारिश्रमिक, कल्याण, अवकाश)",
            ],
            subtopicsEn: [
              "HR Acquisition (planning, recruitment, selection, placement)",
              "HR Development (training, capacity building, career development)",
              "HR Utilization (performance, motivation) and Maintenance (compensation, welfare, retention)",
            ],
            isOfficialSyllabus: true,
          },
        ],
      },
    ],
  },
  {
    paperNumber: 3,
    code: "PAPER-3-CONTEMP",
    phase: "SECOND_PHASE_SUBJECTIVE",
    titleNe: "तृतीय पत्र: समसामयिक विषयहरू (Contemporary Issues)",
    titleEn: "Paper III: Contemporary Issues",
    fullMarks: 100,
    passMarks: 40,
    durationMinutes: 180,
    questionFormatNe: "१० विषयगत प्रश्न × १० अङ्क (खण्ड क: ४, खण्ड ख: ३, खण्ड ग: ३)",
    questionFormatEn: "10 Subjective Questions × 10 marks (Sec A: 4, Sec B: 3, Sec C: 3)",
    negativeMarkingPct: 0,
    sections: [
      {
        code: "P3-SEC-A",
        titleNe: "खण्ड क: सामाजिक मामिला (४० अङ्क)",
        titleEn: "Section A: Social Affairs (40 Marks)",
        marks: 40,
        questionCount: 4,
        marksPerQuestion: 10,
        units: [
          { code: "P3-A-01", subjectArea: "CONTEMPORARY_ISSUES", titleNe: "१. जनसङ्ख्याको बनौट र विशेषताहरू", titleEn: "1. Demographic Structure and Characteristics", subtopicsNe: ["राष्ट्रिय जनगणना २०७८ अनुसार नेपाल र बागमती प्रदेशको जनसाङ्ख्यिक बनौट, जनसाङ्ख्यिक लाभांश र बसाइँसराइ"], subtopicsEn: ["Population structure of Nepal & Bagmati per Census 2078 BS, demographic dividend, migration"], isOfficialSyllabus: true },
          { code: "P3-A-02", subjectArea: "CONTEMPORARY_ISSUES", titleNe: "२. सामाजिक द्वन्द्व, कारणहरू र व्यवस्थापन", titleEn: "2. Social Conflict, Causes and Management", subtopicsNe: ["सामाजिक द्वन्द्वका स्वरूप, संरचनागत कारण र शान्तिपूर्ण द्वन्द्व रूपान्तरण संयन्त्र"], subtopicsEn: ["Types & structural causes of social conflict, conflict transformation & mediation"], isOfficialSyllabus: true },
          { code: "P3-A-03", subjectArea: "CONTEMPORARY_ISSUES", titleNe: "३. सामाजिक सुरक्षा, सामाजिक न्याय र समतामूलक समाज", titleEn: "3. Social Security, Social Justice and Equitable Society", subtopicsNe: ["योगदानमा आधारित र गैर-योगदानमा आधारित सामाजिक सुरक्षा, सामाजिक न्याय र समता"], subtopicsEn: ["Contributory & non-contributory social security, social justice, equity"], isOfficialSyllabus: true },
          { code: "P3-A-04", subjectArea: "CONTEMPORARY_ISSUES", titleNe: "४. भाषिक, धार्मिक तथा सांस्कृतिक विविधता र सामाजिक एकीकरण", titleEn: "4. Linguistic, Religious & Cultural Diversity and Social Integration", subtopicsNe: ["नेपाल र बागमती प्रदेशको बहुजातीय, बहुभाषिक (नेपाली, तामाङ, नेपालभाषा), बहुसांस्कृतिक पहिचान र सामाजिक एकीकरण"], subtopicsEn: ["Multi-ethnic, multilingual (Nepali, Tamang, Nepal Bhasa in Bagmati) diversity & social integration"], isOfficialSyllabus: true },
          { code: "P3-A-05", subjectArea: "CONTEMPORARY_ISSUES", titleNe: "५. शिक्षा र स्वास्थ्यको वर्तमान अवस्था र चुनौतीहरू", titleEn: "5. Current Status and Challenges of Education and Health", subtopicsNe: ["गुणस्तरीय शिक्षा, स्वास्थ्य बीमा, प्रादेशिक अस्पताल र आधारभूत स्वास्थ्य सेवाका चुनौती"], subtopicsEn: ["Quality education, health insurance, provincial hospitals & primary healthcare challenges"], isOfficialSyllabus: true },
          { code: "P3-A-06", subjectArea: "CONTEMPORARY_ISSUES", titleNe: "६. श्रमिकहरूको अधिकार, कर्तव्य एवम् मर्यादित काम (Decent Work)", titleEn: "6. Workers' Rights, Duties and Decent Work Framework", subtopicsNe: ["ILO Decent Work एजेन्डा, श्रम ऐन २०७४, न्यूनतम पारिश्रमिक, श्रम सुरक्षा र सामाजिक संवाद"], subtopicsEn: ["ILO Decent Work pillars, Labour Act 2074, minimum wage, OSH & social dialogue"], isOfficialSyllabus: true },
          { code: "P3-A-07", subjectArea: "CONTEMPORARY_ISSUES", titleNe: "७. लैङ्गिक विकास, आरक्षण, समावेशिता र सकारात्मक विभेद", titleEn: "7. Gender Development, Reservation, Inclusion and Affirmative Action", subtopicsNe: ["लैङ्गिक मूलप्रवाहीकरण, समानुपातिक समावेशिता, आरक्षणको प्रभावकारिता र सकारात्मक विभेद"], subtopicsEn: ["Gender mainstreaming, proportional inclusion, reservation efficacy & affirmative action"], isOfficialSyllabus: true },
          { code: "P3-A-08", subjectArea: "CONTEMPORARY_ISSUES", titleNe: "८. जेष्ठ नागरिक तथा असहाय नागरिकहरूको अधिकार, सुरक्षा र हेरचाह", titleEn: "8. Rights, Protection and Care of Senior Citizens and Vulnerable Groups", subtopicsNe: ["जेष्ठ नागरिक ऐन, सामाजिक सुरक्षा भत्ता, हेरचाह केन्द्र र पारिवारिक उत्तरदायित्व"], subtopicsEn: ["Senior Citizens Act, allowances, care homes, protection of helpless citizens"], isOfficialSyllabus: true },
          { code: "P3-A-09", subjectArea: "CONTEMPORARY_ISSUES", titleNe: "९. बालबालिकाको अधिकार तथा अपाङ्गमैत्री नीतिहरू", titleEn: "9. Child Rights and Disability-Friendly Policies", subtopicsNe: ["बालबालिका सम्बन्धी ऐन २०७५, बालश्रम निवारण, अपाङ्गता भएका व्यक्तिको अधिकार र पहुँचयुक्त पूर्वाधार"], subtopicsEn: ["Act Relating to Children 2075, child protection, disability rights & accessible infrastructure"], isOfficialSyllabus: true },
          { code: "P3-A-10", subjectArea: "CONTEMPORARY_ISSUES", titleNe: "१०. युवा विकासका विविध पक्षहरू", titleEn: "10. Dimensions of Youth Development", subtopicsNe: ["खेलकुद, मनोरञ्जन, सहभागिता, युवा उद्यमशीलता र लोकतान्त्रिक अभ्यास"], subtopicsEn: ["Sports, recreation, civic participation, youth entrepreneurship & democratic practice"], isOfficialSyllabus: true },
          { code: "P3-A-11", subjectArea: "CONTEMPORARY_ISSUES", titleNe: "११. गुठी, सहकारी, जनसहभागिता र सामूहिक कार्यहरू", titleEn: "11. Guthi, Cooperatives, Public Participation and Collective Action", subtopicsNe: ["परम्परागत गुठी प्रणाली (विशेषतः काठमाडौँ उपत्यका/बागमती), सहकारी सुशासन, जनसहभागिता र सामाजिक पुँजी"], subtopicsEn: ["Traditional Guthi system (notably Kathmandu Valley/Bagmati), cooperative governance & collective action"], isOfficialSyllabus: true },
        ],
      },
      {
        code: "P3-SEC-B",
        titleNe: "खण्ड ख: आर्थिक र वाणिज्य मामिला (३० अङ्क)",
        titleEn: "Section B: Economic and Commerce Affairs (30 Marks)",
        marks: 30,
        questionCount: 3,
        marksPerQuestion: 10,
        units: [
          { code: "P3-B-01", subjectArea: "ECONOMICS", titleNe: "१. गरिबीको अवस्था (राष्ट्रिय र प्रादेशिक) र कारणहरू", titleEn: "1. Status of Poverty (National & Provincial) and Causes", subtopicsNe: ["बहुआयामिक गरिबी र निरपेक्ष गरिबी (बागमती र राष्ट्रिय तुलना), गरिबी निवारण रणनीति"], subtopicsEn: ["Absolute & Multidimensional Poverty (National vs Bagmati Province), root causes & alleviation"], isOfficialSyllabus: true },
          { code: "P3-B-02", subjectArea: "ECONOMICS", titleNe: "२. आर्थिक वृद्धि र आर्थिक विकास", titleEn: "2. Economic Growth and Economic Development", subtopicsNe: ["GDP, GNP, प्रतिव्यक्ति आय, मानव विकास सूचकाङ्क, समावेशी र दिगो आर्थिक विकास"], subtopicsEn: ["GDP, GNP, per capita income, HDI, inclusive and sustainable economic development"], isOfficialSyllabus: true },
          { code: "P3-B-03", subjectArea: "ECONOMICS", titleNe: "३. रोजगारीको अवस्था (आन्तरिक र वैदेशिक)", titleEn: "3. Employment Status (Domestic & Foreign)", subtopicsNe: ["बेरोजगारी, अर्धबेरोजगारी, श्रम आप्रवासन, सीप विकास र विप्रेषणको उत्पादनशील उपयोग"], subtopicsEn: ["Unemployment, underemployment, foreign labour migration, skills & productive remittance use"], isOfficialSyllabus: true },
          { code: "P3-B-04", subjectArea: "ECONOMICS", titleNe: "४. कृषि, जलस्रोत र पर्यटन क्षेत्रको विकासको अवस्था", titleEn: "4. Development Status of Agriculture, Water Resources and Tourism", subtopicsNe: ["कृषि आधुनिकीकरण, जलविद्युत सम्भाव्यता र बागमती प्रदेशको पर्यटन प्रवर्द्धन"], subtopicsEn: ["Agricultural modernization, hydropower potential, and tourism growth in Nepal & Bagmati"], isOfficialSyllabus: true },
          { code: "P3-B-05", subjectArea: "ECONOMICS", titleNe: "५. वैदेशिक सहायता र लगानीको नीतिगत व्यवस्था र हालको अवस्था", titleEn: "5. Foreign Aid and Foreign Investment Policy & Current Status", subtopicsNe: ["अन्तर्राष्ट्रिय विकास सहायता परिचालन नीति, FDI (FITTA 2075), लगानीमैत्री वातावरण र चुनौती"], subtopicsEn: ["Development Cooperation Policy, FDI framework (FITTA 2075), investment climate & bottlenecks"], isOfficialSyllabus: true },
          { code: "P3-B-06", subjectArea: "ECONOMICS", titleNe: "६. आर्थिक कूटनीति सम्बन्धी अवधारणा", titleEn: "6. Concept of Economic Diplomacy", subtopicsNe: ["व्यापार, लगानी, पर्यटन, श्रम कूटनीति र प्रविधि हस्तान्तरणमा कूटनीतिक नियोगको भूमिका"], subtopicsEn: ["Trade, investment, tourism & labour diplomacy; role of diplomatic missions"], isOfficialSyllabus: true },
          { code: "P3-B-07", subjectArea: "ECONOMICS", titleNe: "७. आयात र निर्यात व्यापारको अवस्था, सम्भावना र चुनौतीहरू", titleEn: "7. Import-Export Trade Status, Potential and Challenges", subtopicsNe: ["बढ्दो व्यापार घाटा, निर्यात तुलनात्मक लाभका वस्तुहरू (NTIS), आयात प्रतिस्थापन रणनीति"], subtopicsEn: ["Trade deficit dynamics, comparative advantage exports (NTIS), import substitution"], isOfficialSyllabus: true },
          { code: "P3-B-08", subjectArea: "ECONOMICS", titleNe: "८. व्यापार सहजीकरणका लागि पारवहन र सीमा व्यवस्थापन", titleEn: "8. Transit and Border Management for Trade Facilitation", subtopicsNe: ["भूपरिवेष्ठित राष्ट्रको पारवहन अधिकार, सुख्खा बन्दरगाह, तातोपानी/रसुवागढी (बागमती नाका) र भन्सार सुधार"], subtopicsEn: ["Landlocked transit rights, ICDs, Tatopani & Rasuwagadhi borders in Bagmati, customs modernization"], isOfficialSyllabus: true },
          { code: "P3-B-09", subjectArea: "ECONOMICS", titleNe: "९. पूर्वाधार — सडक, हवाई सेवा, सुरुङ मार्ग, रेल, विद्युत्", titleEn: "9. Infrastructure — Roads, Aviation, Tunnels, Railways and Electricity", subtopicsNe: ["काठमाडौँ-तराई द्रुतमार्ग, नागढुङ्गा सुरुङमार्ग, पोष्टबहादुर बोगटी भीमफेदी-कुलेखानी सुरुङ, रेल र ऊर्जा पूर्वाधार"], subtopicsEn: ["Kathmandu-Terai Fast Track, Nagdhunga Tunnel, provincial tunnel/road projects, aviation, rail & power"], isOfficialSyllabus: true },
          { code: "P3-B-10", subjectArea: "ECONOMICS", titleNe: "१०. नेपालमा सहकारी क्षेत्रको विकास र वर्तमान अवस्था", titleEn: "10. Development and Current Status of Cooperatives in Nepal", subtopicsNe: ["तीन खम्बे अर्थनीतिमा सहकारी, सहकारी नियमन र बचत सुरक्षाका समसामयिक चुनौतीहरू (बागमती प्रदेश सहकारी ऐन सहित)"], subtopicsEn: ["Cooperatives in Nepal's three-pillar economy, regulation, savings crisis & reforms"], isOfficialSyllabus: true },
          { code: "P3-B-11", subjectArea: "ECONOMICS", titleNe: "११. वित्तीय क्षेत्र: मौद्रिक नीति, बैंक, लघुवित्त, बीमा र शेयर बजार", titleEn: "11. Financial Sector: Monetary Policy, Banking, Microfinance, Insurance & Capital Market", subtopicsNe: ["नेपाल राष्ट्र बैंकको मौद्रिक नीति, क/ख/ग/घ वर्गका वित्तीय संस्था, बीमा प्राधिकरण र NEPSE/SEBON"], subtopicsEn: ["NRB Monetary Policy, A/B/C/D BFIs, microfinance, insurance & NEPSE/SEBON capital market"], isOfficialSyllabus: true },
        ],
      },
      {
        code: "P3-SEC-C",
        titleNe: "खण्ड ग: वातावरण र विकासका विविध पक्ष (३० अङ्क)",
        titleEn: "Section C: Environment and Dimensions of Development (30 Marks)",
        marks: 30,
        questionCount: 3,
        marksPerQuestion: 10,
        units: [
          { code: "P3-C-01", subjectArea: "CONTEMPORARY_ISSUES", titleNe: "१. पर्यावरण र यसको संरक्षण", titleEn: "1. Environment and Its Conservation", subtopicsNe: ["पर्यावरणीय सन्तुलन, EIA/IEE प्रक्रिया र बागमती प्रदेश वातावरण संरक्षण ऐन २०७७"], subtopicsEn: ["Ecological balance, EIA/IEE, Bagmati Environment Protection Act 2077"], isOfficialSyllabus: true },
          { code: "P3-C-02", subjectArea: "CONTEMPORARY_ISSUES", titleNe: "२. जैविक विविधता तथा संरक्षण", titleEn: "2. Biodiversity and Conservation", subtopicsNe: ["चितवन, लाङटाङ, शिवपुरी-नागार्जुन, गौरीशङ्कर संरक्षण क्षेत्र र सामुदायिक वनको भूमिका"], subtopicsEn: ["Chitwan, Langtang, Shivapuri-Nagarjun, Gaurishankar conservation areas & community forestry"], isOfficialSyllabus: true },
          { code: "P3-C-03", subjectArea: "CONTEMPORARY_ISSUES", titleNe: "३. जलवायु परिवर्तन र कार्बन व्यापार", titleEn: "3. Climate Change and Carbon Trading", subtopicsNe: ["पेरिस सम्झौता, COP, Loss & Damage Fund, REDD+ र नेपालको कार्बन व्यापार सम्भावना"], subtopicsEn: ["Paris Agreement, COP, Loss & Damage Fund, REDD+ and carbon finance"], isOfficialSyllabus: true },
          { code: "P3-C-04", subjectArea: "CONTEMPORARY_ISSUES", titleNe: "४. प्राकृतिक प्रकोपको अवस्था र व्यवस्थापन", titleEn: "4. Status and Management of Natural Disasters", subtopicsNe: ["भूकम्प, बाढी, पहिरो, हिमताल विस्फोट (GLOF), डढेलो र पूर्वचेतावनी प्रणाली"], subtopicsEn: ["Earthquakes, floods, landslides, GLOFs, wildfires and early warning systems"], isOfficialSyllabus: true },
          { code: "P3-C-05", subjectArea: "CONTEMPORARY_ISSUES", titleNe: "५. पूर्वाधार विकास र वातावरण बीचको अन्तरसम्बन्ध", titleEn: "5. Interrelationship Between Infrastructure Development and Environment", subtopicsNe: ["हरित पूर्वाधार, वातावरणीय प्रभाव मूल्याङ्कन र दिगो निर्माण अभ्यास"], subtopicsEn: ["Green infrastructure, environmental impact assessments & sustainable engineering"], isOfficialSyllabus: true },
          { code: "P3-C-06", subjectArea: "CONTEMPORARY_ISSUES", titleNe: "६. ऊर्जा सङ्कट तथा ऊर्जा संरक्षण", titleEn: "6. Energy Crisis and Energy Conservation", subtopicsNe: ["ऊर्जा सुरक्षा, ऊर्जा दक्षता, विद्युतीय खपत वृद्धि र वैकल्पिक ऊर्जा"], subtopicsEn: ["Energy security, efficiency, clean energy transition & conservation"], isOfficialSyllabus: true },
          { code: "P3-C-07", subjectArea: "CONTEMPORARY_ISSUES", titleNe: "७. फोहोरमैला व्यवस्थापन र प्रदूषण नियन्त्रण", titleEn: "7. Solid Waste Management and Pollution Control", subtopicsNe: ["3R सिद्धान्त, काठमाडौँ उपत्यका र सहरी फोहोर व्यवस्थापन, वायु र जल प्रदूषण (बागमती नदी सफाई)"], subtopicsEn: ["3R principle, urban waste management in Kathmandu Valley, air/water pollution control"], isOfficialSyllabus: true },
          { code: "P3-C-08", subjectArea: "CONTEMPORARY_ISSUES", titleNe: "८. इन्धनको उपयोग र हरित ऊर्जाको विकास", titleEn: "8. Fuel Utilization and Green Energy Development", subtopicsNe: ["जीवाश्म इन्धन प्रतिस्थापन, जलविद्युत, सौर्य ऊर्जा, बायोग्यास र ग्रीन हाइड्रोजन सम्भावना"], subtopicsEn: ["Fossil fuel replacement, hydro, solar, biogas & green hydrogen potential"], isOfficialSyllabus: true },
          { code: "P3-C-09", subjectArea: "CONTEMPORARY_ISSUES", titleNe: "९. विद्युतीय सवारी साधनको उपयोग र सम्भाव्यता", titleEn: "9. Use and Potential of Electric Vehicles (EVs)", subtopicsNe: ["नेपाल र बागमती प्रदेशमा EV प्रवर्द्धन नीति, चार्जिङ पूर्वाधार र ब्याट्री व्यवस्थापन"], subtopicsEn: ["EV adoption policies in Nepal & Bagmati Province, charging stations & battery recycling"], isOfficialSyllabus: true },
          { code: "P3-C-10", subjectArea: "CONTEMPORARY_ISSUES", titleNe: "१०. सुरक्षित आवास तथा व्यवस्थित सहरीकरण", titleEn: "10. Safe Housing and Planned Urbanization", subtopicsNe: ["भूकम्प प्रतिरोधी भवन संहिता, भू-उपयोग नीति, स्मार्ट सिटी र बागमती उपत्यका सहरी चुनौती"], subtopicsEn: ["Seismic building codes, land-use zoning, smart cities & urban sprawl in Bagmati"], isOfficialSyllabus: true },
          { code: "P3-C-11", subjectArea: "CONTEMPORARY_ISSUES", titleNe: "११. सङ्कट तथा विपद् व्यवस्थापन", titleEn: "11. Crisis and Disaster Risk Management", subtopicsNe: ["विपद् जोखिम न्यूनीकरण चक्र (पूर्वतयारी, प्रतिकार्य, पुनर्लाभ), NDRRMA र बागमती प्रदेश विपद् व्यवस्थापन ऐन २०७५"], subtopicsEn: ["DRR cycle (preparedness, response, recovery), NDRRMA & Bagmati Disaster Management Act 2075"], isOfficialSyllabus: true },
          { code: "P3-C-12", subjectArea: "CONTEMPORARY_ISSUES", titleNe: "१२. विश्वव्यापीकरण र विकास", titleEn: "12. Globalization and Development", subtopicsNe: ["आर्थिक, प्राविधिक र सांस्कृतिक विश्वव्यापीकरणले नेपालजस्तो विकासोन्मुख मुलुकमा पारेको अवसर र चुनौती"], subtopicsEn: ["Economic, technological & cultural globalization impacts on developing countries like Nepal"], isOfficialSyllabus: true },
          { code: "P3-C-13", subjectArea: "CONTEMPORARY_ISSUES", titleNe: "१३. साझेदारी तथा समुदायमा आधारित विकास", titleEn: "13. Partnership and Community-Based Development", subtopicsNe: ["सार्वजनिक-निजी-सहकारी साझेदारी (PPCP), उपभोक्ता समिति र समुदायमा आधारित विकास मोडेल"], subtopicsEn: ["Public-Private-Cooperative Partnership (PPCP), user committees & community-led development"], isOfficialSyllabus: true },
          { code: "P3-C-14", subjectArea: "CONTEMPORARY_ISSUES", titleNe: "१४. सहस्राब्दी विकास लक्ष्य र दिगो विकासका लक्ष्यहरू (MDGs & SDGs)", titleEn: "14. MDGs Progress and Sustainable Development Goals (SDGs 2016–2030)", subtopicsNe: ["MDGs का उपलब्धि, SDGs का १७ लक्ष्य, स्थानीयकरण (SDGs Localization) र नेपालको प्रगति समीक्षा"], subtopicsEn: ["MDGs achievements, 17 SDGs, provincial/local SDG localization & Nepal VNR status"], isOfficialSyllabus: true },
          { code: "P3-C-15", subjectArea: "OFFICE_MGMT", titleNe: "१५. विकासमा सूचना-सञ्चार प्रविधिको भूमिका", titleEn: "15. Role of ICT in Development", subtopicsNe: ["डिजिटल नेपाल फ्रेमवर्क, डिजिटल डिभाइड न्यूनीकरण, कृषि/शिक्षा/स्वास्थ्य/सुशासनमा ICT"], subtopicsEn: ["Digital Nepal Framework, bridging digital divide, ICT in governance, agriculture & health"], isOfficialSyllabus: true },
          { code: "P3-C-16", subjectArea: "CONTEMPORARY_ISSUES", titleNe: "१६. शान्ति र द्वन्द्व संवेदनशील विकास", titleEn: "16. Peace and Conflict-Sensitive Development", subtopicsNe: ["Do No Harm सिद्धान्त, द्वन्द्वोत्तर पुनर्निर्माण, समावेशी विकास र दिगो शान्ति निर्माण"], subtopicsEn: ["Do No Harm principle, post-conflict reconstruction, inclusive development & peacebuilding"], isOfficialSyllabus: true },
        ],
      },
    ],
  },
  {
    paperNumber: 4,
    code: "PAPER-4-SERVICE",
    phase: "SECOND_PHASE_SUBJECTIVE",
    titleNe: "चौथो पत्र: सेवा सम्बन्धी (सामान्य प्रशासन र राजश्व समूह)",
    titleEn: "Paper IV: Service-Related (General Administration & Revenue Group)",
    fullMarks: 100,
    passMarks: 40,
    durationMinutes: 180,
    questionFormatNe: "१० विषयगत प्रश्न × १० अङ्क (खण्ड क: ४, खण्ड ख: ३, खण्ड ग: ३)",
    questionFormatEn: "10 Subjective Questions × 10 marks (Sec A: 4, Sec B: 3, Sec C: 3)",
    negativeMarkingPct: 0,
    sections: [
      {
        code: "P4-SEC-A",
        titleNe: "खण्ड क: सङ्गठन तथा कार्यालय व्यवस्थापन (४० अङ्क)",
        titleEn: "Section A: Organization and Office Management (40 Marks)",
        marks: 40,
        questionCount: 4,
        marksPerQuestion: 10,
        units: [
          {
            code: "P4-A-01",
            subjectArea: "OFFICE_MGMT",
            titleNe: "१. सङ्गठन: अवधारणा, प्रकृति, प्रकार र सङ्गठनात्मक विकास",
            titleEn: "1. Organization: Concept, Nature, Types and Organizational Development",
            subtopicsNe: [
              "औपचारिक र अनौपचारिक सङ्गठन, सङ्गठनात्मक संरचनाका प्रकार (रेखा, स्टाफ, म्याट्रिक्स, कार्यगत)",
              "सङ्गठनात्मक विकास (OD), सङ्गठनात्मक व्यवहार र प्रशासनिक सुधार",
            ],
            subtopicsEn: [
              "Formal & informal organizations, structures (Line, Staff, Functional, Matrix)",
              "Organizational Development (OD), organizational behavior & administrative reform",
            ],
            isOfficialSyllabus: true,
          },
          {
            code: "P4-A-02",
            subjectArea: "PUBLIC_ADMIN",
            titleNe: "२. व्यवस्थापनको परिभाषा र कार्यक्षेत्र",
            titleEn: "2. Definition and Scope of Management",
            subtopicsNe: [
              "सार्वजनिक व्यवस्थापन, NPM, NPG, व्यवस्थापनका कार्यहरू (नियोजन, सङ्गठन, निर्देशन, समन्वय, नियन्त्रण)",
              "कार्यालय व्यवस्थापन, अभिलेख व्यवस्थापन, फाइलिङ, पत्राचार, बैठक व्यवस्थापन, माइन्युट र प्रतिवेदन लेखन",
            ],
            subtopicsEn: [
              "Public management, NPM, NPG, core functions of management",
              "Office management, record management, filing, correspondence, meeting minutes & report writing",
            ],
            isOfficialSyllabus: true,
          },
          {
            code: "P4-A-03",
            subjectArea: "PUBLIC_ADMIN",
            titleNe: "३. व्यवस्थापनका विविध पक्षहरू र निहित स्वार्थ व्यवस्थापन",
            titleEn: "3. Core Dimensions of Management & Conflict of Interest",
            subtopicsNe: [
              "निर्देशन, नियन्त्रण, पदसोपान, निर्णय प्रक्रिया, नेतृत्व, समन्वय, अधिकार प्रत्यायोजन र निक्षेपण",
              "सुपरिवेक्षण, अनुगमन तथा मूल्याङ्कन, उत्प्रेरणा र मनोबल, तालिम, समूह गतिशीलता र समूहमा काम गर्ने सीप",
              "सहभागितामूलक व्यवस्थापन, परिवर्तन व्यवस्थापन, सूचना व्यवस्थापन, वार्ता सीप, निर्णय विधि र निहित स्वार्थ (Conflict of Interest) को व्यवस्थापन",
            ],
            subtopicsEn: [
              "Direction, control, hierarchy, decision-making, leadership, coordination, delegation & devolution",
              "Supervision, M&E, motivation & morale, training, group dynamics & teamwork",
              "Participatory & change management, MIS, negotiation skills & Conflict of Interest management",
            ],
            isOfficialSyllabus: true,
          },
          {
            code: "P4-A-04",
            subjectArea: "CIVIL_SERVICE",
            titleNe: "४. कर्मचारी प्रशासनका विविध पक्षहरू",
            titleEn: "4. Dimensions of Personnel Administration",
            subtopicsNe: [
              "सेवाको वर्गीकरण, छनोट विधि र प्रक्रिया, नियुक्ति र पदस्थापना, सरुवा, पदोन्नति",
              "तलब तथा तलब वृद्धि, कार्य विवरण (Job Description), कार्यसम्पादन मूल्याङ्कन, कार्यसम्पादन करार",
              "आचरण र अनुशासन, विभागीय कारवाही, विदा र अवकाश सम्बन्धी व्यवस्थाहरू",
            ],
            subtopicsEn: [
              "Service classification, recruitment & selection, appointment, placement, transfer, promotion",
              "Pay & increments, job description, performance appraisal, performance contracts",
              "Conduct & discipline, departmental punishment, leave and retirement provisions",
            ],
            isOfficialSyllabus: true,
          },
          {
            code: "P4-A-05",
            subjectArea: "CIVIL_SERVICE",
            titleNe: "५. सङ्घ र प्रदेशको निजामती सेवा एवम् स्थानीय तहको कर्मचारी व्यवस्थापन",
            titleEn: "5. Federal & Provincial Civil Service and Local Level Personnel Management",
            subtopicsNe: [
              "सङ्घीय निजामती सेवा, बागमती प्रदेश निजामती सेवा ऐन र स्थानीय सेवा (गठन तथा सञ्चालन) ऐनको संरचना",
              "कर्मचारी समायोजन, अन्तरतह समन्वय, प्रदेश लोक सेवा आयोगको भूमिका र ट्रेड युनियन सम्बन्धी व्यवस्था",
            ],
            subtopicsEn: [
              "Federal Civil Service, Bagmati Province Civil Service Act & Local Service management",
              "Personnel adjustment, inter-tier mobility, role of Bagmati PPSC & trade union provisions",
            ],
            isOfficialSyllabus: true,
          },
        ],
      },
      {
        code: "P4-SEC-B",
        titleNe: "खण्ड ख: सार्वजनिक सेवा प्रवाह (३० अङ्क)",
        titleEn: "Section B: Public Service Delivery (30 Marks)",
        marks: 30,
        questionCount: 3,
        marksPerQuestion: 10,
        units: [
          {
            code: "P4-B-01",
            subjectArea: "GOVERNANCE",
            titleNe: "१. गाउँ तथा नगरपालिकाले प्रवाह गर्ने सेवाहरू",
            titleEn: "1. Services Delivered by Rural Municipalities and Municipalities",
            subtopicsNe: [
              "सहकारी, एफ.एम., स्थानीय कर/शुल्क, तथ्याङ्क र अभिलेख, आधारभूत/माध्यमिक शिक्षा, आधारभूत स्वास्थ्य र सरसफाइ, बजार व्यवस्थापन, वातावरण र जैविक विविधता",
              "स्थानीय/ग्रामीण/कृषि सडक र सिँचाइ, मध्यस्थता र मेलमिलाप, जग्गाधनी दर्ता प्रमाणपुर्जा वितरण, कृषि/पशुपालन र प्रसार, जेष्ठ/अपाङ्गता/अशक्त व्यवस्थापन, बेरोजगार तथ्याङ्क",
              "खानेपानी, साना जलविद्युत् र वैकल्पिक ऊर्जा, विपद् व्यवस्थापन, जलाधार/वन्यजन्तु/खानी संरक्षण, भाषा/संस्कृति/ललितकला, खेलकुद, सामाजिक सुरक्षा/गरिबी निवारण, व्यक्तिगत घटना दर्ता, न्यूनतम दररेट, भवन इजाजत, न्याय निरूपण",
            ],
            subtopicsEn: [
              "Cooperatives, local FM, local taxes, statistics, basic/secondary education, basic health, local markets, environment",
              "Local roads & irrigation, mediation, land ownership certificates, agriculture/livestock, senior/disabled care, unemployment registry",
              "Drinking water, micro-hydro, disaster management, watershed/wildlife/minerals, culture, vital registration, building permits, judicial committee",
            ],
            isOfficialSyllabus: true,
          },
          {
            code: "P4-B-02",
            subjectArea: "GOVERNANCE",
            titleNe: "२. वडा कार्यालयले प्रवाह गर्ने सेवाहरू",
            titleEn: "2. Services Delivered by Ward Offices",
            subtopicsNe: [
              "सिफारिस तथा प्रमाणित सम्बन्धी कार्यहरू (स्थानीय सरकार सञ्चालन ऐन दफा १२)",
              "नियमन, विकास सम्बन्धी कार्य, तथ्याङ्क अद्यावधिक तथा संरक्षण, योजना तर्जुमा, कार्यान्वयन र अनुगमन",
            ],
            subtopicsEn: [
              "Recommendations and certifications (LGOA Section 12)",
              "Regulation, local development works, data updating & archiving, ward planning, implementation & monitoring",
            ],
            isOfficialSyllabus: true,
          },
          {
            code: "P4-B-03",
            subjectArea: "NEPAL_BAGMATI_GK",
            titleNe: "३. बागमती प्रदेश अन्तर्गत विद्यमान सरकारी निकायहरू र तिनको भूमिका",
            titleEn: "3. Government Institutions of Bagmati Province and Their Roles",
            subtopicsNe: [
              "प्रदेश सभा, प्रदेश लोक सेवा आयोग (हेटौँडा), प्रदेश नीति तथा योजना आयोग, मुख्य न्यायाधिवक्ताको कार्यालय",
              "बागमती प्रदेश मन्त्रालयहरू, प्रदेश सरकार मातहतका बोर्ड, परिषद् र समितिहरू, विभाग तथा कार्यालयहरू एवम् प्रदेश प्रहरी",
            ],
            subtopicsEn: [
              "Bagmati Provincial Assembly, Provincial PSC (Hetauda), Provincial Policy & Planning Commission, Office of Chief Attorney",
              "Provincial Ministries, Boards, Councils, Committees, Directorates/Offices and Provincial Police",
            ],
            isOfficialSyllabus: true,
          },
          {
            code: "P4-B-04",
            subjectArea: "LAW",
            titleNe: "४. सार्वजनिक सेवा प्रवाह सम्बन्धी प्रचलित ११ बागमती प्रदेश तथा सङ्घीय कानुनहरू",
            titleEn: "4. Eleven Official Service-Delivery Laws (Bagmati Province & Federal)",
            subtopicsNe: [
              "उपभोक्ता संरक्षण ऐन, २०७५ | सूचनाको हकसम्बन्धी ऐन, २०७६ (बागमती प्रदेश) | सार्वजनिक, निजी, सहकारी साझेदारी ऐन, २०७६ (बागमती प्रदेश)",
              "वातावरण संरक्षण ऐन, २०७७ (बागमती प्रदेश) | प्रदेश विपद् व्यवस्थापन ऐन, २०७५ (बागमती प्रदेश) | प्रदेश संस्था दर्ता ऐन, २०७५",
              "गाउँ, नगर, जिल्ला सभा सञ्चालन (कार्यविधि) ऐन, २०७५ | प्रदेश सवारी तथा यातायात व्यवस्था ऐन, २०७५ | प्रदेश सभा सचिवालय ऐन, २०७५",
              "सङ्घ, प्रदेश र स्थानीय तह (समन्वय तथा अन्तरसम्बन्ध) ऐन, २०७७ | प्रदेश लोक सेवा आयोग ऐन, २०७७ (बागमती प्रदेश)",
            ],
            subtopicsEn: [
              "Consumer Protection Act 2075 | Bagmati RTI Act 2076 | Bagmati PPCP Act 2076",
              "Bagmati Environment Protection Act 2077 | Bagmati Disaster Management Act 2075 | Provincial Association Registration Act 2075",
              "Local Assembly Operation Procedure Act 2075 | Provincial Transport Management Act 2075 | Provincial Assembly Secretariat Act 2075",
              "Federation, Province & Local Level (Coordination & Inter-Relation) Act 2077 | Bagmati PPSC Act 2077",
            ],
            isOfficialSyllabus: true,
          },
          {
            code: "P4-B-06",
            subjectArea: "OFFICE_MGMT",
            titleNe: "६. सार्वजनिक सेवा प्रवाहमा सूचना-सञ्चार प्रविधिको प्रयोग, अवसर तथा चुनौती",
            titleEn: "6. ICT, Internet & Social Media in Public Service Delivery (Official No. 6)",
            subtopicsNe: [
              "सार्वजनिक सेवा प्रवाहमा कम्प्युटर, इन्टरनेट, सामाजिक सञ्जाल र सूचना-सञ्चार प्रविधिको प्रयोग (नागरिक एप, हेलो सरकार, ई-सेवा)",
              "डिजिटल प्रशासनका अवसर, साइबर सुरक्षा र कार्यान्वयनका चुनौतीहरू",
            ],
            subtopicsEn: [
              "Computers, internet, social media & ICT in public services (Nagarik App, Hello Sarkar, digital portals)",
              "Opportunities, cybersecurity, digital literacy & implementation challenges",
            ],
            isOfficialSyllabus: true,
          },
        ],
      },
      {
        code: "P4-SEC-C",
        titleNe: "खण्ड ग: आर्थिक प्रशासन (३० अङ्क)",
        titleEn: "Section C: Financial Administration (30 Marks)",
        marks: 30,
        questionCount: 3,
        marksPerQuestion: 10,
        units: [
          { code: "P4-C-01", subjectArea: "ECONOMICS", titleNe: "१. बजेट प्रणाली: वार्षिक, बहुवर्षीय बजेट र बजेट तर्जुमा", titleEn: "1. Budget System: Annual, Multi-Year Budget & Formulation", subtopicsNe: ["बजेटको अवधारणा, वार्षिक र बहुवर्षीय बजेट, वार्षिक नीति तथा कार्यक्रम, बजेट वक्तव्य एवम् बजेट तर्जुमा (LMBIS/PLMBIS/SUTRA)"], subtopicsEn: ["Budget concepts, annual & multi-year budgeting, policies & programs, budget speech & formulation"], isOfficialSyllabus: true },
          { code: "P4-C-02", subjectArea: "ECONOMICS", titleNe: "२. बजेट चक्र: निर्माण, कार्यान्वयन र मूल्याङ्कन", titleEn: "2. Budget Cycle: Formulation, Execution and Evaluation", subtopicsNe: ["बजेट निर्माण, संसदीय स्वीकृति, निकासा र कार्यान्वयन, अनुगमन तथा लेखापरीक्षण मूल्याङ्कन"], subtopicsEn: ["Formulation, legislative approval, disbursement & execution, monitoring and evaluation"], isOfficialSyllabus: true },
          { code: "P4-C-03", subjectArea: "ECONOMICS", titleNe: "३. राजश्वको अवधारणा र सिद्धान्त", titleEn: "3. Concept and Principles of Public Revenue", subtopicsNe: ["कर र गैरकर राजश्व, एडम स्मिथका कर सिद्धान्त (समानता, निश्चितता, सुविधा, मितव्ययिता), प्रगतिशील र समानुपातिक कर"], subtopicsEn: ["Tax & non-tax revenue, canons of taxation, progressive vs regressive principles"], isOfficialSyllabus: true },
          { code: "P4-C-04", subjectArea: "ECONOMICS", titleNe: "४. अन्तरसरकारी वित्तीय हस्तान्तरण र राजश्वको बाँडफाँड", titleEn: "4. Intergovernmental Fiscal Transfers and Revenue Sharing", subtopicsNe: ["वित्तीय समानीकरण, ससर्त, समपूरक र विशेष अनुदान; VAT र आन्तरिक अन्तःशुल्कको ७०:१५:१५ बाँडफाँड तथा रोयल्टी बाँडफाँड"], subtopicsEn: ["Equalization, conditional, matching & special grants; 70:15:15 VAT/excise sharing & natural resource royalties"], isOfficialSyllabus: true },
          { code: "P4-C-05", subjectArea: "GOVERNANCE", titleNe: "५. राष्ट्रिय प्राकृतिक स्रोत तथा वित्त आयोगको गठन र भूमिका", titleEn: "5. National Natural Resources and Fiscal Commission (NNRFC)", subtopicsNe: ["संविधानको धारा २५०–२५१ अनुसार गठन, काम कर्तव्य, अनुदान सूत्र र आन्तरिक ऋण सीमा सिफारिस"], subtopicsEn: ["Formation & mandate under Articles 250–251, fiscal transfer formulas & borrowing limits"], isOfficialSyllabus: true },
          { code: "P4-C-06", subjectArea: "ECONOMICS", titleNe: "६. नेपालमा कर प्रणाली (VAT, आयकर, अन्तःशुल्क, भन्सार)", titleEn: "6. Taxation System in Nepal (VAT, Income Tax, Excise, Customs)", subtopicsNe: ["मूल्य अभिवृद्धि कर (१३%), आयकर, अन्तःशुल्क, भन्सार महसुल, प्रादेशिक र स्थानीय करको वर्तमान स्वरूप र कार्यान्वयन"], subtopicsEn: ["VAT (13%), Income Tax, Excise Duty, Customs Duty, provincial & local taxes implementation"], isOfficialSyllabus: true },
          { code: "P4-C-07", subjectArea: "ECONOMICS", titleNe: "७. राजश्वका अन्य स्रोतहरू (सङ्घ, प्रदेश र स्थानीय तह)", titleEn: "7. Other Sources of Revenue (Federal, Provincial & Local)", subtopicsNe: ["गैरकर राजश्व, सेवा शुल्क, दस्तुर, दण्ड जरिवाना, घरजग्गा रजिस्ट्रेसन, सवारी साधन कर, मनोरञ्जन तथा विज्ञापन कर"], subtopicsEn: ["Non-tax revenue, fees, fines, land registration, vehicle tax, entertainment & advertisement taxes"], isOfficialSyllabus: true },
          { code: "P4-C-08", subjectArea: "OFFICE_MGMT", titleNe: "८. राजश्व व्यवस्थापन सूचना प्रणाली (RMIS)", titleEn: "8. Revenue Management Information System (RMIS)", subtopicsNe: ["RMIS को परिचय, उद्देश्य, कार्यप्रणाली, पारदर्शिता र सरकारी राजश्व अभिलेखमा उपयोगिता"], subtopicsEn: ["Introduction, objectives, workflow, transparency and government revenue reporting via RMIS"], isOfficialSyllabus: true },
          { code: "P4-C-09", subjectArea: "ECONOMICS", titleNe: "९. आर्थिक नीति, वित्तीय नीति र मौद्रिक नीति", titleEn: "9. Economic Policy, Fiscal Policy and Monetary Policy", subtopicsNe: ["बृहत् आर्थिक स्थायित्वमा वित्तीय नीति (अर्थ मन्त्रालय) र मौद्रिक नीति (नेपाल राष्ट्र बैंक) को समन्वय"], subtopicsEn: ["Macroeconomic stabilization via coordination of Fiscal Policy (MoF) and Monetary Policy (NRB)"], isOfficialSyllabus: true },
          { code: "P4-C-10", subjectArea: "OFFICE_MGMT", titleNe: "१०. कार्यालयको सम्पत्तिको सुरक्षा र उपयोग (जिन्सी व्यवस्थापन)", titleEn: "10. Office Asset Security & Inventory (Jinsi) Management", subtopicsNe: ["माग फाराम, खरिद आदेश, खरिद प्रक्रिया, दाखिला र निकासा, मर्मत सम्भार र बीमा, जिन्सी निरीक्षण र प्रतिवेदन, लिलामी, खर्च भएर जाने र नजाने सामग्रीको अभिलेख (PAMS)"], subtopicsEn: ["Requisition, purchase order, procurement, receipt & issue, maintenance/insurance, store inspection, auction, consumable vs non-consumable inventory"], isOfficialSyllabus: true },
          { code: "P4-C-11", subjectArea: "ECONOMICS", titleNe: "११. लेखा र लेखा परीक्षण, बेरुजु फछ्यौट र दैनिक भ्रमण भत्ता", titleEn: "11. Government Accounting, Auditing, Arrears (Beruju) Settlement & TADA", subtopicsNe: ["सरकारी लेखा प्रणाली (CGAS/TSA), आन्तरिक र अन्तिम लेखापरीक्षण (OAG), बेरुजुको अभिलेख र फछ्यौट, दैनिक भ्रमण भत्ता कानुनी व्यवस्था र राजश्वको लेखा"], subtopicsEn: ["Government accounting (CGAS/TSA), internal & final audit (OAG), Beruju recording/clearance, Daily Travel Allowance rules & revenue accounting"], isOfficialSyllabus: true },
        ],
      },
    ],
  },
  {
    paperNumber: 5,
    code: "FINAL-PHASE",
    phase: "FINAL_PHASE",
    titleNe: "अन्तिम चरण: सूचना प्रविधि सीप परीक्षण, सामूहिक परीक्षण र व्यक्तिगत अन्तर्वार्ता",
    titleEn: "Final Phase: IT Skill Test, Group Test & Individual Interview",
    fullMarks: 50,
    passMarks: 0,
    durationMinutes: 50,
    questionFormatNe: "IT सीप (१० अङ्क, २० मिनेट) + सामूहिक परीक्षण (१० अङ्क, ३० मिनेट) + अन्तर्वार्ता (३० अङ्क)",
    questionFormatEn: "IT Skill Test (10m, 20m) + Leaderless Group Discussion (10m, 30m) + Interview (30m)",
    negativeMarkingPct: 0,
    sections: [
      {
        code: "FINAL-SEC-A",
        titleNe: "क. प्रयोगात्मक सूचना प्रविधि सीप परीक्षण (१० अङ्क)",
        titleEn: "A. Practical IT Skill Test (10 Marks, 20 Minutes)",
        marks: 10,
        questionCount: 6,
        marksPerQuestion: 1.67,
        units: [
          {
            code: "FINAL-IT-01",
            subjectArea: "IT_SKILL_INTERVIEW",
            titleNe: "१. देवनागरी (Traditional Unicode) र अङ्ग्रेजी टाइपिङ परीक्षण (५ अङ्क)",
            titleEn: "1. Nepali (Traditional Unicode) & English Typing Test (5 Marks)",
            subtopicsNe: [
              "नेपाली टाइपिङ (२.५ अङ्क, ५ मिनेट, १५० शब्द): २५+ शुद्ध शब्द/मिनेट = २.५० अङ्क; ५ भन्दा कम = ० अङ्क",
              "अङ्ग्रेजी टाइपिङ (२.५ अङ्क, ५ मिनेट, २०० शब्द): ३०+ शुद्ध शब्द/मिनेट = २.५० अङ्क; ६ भन्दा कम = ० अङ्क",
              "सूत्र: शुद्ध शब्द/मिनेट = (Total words typed - Wrong words) / 5",
            ],
            subtopicsEn: [
              "Nepali Typing (2.5m, 5 min, 150 words, Traditional Unicode): 25+ net WPM = 2.50 marks; <5 WPM = 0",
              "English Typing (2.5m, 5 min, 200 words): 30+ net WPM = 2.50 marks; <6 WPM = 0",
              "Formula: Net WPM = (Total words typed - Wrong words) / 5",
            ],
            isOfficialSyllabus: true,
          },
          {
            code: "FINAL-IT-02",
            subjectArea: "IT_SKILL_INTERVIEW",
            titleNe: "२. Word Processing, Spreadsheet, Presentation & Windows/Internet (५ अङ्क)",
            titleEn: "2. Word Processing (2m), Spreadsheet (1m), Presentation (1m), Windows/Internet (1m)",
            subtopicsNe: [
              "Word Processing (२ अङ्क): देवनागरी/अङ्ग्रेजी डकुमेन्ट, Table, Picture, Shape, Header/Footer, Mail Merge, Page Setup",
              "Electronic Spreadsheet (१ अङ्क): Formula (IF, SUM, MAX, MIN, AVERAGE), Relative/Absolute Cell Ref, Sort/Filter",
              "Presentation System (१ अङ्क): Slide design, animation, charts & org chart | Windows, Email & Internet (१ अङ्क)",
            ],
            subtopicsEn: [
              "Word Processing (2m): Copy/paste, tables, pictures, shapes, columns, headers/footers, mail merge, page setup",
              "Electronic Spreadsheet (1m): Formulas (IF, SUM, MAX, MIN, AVERAGE), cell refs, sorting & filtering",
              "Presentation System (1m) & Windows Basic, Antivirus, Email, Internet & Network Troubleshooting (1m)",
            ],
            isOfficialSyllabus: true,
          },
        ],
      },
      {
        code: "FINAL-SEC-B",
        titleNe: "ख. सामूहिक परीक्षण र व्यक्तिगत अन्तर्वार्ता (४० अङ्क)",
        titleEn: "B. Group Test (10 Marks) and Individual Interview (30 Marks)",
        marks: 40,
        questionCount: 2,
        marksPerQuestion: 20,
        units: [
          {
            code: "FINAL-GT-01",
            subjectArea: "IT_SKILL_INTERVIEW",
            titleNe: "१. सामूहिक परीक्षण — Leaderless Group Discussion (१० अङ्क, ३० मिनेट)",
            titleEn: "1. Group Test — Leaderless Group Discussion & Individual Presentation (10 Marks)",
            subtopicsNe: [
              "नेताविहीन सामूहिक छलफल र पालैपालो व्यक्तिगत प्रस्तुति (मूल्याङ्कन समिति: आयोग अध्यक्ष/सदस्य, मनोविज्ञ र विज्ञ)",
              "नमुना शीर्षकहरू: दिगो विकास, सडक दुर्घटना, रोजगारी, बागमती प्रदेशमा सेवा प्रवाह सुधार",
            ],
            subtopicsEn: [
              "Leaderless Group Discussion + Individual Presentation (Evaluated by SPSC Chair/Member, Psychologist, Expert)",
              "Official sample topics: Sustainable Development, Road Accidents, Employment",
            ],
            isOfficialSyllabus: true,
          },
          {
            code: "FINAL-INT-01",
            subjectArea: "IT_SKILL_INTERVIEW",
            titleNe: "२. व्यक्तिगत अन्तर्वार्ता (३० अङ्क)",
            titleEn: "2. Individual Oral Interview (30 Marks)",
            subtopicsNe: [
              "प्रशासनिक नेतृत्व, नैतिक निर्णय क्षमता, बागमती प्रदेशको समसामयिक ज्ञान, संविधान र सेवा सम्बन्धी व्यावहारिक प्रश्न",
              "व्यक्तित्व, सञ्चार सीप, दबाबमा निर्णय क्षमता र सकारात्मक दृष्टिकोण",
            ],
            subtopicsEn: [
              "Administrative leadership, ethical judgment, Bagmati Province affairs, practical constitutional & legal scenarios",
              "Personality, communication clarity, composure under pressure, public service motivation",
            ],
            isOfficialSyllabus: true,
          },
        ],
      },
    ],
  },
];

export const SUBJECT_AREA_LABELS: Record<
  string,
  { ne: string; en: string; color: string; icon: string }
> = {
  ADMIN_APTITUDE: { ne: "प्रशासनिक अभिरुचि (IQ/Aptitude)", en: "Administrative Aptitude", color: "#6366f1", icon: "Brain" },
  GOVERNANCE: { ne: "शासन प्रणाली र संविधान", en: "Governance & Constitution", color: "#0ea5e9", icon: "Landmark" },
  PUBLIC_ADMIN: { ne: "सार्वजनिक प्रशासन र नीति", en: "Public Administration & Policy", color: "#8b5cf6", icon: "Building2" },
  CIVIL_SERVICE: { ne: "निजामती सेवा र जनशक्ति", en: "Civil Service & HRM", color: "#14b8a6", icon: "Users" },
  OFFICE_MGMT: { ne: "सङ्गठन, कार्यालय र ई-गभर्नेन्स", en: "Office Mgmt & E-Governance", color: "#f59e0b", icon: "Briefcase" },
  NEPAL_BAGMATI_GK: { ne: "नेपाल र बागमती सामान्य ज्ञान", en: "Nepal & Bagmati GK", color: "#10b981", icon: "Globe" },
  LAW: { ne: "कानुन तथा ऐन-नियमावली", en: "Law & Legal Framework", color: "#ef4444", icon: "Scale" },
  ECONOMICS: { ne: "अर्थशास्त्र, बजेट र आर्थिक प्रशासन", en: "Economics & Financial Admin", color: "#f97316", icon: "TrendingUp" },
  LANGUAGE_COMPETENCY: { ne: "नेपाली र अङ्ग्रेजी भाषा परीक्षण", en: "Nepali & English Language", color: "#ec4899", icon: "BookText" },
  CONTEMPORARY_ISSUES: { ne: "समसामयिक सामाजिक र विकास मामिला", en: "Contemporary Issues", color: "#06b6d4", icon: "Newspaper" },
  IT_SKILL_INTERVIEW: { ne: "सीप परीक्षण, सामूहिक छलफल र अन्तर्वार्ता", en: "IT Skill, Group Test & Interview", color: "#64748b", icon: "MonitorCheck" },
};
