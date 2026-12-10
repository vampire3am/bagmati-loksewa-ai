export interface LegalActSeed {
  slug: string;
  titleNe: string;
  titleEn: string;
  yearBS: string;
  jurisdiction: "FEDERAL" | "BAGMATI_PROVINCE";
  isOfficialSyllabus: boolean;
  mappedUnitCode: string;
  purposeNe: string;
  purposeEn: string;
  scopeNe: string;
  scopeEn: string;
  keyProvisions: { section: string; summaryNe: string; summaryEn: string }[];
  definitions: { termNe: string; termEn: string; meaningNe: string }[];
  authorities: string[];
  amendments: string[];
  practicalExamples: string[];
  examQuestions: { type: "MCQ" | "SHORT" | "LONG"; questionNe: string; questionEn: string }[];
  sourceUrl: string;
}

export const LEGAL_ACTS_DATA: LegalActSeed[] = [
  {
    slug: "constitution-of-nepal-2072",
    titleNe: "नेपालको संविधान, २०७२",
    titleEn: "Constitution of Nepal, 2072 BS (2015 AD)",
    yearBS: "२०७२ (जारी: २०७२ असोज ३)",
    jurisdiction: "FEDERAL",
    isOfficialSyllabus: true,
    mappedUnitCode: "P2-A-02",
    purposeNe: "नेपालको सार्वभौमसत्ता नेपाली जनतामा निहित गरी सङ्घीय लोकतान्त्रिक गणतन्त्रात्मक शासन व्यवस्था, समावेशी लोकतन्त्र, मौलिक हक र तीन तहको राज्य संरचना स्थापना गर्ने मूल कानुन।",
    purposeEn: "Supreme fundamental law establishing Federal Democratic Republic, sovereignty of Nepali people, fundamental rights, social justice, and three-tier federalism.",
    scopeNe: "नेपालभर लागू हुने मूल कानुन (३५ भाग, ३०८ धारा र ९ अनुसूची)। यससँग बाझिने कुनै पनि कानुन बाझिएको हदसम्म अमान्य हुन्छ (धारा १)।",
    scopeEn: "Applies throughout Nepal (35 Parts, 308 Articles, 9 Schedules). Any law inconsistent with it is void to the extent of inconsistency (Article 1).",
    keyProvisions: [
      { section: "धारा १ र ४", summaryNe: "संविधान मूल कानुन र नेपाल राज्यको परिभाषा", summaryEn: "Constitution as fundamental law & definition of State of Nepal" },
      { section: "भाग ३ (धारा १६–४८)", summaryNe: "३१ वटा मौलिक हक र नागरिकका कर्तव्य (धारा ४८)", summaryEn: "31 Fundamental Rights & 4 Duties of Citizens (Art. 48)" },
      { section: "भाग ५ (धारा ५६–६०)", summaryNe: "राज्यको संरचना (सङ्घ, प्रदेश, स्थानीय तह) र राजस्व स्रोतको बाँडफाँड", summaryEn: "Structure of the State and distribution of state powers & revenue" },
      { section: "भाग १३–१५ (धारा १६२–१९७)", summaryNe: "प्रदेश कार्यपालिका, प्रदेश व्यवस्थापिका र प्रदेश आर्थिक कार्यप्रणाली", summaryEn: "Provincial Executive, Provincial Legislature & Provincial Financial Procedures" },
      { section: "धारा २३२", summaryNe: "सङ्घ, प्रदेश र स्थानीय तहबीच सहकारिता, सहअस्तित्व र समन्वयको सिद्धान्त", summaryEn: "Intergovernmental relations based on cooperation, coexistence, and coordination" },
      { section: "धारा २४४", summaryNe: "प्रत्येक प्रदेशमा प्रदेश लोक सेवा आयोगको गठन", summaryEn: "Establishment of Provincial Public Service Commission in each province" },
      { section: "अनुसूची ५–९", summaryNe: "सङ्घ, प्रदेश र स्थानीय तहका एकल तथा साझा अधिकारका सूचीहरू", summaryEn: "Exclusive and concurrent lists of powers across three tiers" },
    ],
    definitions: [
      { termNe: "मूल कानुन", termEn: "Fundamental Law", meaningNe: "राज्यका सबै कानुन, नीति र निकाय संविधानको अधीनमा रहने सर्वोच्च कानुन।" },
      { termNe: "अवशिष्ट अधिकार (धारा ५८)", termEn: "Residual Powers", meaningNe: "कुनै सूचीमा उल्लेख नभएका विषयमा सङ्घमा निहित रहने अधिकार।" },
    ],
    authorities: ["सङ्घीय संसद र मन्त्रिपरिषद्", "बागमती प्रदेश सभा र प्रदेश सरकार", "स्थानीय कार्यपालिका र सभा", "सर्वोच्च अदालत र उच्च अदालत पाटन", "१३ संवैधानिक आयोगहरू"],
    amendments: ["पहिलो संशोधन (२०७२ माघ ९): धारा ४२, ८४ र २८६ संशोधन", "दोस्रो संशोधन (२०७७ असार ४): अनुसूची ३ निशान छापमा लिम्पियाधुरा, लिपुलेक र कालापानी समेटिएको अद्यावधिक नक्सा समावेश"],
    practicalExamples: [
      "बागमती प्रदेश सरकारले अनुसूची ६ अन्तर्गत प्रदेश निजामती सेवा ऐन, प्रदेश लोक सेवा आयोग ऐन र प्रदेश सवारी तथा यातायात व्यवस्था ऐन निर्माण गरी कार्यान्वयन गरिरहेको छ।",
      "धारा २३२ र अनुसूची ९ को साझा अधिकार अन्तर्गत बागमतीका ११९ स्थानीय तह र प्रदेश सरकारबीच कर बाँडफाँड र समन्वय हुन्छ।",
    ],
    examQuestions: [
      { type: "LONG", questionNe: "नेपालको संविधानले व्यवस्था गरेको तीन तहका सरकार बीचको अन्तरसम्बन्ध र अधिकार बाँडफाँडको समीक्षा गर्नुहोस्।", questionEn: "Review intergovernmental relations and division of powers among the three tiers under the Constitution of Nepal." },
      { type: "SHORT", questionNe: "संविधानको धारा २४४ अन्तर्गत प्रदेश लोक सेवा आयोगको भूमिका उल्लेख गर्नुहोस्।", questionEn: "Describe the role of the Provincial Public Service Commission under Article 244." },
    ],
    sourceUrl: "https://lawcommission.gov.np/",
  },
  {
    slug: "local-government-operation-act-2074",
    titleNe: "स्थानीय सरकार सञ्चालन ऐन, २०७४",
    titleEn: "Local Government Operation Act, 2074 BS",
    yearBS: "२०७४ (प्रमाणीकरण: २०७४/०६/२९)",
    jurisdiction: "FEDERAL",
    isOfficialSyllabus: true,
    mappedUnitCode: "P2-A-07",
    purposeNe: "संविधानको अनुसूची ८ र ९ बमोजिम स्थानीय तह (गाउँपालिका र नगरपालिका) को अधिकार कार्यान्वयन, सेवा प्रवाह, योजना तर्जुमा, न्यायिक समिति र प्रशासनिक सञ्चालन व्यवस्थित गर्ने।",
    purposeEn: "Operationalize constitutional powers of Rural Municipalities and Municipalities (Schedules 8 & 9), service delivery, planning, judicial committees, and local administration.",
    scopeNe: "नेपालका सबै ७५३ स्थानीय तह (बागमती प्रदेशका ३ महानगरपालिका, १ उपमहानगरपालिका, ४१ नगरपालिका र ७४ गाउँपालिका गरी ११९ स्थानीय तह सहित) मा लागू।",
    scopeEn: "Applies to all 753 local levels in Nepal, including all 119 local levels of Bagmati Province.",
    keyProvisions: [
      { section: "दफा ११", summaryNe: "गाउँपालिका तथा नगरपालिकाको काम, कर्तव्य र अधिकार (२२ मुख्य क्षेत्र)", summaryEn: "Functions, duties and powers of Rural/Urban Municipalities" },
      { section: "दफा १२", summaryNe: "वडा समितिको काम, कर्तव्य र अधिकार (सिफारिस, प्रमाणित, नियमन, विकास, तथ्याङ्क)", summaryEn: "Ward Committee functions: recommendations, certification, regulation, development" },
      { section: "दफा ४७", summaryNe: "न्यायिक समितिको अधिकार क्षेत्र — उपदफा (१) निरूपण र उपदफा (२) मेलमिलाप", summaryEn: "Judicial Committee jurisdiction: adjudication (47.1) and mediation (47.2)" },
      { section: "दफा ७१", summaryNe: "बजेट पेश गर्ने (असार १० भित्र) र पारित गर्ने (असार मसान्त भित्र) व्यवस्था", summaryEn: "Local budget presentation (by Ashar 10) and approval (by Ashar end)" },
      { section: "दफा ८४", summaryNe: "प्रमुख प्रशासकीय अधिकृतको काम, कर्तव्य र अधिकार", summaryEn: "Duties and responsibilities of Chief Administrative Officer" },
    ],
    definitions: [
      { termNe: "स्थानीय तह", termEn: "Local Level", meaningNe: "गाउँपालिका, नगरपालिका र जिल्ला सभा।" },
      { termNe: "न्यायिक समिति", termEn: "Judicial Committee", meaningNe: "उपप्रमुख/उपाध्यक्षको संयोजकत्वमा गठित ३ सदस्यीय स्थानीय न्यायिक संयन्त्र (धारा २१७)।" },
    ],
    authorities: ["गाउँ/नगर सभा", "गाउँ/नगर कार्यपालिका", "वडा समिति", "न्यायिक समिति", "प्रमुख प्रशासकीय अधिकृत"],
    amendments: ["केही नेपाल ऐन संशोधन गर्ने ऐन, २०७५ द्वारा परिमार्जित"],
    practicalExamples: [
      "हेटौँडा उपमहानगरपालिका वा काठमाडौँ महानगरपालिकाको वडा कार्यालयले दफा १२ बमोजिम नागरिकता सिफारिस, नाता प्रमाणित र घरबाटो प्रमाणित सेवा प्रवाह गर्छ।",
      "स्थानीय तहमा अधिकृत सातौँ तहका शाखा अधिकृतले प्रशासन, योजना वा राजस्व महाशाखा प्रमुखको रूपमा कार्य गर्छन्।",
    ],
    examQuestions: [
      { type: "LONG", questionNe: "स्थानीय सरकार सञ्चालन ऐन, २०७४ बमोजिम वडा कार्यालयले प्रवाह गर्ने सेवाहरू र तिनको प्रभावकारिताका चुनौती विश्लेषण गर्नुहोस्।", questionEn: "Analyze ward office services under LGOA 2074 and challenges in effective service delivery." },
    ],
    sourceUrl: "https://lawcommission.gov.np/",
  },
  {
    slug: "prevention-of-corruption-act-2059",
    titleNe: "भ्रष्टाचार निवारण ऐन, २०५९",
    titleEn: "Prevention of Corruption Act, 2059 BS",
    yearBS: "२०५९ (प्रमाणीकरण: २०५९/०३/०५)",
    jurisdiction: "FEDERAL",
    isOfficialSyllabus: true,
    mappedUnitCode: "P2-A-07",
    purposeNe: "सार्वजनिक पद धारण गरेका व्यक्ति र अन्य व्यक्तिबाट हुने भ्रष्टाचारजन्य कसुर परिभाषित गरी दण्ड सजाय र निवारणको प्रभावकारी व्यवस्था गर्ने।",
    purposeEn: "Define corruption offences by public officials and others, prescribe penalties, and establish anti-corruption preventive measures.",
    scopeNe: "सार्वजनिक पद धारण गरेका सबै राष्ट्रसेवक, पदाधिकारी र भ्रष्टाचारमा संलग्न मतियारमाथि देशभित्र र विदेशमा समेत लागू।",
    scopeEn: "Applies to all public officials, office-bearers, and accomplices within and outside Nepal.",
    keyProvisions: [
      { section: "दफा ३", summaryNe: "रिसवत लिने/दिनेलाई बिगो अनुसार कैद र जरिवाना सजाय", summaryEn: "Penalties for taking/giving bribes scaled to offence value" },
      { section: "दफा ७–१७", summaryNe: "राजस्व चुहावट, गैरकानुनी लाभ/हानि, गलत लिखत, नक्कली शैक्षिक प्रमाणपत्र, सार्वजनिक सम्पत्ति हिनामिना कसुर", summaryEn: "Revenue leakage, unlawful benefit, forged documents, fake certificates, embezzlement" },
      { section: "दफा २०", summaryNe: "गैरकानुनी सम्पत्ति आर्जन (स्रोत नखुलेको सम्पत्ति) सम्बन्धी कसुर", summaryEn: "Illicit enrichment / disproportionate assets beyond known sources of income" },
      { section: "दफा ३८–३९", summaryNe: "राष्ट्रिय सतर्कता केन्द्रको स्थापना र कार्यहरू (निवारक र प्रवर्द्धनात्मक भूमिका)", summaryEn: "National Vigilance Centre establishment and preventive functions" },
      { section: "दफा ५०", summaryNe: "सार्वजनिक पद धारण गरेको व्यक्तिले नियुक्ति भएको र आर्थिक वर्ष समाप्त भएको ६० दिनभित्र सम्पत्ति विवरण बुझाउनुपर्ने", summaryEn: "Mandatory property declaration within 60 days of appointment and each fiscal year end" },
    ],
    definitions: [
      { termNe: "राष्ट्रसेवक", termEn: "Public Servant", meaningNe: "सार्वजनिक पद धारण गरेको ठहरिने कर्मचारी, पदाधिकारी वा कानुन बमोजिम नियुक्त व्यक्ति।" },
    ],
    authorities: ["अख्तियार दुरुपयोग अनुसन्धान आयोग (CIAA)", "विशेष अदालत (Special Court)", "राष्ट्रिय सतर्कता केन्द्र (NVC)"],
    amendments: ["भ्रष्टाचार निवारण ऐन संशोधन विधेयक संघीय संसदमा विचाराधीन/परिमार्जन प्रक्रियामा (परीक्षा मितिभन्दा ३ महिनाअघिको अद्यावधिक कानुन लागू हुने)।"],
    practicalExamples: [
      "प्रत्येक निजामती र प्रदेश कर्मचारीले आर्थिक वर्ष सकिएको ६० दिनभित्र (भदौ मसान्तसम्म) राष्ट्रिय किताबखाना वा प्रदेश निकायमार्फत सम्पत्ति विवरण बुझाउनुपर्छ।",
    ],
    examQuestions: [
      { type: "LONG", questionNe: "भ्रष्टाचार निवारण ऐन, २०५९ ले परिभाषित गरेका प्रमुख कसुरहरू र सार्वजनिक सेवामा सदाचार प्रवर्द्धनका उपायहरू लेख्नुहोस्।", questionEn: "Discuss major offences under the Prevention of Corruption Act 2059 and measures to promote public service integrity." },
    ],
    sourceUrl: "https://lawcommission.gov.np/",
  },
  {
    slug: "public-procurement-act-2063",
    titleNe: "सार्वजनिक खरिद ऐन, २०६३ र नियमावली, २०६४",
    titleEn: "Public Procurement Act, 2063 BS & Regulations, 2064 BS",
    yearBS: "२०६३ (प्रमाणीकरण: २०६३/०९/३०)",
    jurisdiction: "FEDERAL",
    isOfficialSyllabus: true,
    mappedUnitCode: "P2-A-07",
    purposeNe: "सार्वजनिक निकायको खरिद कार्यविधि खुला, पारदर्शी, वस्तुनिष्ठ, विश्वसनीय र प्रतिस्पर्धात्मक बनाई सार्वजनिक खर्चको अधिकतम प्रतिफल सुनिश्चित गर्ने।",
    purposeEn: "Ensure open, transparent, objective, competitive, and value-for-money public procurement across all public entities.",
    scopeNe: "सङ्घ, प्रदेश र स्थानीय तहका सबै सार्वजनिक निकाय, सरकारी संस्थान, विश्वविद्यालय र सार्वजनिक कोष प्रयोग गर्ने संस्थाहरूमा लागू।",
    scopeEn: "Applies to all federal, provincial, and local public entities utilizing public funds.",
    keyProvisions: [
      { section: "दफा ५–६", summaryNe: "लागत अनुमान तयारी र वार्षिक खरिद योजना/गुरुयोजना", summaryEn: "Cost estimation and annual/master procurement plans" },
      { section: "दफा ८", summaryNe: "खरिदका विधिहरू: अन्तर्राष्ट्रिय/राष्ट्रिय खुला बोलपत्र, सिलबन्दी दरभाउपत्र, सोझै खरिद, उपभोक्ता समिति, अमानत, क्याटलग शपिङ आदि", summaryEn: "Procurement methods: ICB, NCB, sealed quotation, direct purchase, user committee, force account" },
      { section: "दफा ६३", summaryNe: "कालोसूचीमा राख्ने व्यवस्था (१ देखि ३ वर्षसम्म)", summaryEn: "Blacklisting of defaulting bidders/contractors (1 to 3 years)" },
      { section: "दफा ६५", summaryNe: "सार्वजनिक खरिद अनुगमन कार्यालय (PPMO) को व्यवस्था", summaryEn: "Public Procurement Monitoring Office (PPMO) mandate and e-GP portal" },
    ],
    definitions: [
      { termNe: "खरिद", termEn: "Procurement", meaningNe: "कुनै सार्वजनिक निकायले मालसामान, परामर्श सेवा वा अन्य सेवा प्राप्त गर्ने वा निर्माण कार्य गराउने कार्य।" },
    ],
    authorities: ["सार्वजनिक खरिद अनुगमन कार्यालय (PPMO)", "सार्वजनिक खरिद पुनरावलोकन समिति", "सम्बन्धित सार्वजनिक निकाय प्रमुख"],
    amendments: ["सार्वजनिक खरिद (पहिलो संशोधन) ऐन, २०७३; नियमावलीमा विभिन्न समयमा तेह्रौँ/चौधौँ संशोधन।"],
    practicalExamples: [
      "बागमती प्रदेशका मन्त्रालय र कार्यालयहरूले bolpatra.gov.np (e-GP) मार्फत निर्माण तथा मालसामान खरिद बोलपत्र आह्वान गर्दछन्।",
    ],
    examQuestions: [
      { type: "LONG", questionNe: "सार्वजनिक खरिद ऐन, २०६३ बमोजिम खरिदका विधिहरू र सार्वजनिक खरिदमा पारदर्शिता कायम गर्ने उपायहरू चर्चा गर्नुहोस्।", questionEn: "Discuss procurement methods under Public Procurement Act 2063 and transparency safeguards." },
    ],
    sourceUrl: "https://ppmo.gov.np/",
  },
  {
    slug: "bagmati-ppsc-act-2077",
    titleNe: "प्रदेश लोक सेवा आयोग ऐन, २०७७ (बागमती प्रदेश)",
    titleEn: "Provincial Public Service Commission Act, 2077 BS (Bagmati Province)",
    yearBS: "२०७७",
    jurisdiction: "BAGMATI_PROVINCE",
    isOfficialSyllabus: true,
    mappedUnitCode: "P4-B-04",
    purposeNe: "नेपालको संविधानको धारा २४४ बमोजिम बागमती प्रदेश निजामती सेवा, प्रदेश प्रहरी, प्रदेश सङ्गठित संस्था र स्थानीय सरकारी सेवामा योग्यता प्रणाली (Merit System) बाट उपयुक्त उम्मेदवार छनोट र सिफारिस गर्ने।",
    purposeEn: "Establish and regulate Bagmati Province PSC under Article 244 for merit-based recruitment and consultation in provincial civil service, police, and local government services.",
    scopeNe: "बागमती प्रदेश निजामती सेवा, प्रदेश अन्य सरकारी सेवा, प्रदेश सङ्गठित संस्था र बागमती प्रदेशभित्रका ११९ स्थानीय तहका सरकारी सेवा।",
    scopeEn: "Covers Bagmati Provincial Civil Service, provincial public bodies, and all 119 local government services in Bagmati Province.",
    keyProvisions: [
      { section: "गठन र संरचना", summaryNe: "मुख्यमन्त्री अध्यक्ष, प्रदेश सभा सभामुख र विपक्षी दलको नेता सदस्य रहने सिफारिस समितिको सिफारिसमा प्रदेश प्रमुखबाट अध्यक्ष र २ सदस्य (कम्तीमा १ महिला) नियुक्ति।", summaryEn: "Chair + 2 members (at least 1 woman) appointed by Province Chief upon recommendation of CM-chaired committee." },
      { section: "काम, कर्तव्य र अधिकार", summaryNe: "लिखित, प्रयोगात्मक, सामूहिक परीक्षण र अन्तर्वार्ता सञ्चालन; सेवा सर्त, बढुवा र विभागीय सजायमा परामर्श।", summaryEn: "Conduct written/practical/group/oral exams; provide binding consultation on service conditions, promotions & disciplinary actions." },
      { section: "निष्पक्षता र गोपनीयता", summaryNe: "योग्यता, निष्पक्षता र स्वच्छताको सिद्धान्त; वार्षिक प्रतिवेदन प्रदेश प्रमुख समक्ष पेश।", summaryEn: "Merit, fairness & confidentiality principles; annual report submitted to Province Chief." },
    ],
    definitions: [
      { termNe: "प्रदेश लोक सेवा आयोग", termEn: "Provincial PSC", meaningNe: "संविधानको धारा २४४ बमोजिम बागमती प्रदेशमा गठित स्वतन्त्र संवैधानिक प्रकृतिको निकाय (मुकाम: हेटौँडा, मकवानपुर)।" },
    ],
    authorities: ["प्रदेश लोक सेवा आयोग, बागमती प्रदेश (हेटौँडा)", "प्रदेश प्रमुख", "बागमती प्रदेश सभा"],
    amendments: ["सङ्घीय प्रदेश लोक सेवा आयोग (आधार र मापदण्ड निर्धारण) ऐन, २०७५ को अधीनमा रही लागू।"],
    practicalExamples: [
      "तपाईँ तयारी गरिरहनुभएको अधिकृत सातौँ तह (प्रशासन सेवा) को विज्ञापन, पाठ्यक्रम निर्धारण, परीक्षा सञ्चालन र सिफारिस यसै ऐन बमोजिम हुन्छ।",
    ],
    examQuestions: [
      { type: "LONG", questionNe: "बागमती प्रदेशमा योग्यता प्रणाली प्रवर्द्धन गर्न प्रदेश लोक सेवा आयोग ऐन, २०७७ ले गरेका प्रमुख व्यवस्थाहरू वर्णन गर्नुहोस्।", questionEn: "Explain key provisions of Bagmati PPSC Act 2077 in promoting the merit system in Bagmati Province." },
    ],
    sourceUrl: "https://spsc.bagamati.gov.np/category/act",
  },
  {
    slug: "bagmati-rti-act-2076",
    titleNe: "सूचनाको हकसम्बन्धी ऐन, २०७६ (बागमती प्रदेश)",
    titleEn: "Right to Information Act, 2076 BS (Bagmati Province)",
    yearBS: "२०७६",
    jurisdiction: "BAGMATI_PROVINCE",
    isOfficialSyllabus: true,
    mappedUnitCode: "P4-B-04",
    purposeNe: "संविधानको धारा २७ र सङ्घीय सूचनाको हक ऐन, २०६४ को भावना अनुरूप बागमती प्रदेशका सार्वजनिक निकायका कामकारबाही खुला, पारदर्शी र नागरिकप्रति जवाफदेही बनाउने।",
    purposeEn: "Operationalize constitutional Right to Information (Art. 27) across Bagmati Province public bodies for transparency and accountability.",
    scopeNe: "बागमती प्रदेश सरकारका मन्त्रालय, निर्देशनालय, बोर्ड, समिति, प्रदेश सभा सचिवालय र प्रदेश अनुदान प्राप्त सार्वजनिक निकायहरू।",
    scopeEn: "Applies to all Bagmati Provincial ministries, agencies, boards, and province-funded public bodies.",
    keyProvisions: [
      { section: "सूचना अधिकारी र स्वतः प्रकाशन", summaryNe: "प्रत्येक सार्वजनिक निकायले सूचना अधिकारी तोक्ने र प्रत्येक ३ महिनामा स्वतः प्रकाशन (Proactive Disclosure) गर्ने।", summaryEn: "Designate Information Officer and publish quarterly proactive disclosures." },
      { section: "सूचना प्राप्त गर्ने समयसीमा", summaryNe: "तत्काल दिन मिल्ने सूचना तत्कालै, अन्यथा निवेदन परेको १५ दिनभित्र र जीवन सुरक्षासँग सम्बन्धित सूचना २४ घण्टाभित्र उपलब्ध गराउनुपर्ने।", summaryEn: "Immediate where possible, max 15 days standard, 24 hours if concerning life/security." },
      { section: "अपवाद र पुनरावेदन", summaryNe: "राष्ट्रिय सुरक्षा, अनुसन्धान, व्यक्तिगत गोपनीयता जस्ता ५ संवेदनशील विषयबाहेक अन्य सूचना प्रवाह गर्नुपर्ने; नदिए कार्यालय प्रमुख र पुनरावेदन संयन्त्रमा उजुरी।", summaryEn: "Exemptions limited to 5 statutory categories; appeal mechanism for denial." },
    ],
    definitions: [
      { termNe: "सूचनाको हक", termEn: "Right to Information", meaningNe: "सार्वजनिक निकायमा रहेको सार्वजनिक महत्वको सूचना माग्ने, पाउने र निरीक्षण गर्ने नागरिक अधिकार।" },
    ],
    authorities: ["सूचना अधिकारी", "कार्यालय प्रमुख", "राष्ट्रिय सूचना आयोग / प्रादेशिक पुनरावेदन संयन्त्र"],
    amendments: ["सङ्घीय सूचनाको हकसम्बन्धी ऐन, २०६४ सँग तादात्म्यता राखी कार्यान्वयन।"],
    practicalExamples: [
      "बागमती प्रदेश लोक सेवा आयोग र प्रदेश मन्त्रालयहरूले वेबसाइटमा त्रैमासिक स्वतः प्रकाशन र सूचना अधिकारीको विवरण राख्दछन्।",
    ],
    examQuestions: [
      { type: "SHORT", questionNe: "सूचनाको हकसम्बन्धी ऐन, २०७६ (बागमती प्रदेश) अनुसार सार्वजनिक निकायका प्रमुख दायित्वहरू लेख्नुहोस्।", questionEn: "List key obligations of public bodies under Bagmati Province RTI Act 2076." },
    ],
    sourceUrl: "https://ocmcm.bagamati.gov.np/",
  },
  {
    slug: "bagmati-disaster-management-act-2075",
    titleNe: "प्रदेश विपद् व्यवस्थापन ऐन, २०७५ (बागमती प्रदेश)",
    titleEn: "Provincial Disaster Management Act, 2075 BS (Bagmati Province)",
    yearBS: "२०७५",
    jurisdiction: "BAGMATI_PROVINCE",
    isOfficialSyllabus: true,
    mappedUnitCode: "P4-B-04",
    purposeNe: "बागमती प्रदेशभित्र भूकम्प, बाढी, पहिरो, आगलागी, हिमताल विस्फोट जस्ता प्राकृतिक तथा गैरप्राकृतिक विपद्को पूर्वतयारी, प्रतिकार्य, पुनर्लाभ र पुनर्निर्माण व्यवस्थित गर्ने।",
    purposeEn: "Establish institutional and financial mechanisms for disaster preparedness, response, recovery, and reconstruction in Bagmati Province.",
    scopeNe: "बागमती प्रदेशका १३ वटै जिल्ला (रसुवा, सिन्धुपाल्चोक, दोलखा, धादिङ, मकवानपुर, चितवन, काठमाडौँ उपत्यका आदि) मा लागू।",
    scopeEn: "Applies across all 13 districts of Bagmati Province.",
    keyProvisions: [
      { section: "प्रदेश विपद् व्यवस्थापन परिषद्", summaryNe: "मुख्यमन्त्रीको अध्यक्षतामा नीतिगत नेतृत्व गर्ने प्रदेश विपद् व्यवस्थापन परिषद्।", summaryEn: "Provincial Disaster Management Council chaired by Chief Minister." },
      { section: "कार्यकारी समिति र कोष", summaryNe: "आन्तरिक मामिला तथा कानुन मन्त्रीको अध्यक्षतामा कार्यकारी समिति र प्रदेश विपद् व्यवस्थापन कोषको स्थापना।", summaryEn: "Executive Committee chaired by Minister of Internal Affairs & Law; Provincial Disaster Fund." },
      { section: "अन्तरतह समन्वय", summaryNe: "सङ्घीय NDRRMA, जिल्ला विपद् व्यवस्थापन समिति र ११९ स्थानीय तहसँग खोज, उद्धार र राहत समन्वय।", summaryEn: "Coordination with federal NDRRMA, district committees, and 119 local governments." },
    ],
    definitions: [
      { termNe: "विपद् जोखिम न्यूनीकरण", termEn: "DRR", meaningNe: "विपद्को सम्भावित क्षति कम गर्न गरिने पूर्वतयारी, संरचनागत र गैरसंरचनागत उपाय।" },
    ],
    authorities: ["प्रदेश विपद् व्यवस्थापन परिषद्", "प्रदेश विपद् व्यवस्थापन कार्यकारी समिति", "आन्तरिक मामिला तथा कानुन मन्त्रालय, बागमती प्रदेश"],
    amendments: ["विपद् जोखिम न्यूनीकरण तथा व्यवस्थापन ऐन, २०७४ (सङ्घीय) को परिपूरक प्रादेशिक ऐन।"],
    practicalExamples: [
      "सिन्धुपाल्चोकको मेलम्ची बाढी, रोशी खोला/काभ्रे र मकवानपुरको पहिरो प्रतिकार्यमा प्रदेश विपद् व्यवस्थापन कोष परिचालन।",
    ],
    examQuestions: [
      { type: "LONG", questionNe: "बागमती प्रदेशको भौगोलिक संवेदनशीलताका सन्दर्भमा प्रदेश विपद् व्यवस्थापन ऐन, २०७५ को संस्थागत संरचना र प्रभावकारिता विश्लेषण गर्नुहोस्।", questionEn: "Analyze the institutional structure and effectiveness of Bagmati Disaster Management Act 2075." },
    ],
    sourceUrl: "https://moial.bagamati.gov.np/",
  },
  {
    slug: "coordination-interrelation-act-2077",
    titleNe: "सङ्घ, प्रदेश र स्थानीय तह (समन्वय तथा अन्तरसम्बन्ध) ऐन, २०७७",
    titleEn: "Federation, Province and Local Level (Coordination and Inter-Relation) Act, 2077 BS",
    yearBS: "२०७७ (प्रमाणीकरण: २०७७/०४/०५)",
    jurisdiction: "FEDERAL",
    isOfficialSyllabus: true,
    mappedUnitCode: "P4-B-04",
    purposeNe: "संविधानको धारा २३५ बमोजिम तीन तहका सरकारबीच कानुन निर्माण, नीति कार्यान्वयन, योजना, विकास र विवाद समाधानमा समन्वय र अन्तरसम्बन्ध व्यवस्थित गर्ने।",
    purposeEn: "Operationalize Article 235 to govern coordination, legislative coherence, development planning, and dispute resolution across the three tiers.",
    scopeNe: "नेपालका सङ्घीय, ७ वटै प्रादेशिक (बागमती सहित) र ७५३ वटै स्थानीय सरकारमा लागू।",
    scopeEn: "Applies to Federal, all 7 Provincial (including Bagmati), and all 753 Local Governments.",
    keyProvisions: [
      { section: "दफा ३–४", summaryNe: "तीन तहबीच समन्वयका १४ आधारहरू (संवैधानिक सर्वोच्चता, सहकारिता, दोहोरोपन नहुने, नागरिकमैत्री सेवा)।", summaryEn: "14 foundational principles of intergovernmental coordination." },
      { section: "दफा १६", summaryNe: "प्रधानमन्त्रीको अध्यक्षतामा राष्ट्रिय समन्वय परिषद् (National Coordination Council) को गठन।", summaryEn: "National Coordination Council chaired by the Prime Minister." },
      { section: "दफा २४", summaryNe: "मुख्यमन्त्रीको अध्यक्षतामा प्रदेश समन्वय परिषद् (Provincial Coordination Council) को गठन।", summaryEn: "Provincial Coordination Council chaired by the Chief Minister." },
      { section: "दफा २२", summaryNe: "विषयगत समितिहरू (सङ्घीय मन्त्रीको अध्यक्षतामा प्रदेश मन्त्री र स्थानीय प्रतिनिधि सहित)।", summaryEn: "Thematic Committees linking Federal & Provincial ministers and local representatives." },
    ],
    definitions: [
      { termNe: "प्रदेश समन्वय परिषद्", termEn: "Provincial Coordination Council", meaningNe: "प्रदेश र प्रदेशभित्रका स्थानीय तहबीच नीति, योजना र कर प्रणालीमा सामञ्जस्यता कायम गर्ने उच्चस्तरीय संयन्त्र।" },
    ],
    authorities: ["राष्ट्रिय समन्वय परिषद्", "अन्तरप्रदेश परिषद्", "बागमती प्रदेश समन्वय परिषद्", "विषयगत समितिहरू"],
    amendments: ["प्रचलित मूल ऐन २०७७"],
    practicalExamples: [
      "बागमती प्रदेश समन्वय परिषद्को बैठकले प्रदेशका ११९ स्थानीय तहबीच राजस्व बाँडफाँड, सवारी कर र विकास आयोजनाको दोहोरोपन हटाउने निर्णय गर्दछ।",
    ],
    examQuestions: [
      { type: "LONG", questionNe: "सङ्घ, प्रदेश र स्थानीय तह (समन्वय तथा अन्तरसम्बन्ध) ऐन, २०७७ ले स्थापना गरेका समन्वय संयन्त्रहरू र तिनको व्यावहारिक चुनौती उल्लेख गर्नुहोस्।", questionEn: "Explain the coordination mechanisms under the Coordination & Inter-Relation Act 2077 and practical challenges." },
    ],
    sourceUrl: "https://lawcommission.gov.np/",
  },
  {
    slug: "good-governance-act-2064",
    titleNe: "सुशासन (व्यवस्थापन तथा सञ्चालन) ऐन, २०६४",
    titleEn: "Good Governance (Management and Operation) Act, 2064 BS",
    yearBS: "२०६४ (प्रमाणीकरण: २०६४/१०/२३)",
    jurisdiction: "FEDERAL",
    isOfficialSyllabus: true,
    mappedUnitCode: "P2-B-03",
    purposeNe: "सार्वजनिक प्रशासनलाई जनमुखी, जवाफदेही, पारदर्शी, समावेशी र जनसहभागितामूलक बनाई नागरिकलाई सुशासनको प्रत्याभूति दिने।",
    purposeEn: "Make public administration citizen-centric, accountable, transparent, inclusive, and participatory to guarantee good governance.",
    scopeNe: "नेपाल सरकारका मन्त्रालय, विभाग, कार्यालय र सार्वजनिक प्रशासनिक निकायहरूमा लागू (प्रदेश र स्थानीय सुशासन कानुनको मार्गदर्शक)।",
    scopeEn: "Applies to public administration bodies and serves as foundational reference for provincial/local governance.",
    keyProvisions: [
      { section: "दफा ६–८", summaryNe: "प्रशासनिक कार्य सञ्चालनका आधार (कानुनको शासन, भ्रष्टाचारमुक्त, आर्थिक अनुशासन, सेवामा पहुँच)।", summaryEn: "Core pillars: rule of law, corruption-free service, fiscal discipline, accessibility." },
      { section: "दफा १६–१९", summaryNe: "निर्णय गर्दा आधार र कारण खुलाउनुपर्ने, स्वार्थ बाझिएमा निर्णय गर्न नहुने (Conflict of Interest), निर्धारित समयमै निर्णय।", summaryEn: "Reasoned decisions, mandatory recusal on conflict of interest, timely decisions." },
      { section: "दफा २५", summaryNe: "प्रत्येक सार्वजनिक सेवा प्रदायक कार्यालयमा क्षतिपूर्ति सहितको नागरिक बडापत्र राख्ने व्यवस्था।", summaryEn: "Mandatory Citizen Charter with compensation provisions." },
      { section: "दफा २९–३०", summaryNe: "सार्वजनिक सुनुवाइ, गुनासो पेटीका र घुम्ती सेवा सञ्चालन।", summaryEn: "Public hearing, grievance box, and mobile service delivery." },
    ],
    definitions: [
      { termNe: "नागरिक बडापत्र", termEn: "Citizen Charter", meaningNe: "सेवाको किसिम, लाग्ने समय, शुल्क, आवश्यक कागजात, जिम्मेवार अधिकारी र गुनासो सुन्ने अधिकारीको सार्वजनिक घोषणा।" },
    ],
    authorities: ["मन्त्रिपरिषद्", "मुख्यसचिव र सचिवहरू", "विभागीय तथा कार्यालय प्रमुख", "केन्द्रीय अनुगमन तथा मूल्याङ्कन समिति"],
    amendments: ["केही नेपाल ऐन संशोधन गर्ने ऐनहरू द्वारा समयानुकूल परिमार्जित।"],
    practicalExamples: [
      "दफा १८ (स्वार्थ बाझिएको विषयमा निर्णय गर्न नहुने) चौथो पत्र खण्ड क इकाई ३ को 'निहित स्वार्थ व्यवस्थापन' मा प्रत्यक्ष उद्धृत गर्न सकिन्छ।",
    ],
    examQuestions: [
      { type: "LONG", questionNe: "सुशासन ऐन, २०६४ ले व्यवस्था गरेका प्रशासनिक जवाफदेहिताका उपकरणहरू (नागरिक बडापत्र, सार्वजनिक सुनुवाइ, स्वार्थ बाझिने नियम) को आलोचनात्मक मूल्याङ्कन गर्नुहोस्।", questionEn: "Critically evaluate accountability instruments under the Good Governance Act 2064." },
    ],
    sourceUrl: "https://lawcommission.gov.np/",
  },
  {
    slug: "bagmati-civil-service-act-2079",
    titleNe: "प्रदेश निजामती सेवा ऐन, २०७९ (बागमती प्रदेश)",
    titleEn: "Provincial Civil Service Act, 2079 BS (Bagmati Province)",
    yearBS: "२०७९",
    jurisdiction: "BAGMATI_PROVINCE",
    isOfficialSyllabus: true,
    mappedUnitCode: "P4-A-05",
    purposeNe: "बागमती प्रदेशको निजामती सेवाको गठन, सञ्चालन, सेवाका सर्त, तहगत प्रणाली, भर्ना, सरुवा, बढुवा, आचरण र अवकाश व्यवस्थित गर्ने।",
    purposeEn: "Govern formation, operation, tier structure, recruitment, transfer, promotion, conduct, and retirement of Bagmati Province Civil Service.",
    scopeNe: "बागमती प्रदेश निजामती सेवाका चौथो तहदेखि एघारौँ तहसम्मका सबै कर्मचारीहरू।",
    scopeEn: "Covers all employees from 4th to 11th level of Bagmati Provincial Civil Service.",
    keyProvisions: [
      { section: "सेवा र तहगत संरचना", summaryNe: "प्रशासन, कृषि, इन्जिनियरिङ, वन, शिक्षा, स्वास्थ्य लगायतका सेवा तथा अधिकृत सातौँ तह प्रवेश बिन्दु सहित तहगत प्रणाली।", summaryEn: "Service groups and level-based hierarchy with Officer 7th Level as officer entry point." },
      { section: "पदपूर्ति र समावेशिता", summaryNe: "प्रदेश लोक सेवा आयोगको सिफारिसमा खुला तथा समावेशी (महिला, आदिवासी जनजाति, मधेसी, दलित, अपाङ्गता, पिछडिएको क्षेत्र) र अन्तरतह/बढुवा पदपूर्ति।", summaryEn: "Open, inclusive, inter-level & promotion recruitment via Bagmati PPSC." },
      { section: "कार्यसम्पादन, आचरण र वृत्ति विकास", summaryNe: "कार्यसम्पादन मूल्याङ्कन, कार्यसम्पादन करार, कर्मचारी आचरण, विभागीय सजाय र योगदानमा आधारित निवृत्तिभरण।", summaryEn: "Performance evaluation, contracts, conduct rules, disciplinary process & contributory pension." },
    ],
    definitions: [
      { termNe: "अधिकृत सातौँ तह", termEn: "Officer Seventh Level", meaningNe: "बागमती प्रदेश निजामती सेवाको प्रशासन सेवामा शाखा अधिकृत वा सो सरहको अधिकृतस्तरको प्रवेश तह।" },
    ],
    authorities: ["मुख्यमन्त्री तथा मन्त्रिपरिषद्को कार्यालय, बागमती प्रदेश", "प्रदेश लोक सेवा आयोग, बागमती प्रदेश", "प्रदेश प्रमुख सचिव"],
    amendments: ["बागमती प्रदेश अध्यादेशबाट सुरु भई प्रदेश सभाबाट ऐनको रूपमा प्रमाणीकृत।"],
    practicalExamples: [
      "बागमती प्रदेशमा अधिकृत सातौँ तहमा सिफारिस भएका शाखा अधिकृतहरूको नियुक्ति, पदस्थापना र वृत्ति विकास यही ऐन बमोजिम सञ्चालन हुन्छ।",
    ],
    examQuestions: [
      { type: "LONG", questionNe: "बागमती प्रदेश निजामती सेवा ऐनका मुख्य विशेषता र प्रदेश कर्मचारी व्यवस्थापनका चुनौतीहरू उल्लेख गर्नुहोस्।", questionEn: "Discuss key features of Bagmati Provincial Civil Service Act and challenges in provincial HR management." },
    ],
    sourceUrl: "https://ocmcm.bagamati.gov.np/",
  },
  {
    slug: "intergovernmental-fiscal-arrangement-act-2074",
    titleNe: "अन्तरसरकारी वित्त व्यवस्थापन ऐन, २०७४",
    titleEn: "Intergovernmental Fiscal Arrangement Act, 2074 BS",
    yearBS: "२०७४ (प्रमाणीकरण: २०७४/०६/२७)",
    jurisdiction: "FEDERAL",
    isOfficialSyllabus: true,
    mappedUnitCode: "P4-C-04",
    purposeNe: "सङ्घ, प्रदेश र स्थानीय तहबीच राजस्व अधिकार, राजस्व बाँडफाँड, चार प्रकारका अनुदान, आन्तरिक ऋण र बजेट समयतालिका व्यवस्थित गर्ने।",
    purposeEn: "Regulate revenue rights, revenue sharing, four types of fiscal grants, borrowing, and budget calendars across Federal, Provincial, and Local levels.",
    scopeNe: "नेपाल सरकार, सातै प्रदेश सरकार (बागमती सहित) र ७५३ स्थानीय तहमा लागू।",
    scopeEn: "Applies to Federal Government, all 7 Provincial Governments, and all 753 Local Governments.",
    keyProvisions: [
      { section: "दफा ६ (राजस्व बाँडफाँड)", summaryNe: "मूल्य अभिवृद्धि कर (VAT) र आन्तरिक उत्पादनको अन्तःशुल्क: सङ्घ ७०%, प्रदेश १५%, स्थानीय तह १५%।", summaryEn: "VAT & domestic excise sharing: Federal 70%, Provinces 15%, Local Levels 15%." },
      { section: "दफा ७ (प्राकृतिक स्रोत रोयल्टी)", summaryNe: "पर्वतारोहण, विद्युत, वन, खानी रोयल्टी: सङ्घ ५०%, सम्बन्धित प्रदेश २५%, सम्बन्धित स्थानीय तह २५%।", summaryEn: "Natural resource royalties: Federal 50%, Province 25%, Local Level 25%." },
      { section: "दफा ८–११ (चार अनुदान)", summaryNe: "वित्तीय समानीकरण अनुदान, ससर्त अनुदान, समपूरक अनुदान र विशेष अनुदान।", summaryEn: "Fiscal Equalization, Conditional, Matching, and Special Grants." },
      { section: "दफा २१ (बजेट मिति)", summaryNe: "सङ्घीय बजेट जेठ १५, प्रदेश बजेट असार १ (बागमती प्रदेश सभामा), र स्थानीय बजेट असार १० गते पेश गर्नुपर्ने।", summaryEn: "Budget dates: Federal Jestha 15, Provincial Ashar 1, Local Ashar 10." },
    ],
    definitions: [
      { termNe: "विभाज्य कोष", termEn: "Divisible Fund", meaningNe: "सङ्घ, प्रदेश र स्थानीय तहबीच बाँडफाँड हुने राजस्व जम्मा गरिने कोष।" },
    ],
    authorities: ["अर्थ मन्त्रालय", "राष्ट्रिय प्राकृतिक स्रोत तथा वित्त आयोग (NNRFC)", "आर्थिक मामिला तथा योजना मन्त्रालय, बागमती प्रदेश", "अन्तरसरकारी वित्त परिषद्"],
    amendments: ["प्रचलित मूल ऐन २०७४ (वित्त आयोगको सूत्र बमोजिम वार्षिक बाँडफाँड)।"],
    practicalExamples: [
      "बागमती प्रदेश सरकारले प्रत्येक वर्ष असार १ गते प्रदेश सभामा आगामी आर्थिक वर्षको बजेट प्रस्तुत गर्छ।",
    ],
    examQuestions: [
      { type: "LONG", questionNe: "अन्तरसरकारी वित्त व्यवस्थापन ऐन, २०७४ बमोजिम राजस्व बाँडफाँड र वित्तीय हस्तान्तरण अनुदानका प्रकारहरू उदाहरणसहित व्याख्या गर्नुहोस्।", questionEn: "Explain revenue sharing and types of fiscal grants under the Intergovernmental Fiscal Arrangement Act 2074." },
    ],
    sourceUrl: "https://lawcommission.gov.np/",
  },
  {
    slug: "financial-procedures-fiscal-responsibility-act-2076",
    titleNe: "आर्थिक कार्यविधि तथा वित्तीय उत्तरदायित्व ऐन, २०७६ (पूरक सन्दर्भ)",
    titleEn: "Financial Procedures and Fiscal Responsibility Act, 2076 BS (Supplementary Reference)",
    yearBS: "२०७६ (प्रमाणीकरण: २०७६/०६/२४)",
    jurisdiction: "FEDERAL",
    isOfficialSyllabus: false,
    mappedUnitCode: "P4-C-11",
    purposeNe: "सङ्घीय सञ्चित कोष र अन्य सरकारी कोषको सञ्चालन, बजेट तर्जुमा (MTEF/LMBIS), निकासा, खर्च, लेखापरीक्षण, बेरुजु फछ्यौट र वित्तीय उत्तरदायित्व सुनिश्चित गर्ने।",
    purposeEn: "Govern Consolidated Fund operations, MTEF/LMBIS budgeting, disbursements, accounting, audit, Beruju clearance, and fiscal accountability.",
    scopeNe: "सङ्घीय सरकारी निकायहरूमा लागू (बागमती प्रदेशको आफ्नै प्रदेश आर्थिक कार्यविधि ऐन, २०७४ सँग तुलनात्मक अध्ययनका लागि अत्यन्त उपयोगी पूरक कानुन)।",
    scopeEn: "Federal entities (essential supplementary reference alongside Bagmati Province Financial Procedures Act 2074).",
    keyProvisions: [
      { section: "दफा ५–७", summaryNe: "स्रोत अनुमान समिति र त्रिवर्षीय मध्यमकालीन खर्च संरचना (MTEF) तयारी।", summaryEn: "Resource Estimation Committee and 3-year MTEF preparation." },
      { section: "दफा ३७–४०", summaryNe: "लेखा उत्तरदायी अधिकृतको जिम्मेवारी, आन्तरिक नियन्त्रण र ३५ दिनभित्र बेरुजु फछ्यौट प्रक्रिया।", summaryEn: "Accountable Officer duties, internal controls, and 35-day Beruju settlement." },
    ],
    definitions: [
      { termNe: "बेरुजु (Beruju)", termEn: "Audit Arrears/Irregularity", meaningNe: "प्रचलित कानुन बमोजिम पुर्‍याउनुपर्ने रीत नपुर्‍याई कारोबार गरेको वा अनियमित/बेमनासिब तरिकाले गरेको आर्थिक कारोबार।" },
    ],
    authorities: ["अर्थ मन्त्रालय", "महालेखा नियन्त्रक कार्यालय (FCGO)", "महालेखापरीक्षकको कार्यालय (OAG)", "लेखा उत्तरदायी अधिकृत"],
    amendments: ["आर्थिक कार्यविधि तथा वित्तीय उत्तरदायित्व (पहिलो संशोधन) ऐन द्वारा अद्यावधिक।"],
    practicalExamples: [
      "चौथो पत्र खण्ड ग (इकाई १, २ र ११) मा बजेट चक्र र बेरुजु फछ्यौटको उत्तर लेख्दा यो ऐन र बागमती प्रदेश आर्थिक कार्यविधि ऐन उल्लेख गर्दा उच्च अङ्क प्राप्त हुन्छ।",
    ],
    examQuestions: [
      { type: "SHORT", questionNe: "बेरुजुका प्रकारहरू र बेरुजु फछ्यौटमा कार्यालय प्रमुखको भूमिका लेख्नुहोस्।", questionEn: "Explain types of Beruju and the role of the office head in Beruju settlement." },
    ],
    sourceUrl: "https://lawcommission.gov.np/",
  },
];
