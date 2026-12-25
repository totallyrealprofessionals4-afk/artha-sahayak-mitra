import type { AppLang, Tri } from "./i18n";
import type { ArtName, Cloth } from "./quilt";

/**
 * What the visitor told us about their stage of life, and what that puts first.
 * Plain rules, no AI and no guessing: an age group changes the order of things and never hides anything or
 * decides who can get a scheme. No React or DOM, so the native app uses this file too.
 */
export const AGE_GROUPS = ["13-17", "18-24", "25-39", "40-59", "60-plus"] as const;
export type AgeGroup = (typeof AGE_GROUPS)[number] | "unspecified";
export const isAgeGroup = (v: unknown): v is AgeGroup =>
  v === "unspecified" || (AGE_GROUPS as readonly unknown[]).includes(v);

/** The age step is shown in Marathi too. Kashmiri still falls back to Hindi, and says so on the cloth before it. */
export type Words = Tri & { mr: string };
const w = (en: string, hi: string, bn: string, mr: string): Words => ({ en, hi, bn, mr });
export const say = (t: Words, lang: AppLang): string => t[lang === "ks" ? "hi" : lang];

export const AGE_TEXT = {
  title: w(
    "Which age group best describes you?",
    "आपकी उम्र किस समूह में आती है?",
    "আপনার বয়স কোন দলে পড়ে?",
    "तुमचं वय कोणत्या गटात येतं?",
  ),
  lead: w(
    "Choose your age group so we can suggest useful lessons and information for your stage of life.",
    "अपना आयु समूह चुनें। उसी के हिसाब से हम काम के पाठ और जानकारी पहले दिखाएँगे।",
    "আপনার বয়সের দল বেছে নিন। সেই অনুযায়ী দরকারি পাঠ আর তথ্য আগে দেখাব।",
    "तुमचा वयोगट निवडा. त्यानुसार उपयोगी धडे आणि माहिती आधी दाखवू.",
  ),
  privacy: w(
    "Your choice stays on this phone. You can change it in Settings.",
    "आपका चुनाव इसी फोन में रहता है। इसे सेटिंग में बदल सकते हैं।",
    "আপনার বাছাই এই ফোনেই থাকে। সেটিংসে গিয়ে বদলাতে পারবেন।",
    "तुमची निवड याच फोनमध्ये राहते. ती सेटिंगमध्ये बदलता येते.",
  ),
  welcome: w("Welcome", "स्वागत", "স্বাগত", "स्वागत"),
  language: w("Language", "भाषा", "ভাষা", "भाषा"),
  you: w("Your age", "आपकी उम्र", "আপনার বয়স", "तुमचं वय"),
  step: w("Step 3 of 3", "3 में से कदम 3", "৩টির মধ্যে ধাপ ৩", "3 पैकी पायरी 3"),
  back: w("Back", "वापस", "ফিরে যান", "मागे"),
  skip: w("Skip", "छोड़ें", "এড়িয়ে যান", "वगळा"),
  go: w("Continue", "आगे बढ़ें", "এগিয়ে যান", "पुढे चला"),
  choose: w(
    "Choose one card first. “Prefer not to say” is fine too.",
    "पहले एक कार्ड चुनें। “नहीं बताना चाहते” भी चुन सकते हैं।",
    "আগে একটি কার্ড বাছুন। “বলতে চাই না” বাছলেও চলবে।",
    "आधी एक कार्ड निवडा. “सांगायचं नाही” हेही चालेल.",
  ),
  ready: w(
    "Your home page is ready.",
    "आपका होम पेज तैयार है।",
    "আপনার হোম পেজ তৈরি।",
    "तुमचं होम पेज तयार आहे.",
  ),
  first: w(
    "First on your home page",
    "होम पेज पर सबसे पहले",
    "হোম পেজে সবার আগে",
    "होम पेजवर सर्वात आधी",
  ),
  preview: w(
    "Choose a card to see what comes first.",
    "कार्ड चुनें और देखें कि सबसे पहले क्या आएगा।",
    "একটি কার্ড বাছুন, দেখুন আগে কী আসবে।",
    "एक कार्ड निवडा आणि आधी काय येईल ते पाहा.",
  ),
  all: w(
    "Everything else stays open to you.",
    "बाकी सब कुछ भी आपके लिए खुला रहेगा।",
    "বাকি সবকিছুও আপনার জন্য খোলা থাকবে।",
    "बाकी सर्व काही तुमच्यासाठी खुलं राहील.",
  ),
  bigger: w("Larger words", "बड़े अक्षर", "বড় অক্ষর", "मोठी अक्षरं"),
};

type Group = {
  name: Words;
  /** Said in full, so it is never mistaken for the card's number. */ range: Words;
  line: Words;
  /** The picture's thread and the card's edge. */ colour: string;
  tint: string;
};
export const GROUPS: Record<AgeGroup, Group> = {
  "13-17": {
    name: w("Teen learner", "किशोर", "কিশোর-কিশোরী", "किशोरवयीन"),
    range: w("13 to 17 years", "13 से 17 साल", "১৩ থেকে ১৭ বছর", "13 ते 17 वर्षे"),
    line: w(
      "Learn saving basics, digital payment awareness, and everyday money skills.",
      "बचत की शुरुआत, फोन से पैसे देने में सावधानी और रोज़ के पैसों की समझ।",
      "সঞ্চয়ের শুরু, ফোনে টাকা দেওয়ার সাবধানতা আর রোজকার টাকার হিসেব।",
      "बचतीची सुरुवात, फोनवरून पैसे देताना सावधगिरी आणि रोजच्या पैशांची समज.",
    ),
    colour: "#4d5bb0",
    tint: "#e6e8fa",
  },
  "18-24": {
    name: w("Young adult", "युवा", "তরুণ-তরুণী", "तरुण"),
    range: w("18 to 24 years", "18 से 24 साल", "১৮ থেকে ২৪ বছর", "18 ते 24 वर्षे"),
    line: w(
      "Explore budgeting, banking basics, education support, and first-job money skills.",
      "खर्च की योजना, बैंक की शुरुआती बातें, पढ़ाई में मदद और पहली नौकरी के पैसे।",
      "খরচের হিসেব, ব্যাঙ্কের গোড়ার কথা, পড়াশোনার সাহায্য আর প্রথম চাকরির টাকা।",
      "खर्चाचं नियोजन, बँकेची प्राथमिक माहिती, शिक्षणासाठी मदत आणि पहिल्या नोकरीचे पैसे.",
    ),
    colour: "#0e6f78",
    tint: "#daf1f1",
  },
  "25-39": {
    name: w("Adult", "वयस्क", "প্রাপ্তবয়স্ক", "प्रौढ"),
    range: w("25 to 39 years", "25 से 39 साल", "২৫ থেকে ৩৯ বছর", "25 ते 39 वर्षे"),
    line: w(
      "Explore household budgeting, savings goals, and relevant support schemes.",
      "घर का बजट, बचत का लक्ष्य और काम की सरकारी योजनाएँ।",
      "সংসারের বাজেট, সঞ্চয়ের লক্ষ্য আর কাজে লাগার মতো সরকারি প্রকল্প।",
      "घरखर्चाचं बजेट, बचतीचं ध्येय आणि उपयोगी सरकारी योजना.",
    ),
    colour: "#b04a2c",
    tint: "#fbe5dc",
  },
  "40-59": {
    name: w("Midlife adult", "मध्य आयु", "মধ্যবয়সি", "मध्यमवयीन"),
    range: w("40 to 59 years", "40 से 59 साल", "৪০ থেকে ৫৯ বছর", "40 ते 59 वर्षे"),
    line: w(
      "Explore financial planning basics, money safety, and relevant scheme information.",
      "आगे के लिए पैसों की योजना, पैसे की सुरक्षा और योजनाओं की जानकारी।",
      "ভবিষ্যতের টাকার পরিকল্পনা, টাকার সুরক্ষা আর প্রকল্পের খবর।",
      "पुढच्या आयुष्यासाठी पैशांचं नियोजन, पैशांची सुरक्षा आणि योजनांची माहिती.",
    ),
    colour: "#34487f",
    tint: "#f8e6d6",
  },
  "60-plus": {
    name: w("Senior", "वरिष्ठ", "প্রবীণ", "ज्येष्ठ"),
    range: w("60 years and above", "60 साल और ऊपर", "৬০ বছর ও তার বেশি", "60 वर्षे आणि पुढे"),
    line: w(
      "Explore pension information, scam awareness, and clear step-by-step guidance.",
      "पेंशन की जानकारी, ठगी से बचाव और एक-एक कदम की साफ मदद।",
      "পেনশনের খবর, প্রতারণা থেকে সাবধান আর ধাপে ধাপে পরিষ্কার সাহায্য।",
      "पेन्शनची माहिती, फसवणुकीपासून सावधगिरी आणि एकेक पायरीची सोपी मदत.",
    ),
    colour: "#7d3b6e",
    tint: "#fbeecb",
  },
  unspecified: {
    name: w("Prefer not to say", "नहीं बताना चाहते", "বলতে চাই না", "सांगायचं नाही"),
    range: w("", "", "", ""),
    line: w(
      "Continue with the general experience.",
      "सबके लिए बनी सामान्य साइट देखें।",
      "সবার জন্য তৈরি সাধারণ সাইট দেখুন।",
      "सर्वांसाठीची सामान्य साइट पाहा.",
    ),
    colour: "#56625f",
    tint: "#eceeea",
  },
};

export type TopicId =
  | "saving"
  | "payments"
  | "fraud"
  | "protection"
  | "how-schemes-work"
  | "planner"
  | "glossary"
  | "schemes"
  | "pension"
  | "study"
  | "health"
  | "job-scam"
  | "police-scam"
  | "papers"
  | "workshops";
export type Topic = {
  title: Words;
  line: Tri;
  art: ArtName;
  cloth: Cloth;
  /** A lesson id from lessons.ts. A finished lesson moves to the end of the suggestions. */ lesson?: string;
  /** Website address. The native app reaches the same places by its own screens. */
  to: "/lessons" | "/planner" | "/glossary" | "/schemes" | "/scams" | "/apply" | "/workshops";
  search?: Record<string, string | boolean>;
  hash?: string;
};
const t = (en: string, hi: string, bn: string): Tri => ({ en, hi, bn });
const lesson = (id: string) => ({ to: "/lessons" as const, lesson: id, search: { lesson: id } });
export const TOPICS: Record<TopicId, Topic> = {
  saving: {
    title: w(
      "Needs first, then save a little",
      "पहले ज़रूरत, फिर थोड़ी बचत",
      "আগে দরকার, তারপর একটু সঞ্চয়",
      "आधी गरज, मग थोडी बचत",
    ),
    line: t(
      "A short lesson on what to buy, what can wait and what to keep.",
      "क्या लेना है, क्या रुक सकता है और कितना बचाना है। एक छोटा पाठ।",
      "কী কিনবেন, কী পরে হলেও চলে, কতটা রাখবেন। একটি ছোট পাঠ।",
    ),
    art: "pot",
    cloth: "forest",
    ...lesson("saving"),
  },
  payments: {
    title: w(
      "Pay safely by phone",
      "फोन से सुरक्षित पैसे दें",
      "ফোনে নিরাপদে টাকা দিন",
      "फोनवरून सुरक्षित पैसे द्या",
    ),
    line: t(
      "Your PIN sends money. You never need it to receive money.",
      "PIN से पैसे जाते हैं। पैसे पाने के लिए PIN कभी नहीं लगता।",
      "PIN দিলে টাকা চলে যায়। টাকা পেতে PIN কখনও লাগে না।",
    ),
    art: "phone",
    cloth: "indigo",
    ...lesson("payments"),
  },
  fraud: {
    title: w(
      "Spot a trick before you pay",
      "पैसे देने से पहले ठगी पहचानें",
      "টাকা দেওয়ার আগে প্রতারণা চিনুন",
      "पैसे देण्याआधी फसवणूक ओळखा",
    ),
    line: t(
      "Strange message or payment request? Stop, and ask someone you trust.",
      "अजीब संदेश या पैसे की माँग? रुकें और किसी भरोसेमंद बड़े से पूछें।",
      "অচেনা মেসেজ বা টাকার অনুরোধ? থামুন, বিশ্বাসী কাউকে জিজ্ঞেস করুন।",
    ),
    art: "shield",
    cloth: "maroon",
    ...lesson("fraud"),
  },
  protection: {
    title: w(
      "Plan for hard days",
      "मुश्किल दिनों की तैयारी",
      "কঠিন দিনের প্রস্তুতি",
      "कठीण दिवसांची तयारी",
    ),
    line: t(
      "How insurance and an emergency fund protect a home.",
      "बीमा और मुश्किल समय की बचत घर को कैसे बचाती है।",
      "বিমা আর বিপদের সঞ্চয় কীভাবে সংসার বাঁচায়।",
    ),
    art: "umbrella",
    cloth: "indigo",
    ...lesson("protection"),
  },
  "how-schemes-work": {
    title: w(
      "How government schemes work",
      "सरकारी योजनाएँ कैसे चलती हैं",
      "সরকারি প্রকল্প কীভাবে চলে",
      "सरकारी योजना कशा चालतात",
    ),
    line: t(
      "Who gives the money, what they ask for and where to go.",
      "पैसा कौन देता है, क्या माँगते हैं और कहाँ जाना है।",
      "টাকা কে দেয়, কী চায়, কোথায় যেতে হয়।",
    ),
    art: "book",
    cloth: "forest",
    ...lesson("schemes"),
  },
  planner: {
    title: w(
      "Plan this month’s money",
      "इस महीने के पैसों की योजना",
      "এই মাসের টাকার হিসেব",
      "या महिन्याच्या पैशांचं नियोजन",
    ),
    line: t(
      "Write what comes in and what goes out. See what you can keep.",
      "क्या आता है, क्या जाता है लिखें। देखें कितना बच सकता है।",
      "কত আসে, কত যায় লিখুন। কতটা রাখা যায় দেখুন।",
    ),
    art: "purse",
    cloth: "brick",
    to: "/planner",
  },
  glossary: {
    title: w("Money words made easy", "पैसों के आसान शब्द", "টাকার সহজ শব্দ", "पैशांचे सोपे शब्द"),
    line: t(
      "Interest, KYC, nominee: what each one means.",
      "ब्याज, KYC, नॉमिनी: किसका क्या मतलब है।",
      "সুদ, KYC, নমিনি: কোনটার মানে কী।",
    ),
    art: "book",
    cloth: "brick",
    to: "/glossary",
  },
  schemes: {
    title: w(
      "Find schemes for your home",
      "अपने घर के लिए योजना खोजें",
      "আপনার বাড়ির জন্য প্রকল্প খুঁজুন",
      "तुमच्या घरासाठी योजना शोधा",
    ),
    line: t(
      "A few easy questions, then a list to check with the office.",
      "कुछ आसान सवाल, फिर एक सूची जिसे दफ्तर में पक्का करें।",
      "কয়েকটি সহজ প্রশ্ন, তারপর একটি তালিকা। অফিসে গিয়ে মিলিয়ে নিন।",
    ),
    art: "house",
    cloth: "forest",
    to: "/schemes",
    search: { find: true },
  },
  pension: {
    title: w("Pension information", "पेंशन की जानकारी", "পেনশনের খবর", "पेन्शनची माहिती"),
    line: t(
      "What pensions there are, which papers they ask for and where to go.",
      "कौन सी पेंशन हैं, कौन से कागज लगते हैं और कहाँ जाना है।",
      "কী কী পেনশন আছে, কোন কাগজ লাগে, কোথায় যেতে হয়।",
    ),
    art: "sun",
    cloth: "brick",
    to: "/schemes",
    search: { kind: "Pension" },
  },
  study: {
    title: w("Money for study", "पढ़ाई के लिए मदद", "পড়াশোনার টাকা", "शिक्षणासाठी मदत"),
    line: t(
      "Schemes for school, college and training.",
      "स्कूल, कॉलेज और ट्रेनिंग की योजनाएँ।",
      "স্কুল, কলেজ আর ট্রেনিংয়ের প্রকল্প।",
    ),
    art: "book",
    cloth: "indigo",
    to: "/schemes",
    search: { kind: "Students and young people" },
  },
  health: {
    title: w(
      "Help with hospital bills",
      "अस्पताल के खर्च में मदद",
      "হাসপাতালের খরচে সাহায্য",
      "दवाखान्याच्या खर्चात मदत",
    ),
    line: t(
      "Health cover schemes and the card they ask for.",
      "इलाज की योजनाएँ और उनका कार्ड।",
      "চিকিৎসার প্রকল্প আর তার কার্ড।",
    ),
    art: "heart",
    cloth: "maroon",
    to: "/schemes",
    search: { kind: "Health" },
  },
  "job-scam": {
    title: w(
      "Is that job offer real?",
      "नौकरी का वह बुलावा सच्चा है?",
      "চাকরির ডাকটা কি আসল?",
      "ती नोकरीची ऑफर खरी आहे का?",
    ),
    line: t(
      "A story about a job that asked for a deposit first.",
      "ऐसी नौकरी की कहानी जिसने पहले जमा पैसे माँगे।",
      "এমন এক চাকরির গল্প, যেখানে আগে জমা টাকা চেয়েছিল।",
    ),
    art: "phone",
    cloth: "maroon",
    to: "/scams",
    hash: "fake-job",
  },
  "police-scam": {
    title: w(
      "The false policeman on video",
      "वीडियो पर नकली पुलिस",
      "ভিডিয়োতে নকল পুলিশ",
      "व्हिडिओवरचा खोटा पोलीस",
    ),
    line: t(
      "A story about a call that frightens people out of their savings.",
      "डराकर बचत छीनने वाले फोन की कहानी।",
      "ভয় দেখিয়ে সঞ্চয় কেড়ে নেওয়া এক ফোনের গল্প।",
    ),
    art: "phone",
    cloth: "maroon",
    to: "/scams",
    hash: "video-police",
  },
  papers: {
    title: w(
      "Get your papers ready",
      "अपने कागज तैयार करें",
      "কাগজ গুছিয়ে রাখুন",
      "कागदपत्रं तयार ठेवा",
    ),
    line: t(
      "Tick papers off one by one, then see where to submit them.",
      "एक-एक कागज पर निशान लगाएँ, फिर देखें कहाँ जमा करना है।",
      "একটি একটি করে কাগজে টিক দিন, তারপর দেখুন কোথায় জমা দেবেন।",
    ),
    art: "papers",
    cloth: "indigo",
    to: "/apply",
  },
  workshops: {
    title: w(
      "Learn together, in person",
      "साथ बैठकर सीखें",
      "একসঙ্গে বসে শিখুন",
      "एकत्र बसून शिका",
    ),
    line: t(
      "Free workshops where you can ask your own questions.",
      "मुफ्त कार्यशाला, जहाँ अपने सवाल पूछ सकते हैं।",
      "বিনামূল্যের কর্মশালা, নিজের প্রশ্ন করতে পারবেন।",
    ),
    art: "lotus",
    cloth: "forest",
    to: "/workshops",
  },
};

export const INTERESTS = ["basics", "schemes", "apply", "savings", "scams", "workshops"] as const;
export type Interest = (typeof INTERESTS)[number];
export const isInterest = (v: unknown): v is Interest =>
  (INTERESTS as readonly unknown[]).includes(v);
export const INTEREST: Record<Interest, { label: Tri; topics: TopicId[] }> = {
  basics: {
    label: t("Money basics", "पैसों की शुरुआती बातें", "টাকার গোড়ার কথা"),
    topics: ["saving", "glossary"],
  },
  schemes: {
    label: t("Finding schemes", "योजना खोजना", "প্রকল্প খোঁজা"),
    topics: ["schemes", "how-schemes-work"],
  },
  apply: {
    label: t("Getting papers ready", "कागज तैयार करना", "কাগজ গোছানো"),
    topics: ["papers"],
  },
  savings: { label: t("Saving money", "पैसे बचाना", "টাকা জমানো"), topics: ["planner", "saving"] },
  scams: {
    label: t("Spotting scams", "ठगी पहचानना", "প্রতারণা চেনা"),
    topics: ["fraud", "payments"],
  },
  workshops: { label: t("Workshops", "कार्यशाला", "কর্মশালা"), topics: ["workshops"] },
};

const GENERAL: TopicId[] = ["schemes", "saving", "fraud", "papers", "payments", "workshops"];
const FOR_AGE: Record<AgeGroup, TopicId[]> = {
  "13-17": ["saving", "payments", "fraud", "study", "glossary"],
  "18-24": ["planner", "job-scam", "study", "papers", "payments", "saving"],
  "25-39": ["planner", "schemes", "papers", "protection", "workshops", "saving"],
  "40-59": ["pension", "protection", "fraud", "schemes", "papers", "health"],
  "60-plus": ["pension", "police-scam", "health", "papers", "payments", "fraud"],
  unspecified: GENERAL,
};

export type Suggestion = { id: TopicId; because: Interest | "age" | "general" };
/**
 * Topics in the order to show them, each with the reason. What someone asks for comes before what their age
 * suggests, and general topics fill the end. Lessons already finished go last.
 */
export function getRecommendedTopics(
  age: AgeGroup | null,
  interests: readonly Interest[] = [],
  completed: readonly string[] = [],
): Suggestion[] {
  const seen = new Set<TopicId>();
  const out: Suggestion[] = [];
  const add = (ids: TopicId[], because: Suggestion["because"]) => {
    for (const id of ids) {
      if (seen.has(id)) continue;
      seen.add(id);
      out.push({ id, because });
    }
  };
  // One topic from each interest first, so a second choice is not buried under the first.
  for (const i of interests) add(INTEREST[i].topics.slice(0, 1), i);
  for (const i of interests) add(INTEREST[i].topics, i);
  if (age && age !== "unspecified") add(FOR_AGE[age], "age");
  add(GENERAL, "general");
  const done = (x: Suggestion) => {
    const id = TOPICS[x.id].lesson;
    return id !== undefined && completed.includes(id);
  };
  return [...out.filter((x) => !done(x)), ...out.filter(done)];
}

/** Lesson ids in the order that suits this visitor. Empty when nothing was chosen. */
export function lessonOrder(age: AgeGroup | null, interests: readonly Interest[] = []): string[] {
  return getRecommendedTopics(age, interests).flatMap(({ id, because }) => {
    const l = TOPICS[id].lesson;
    return l && because !== "general" ? [l] : [];
  });
}

/** Order of the larger parts of Home. Every part is always there. */
export type HomePart = "family" | "changes" | "scam" | "jar" | "lessons";
const PARTS: Record<AgeGroup, HomePart[]> = {
  "13-17": ["scam", "jar", "lessons", "family", "changes"],
  "18-24": ["jar", "scam", "family", "lessons", "changes"],
  "25-39": ["family", "changes", "jar", "scam", "lessons"],
  "40-59": ["family", "changes", "scam", "jar", "lessons"],
  "60-plus": ["changes", "scam", "family", "jar", "lessons"],
  unspecified: ["family", "changes", "scam", "jar", "lessons"],
};
export const homeParts = (age: AgeGroup | null) => PARTS[age ?? "unspecified"];

export const FOR_YOU = {
  title: t("Start here", "यहाँ से शुरू करें", "এখান থেকে শুরু করুন"),
  because: {
    "13-17": t(
      "Suggested because you chose 13 to 17 years. Ask a parent, teacher or another adult you trust before you pay or share anything.",
      "यह इसलिए क्योंकि आपने 13 से 17 साल चुना। पैसे देने या कुछ बताने से पहले माता-पिता, शिक्षक या किसी भरोसेमंद बड़े से पूछें।",
      "আপনি ১৩ থেকে ১৭ বছর বেছেছেন, তাই এগুলি আগে। টাকা দেওয়া বা কিছু জানানোর আগে মা-বাবা, শিক্ষক বা বিশ্বাসী বড় কাউকে জিজ্ঞেস করুন।",
    ),
    "18-24": t(
      "Suggested because you chose 18 to 24 years.",
      "यह इसलिए क्योंकि आपने 18 से 24 साल चुना।",
      "আপনি ১৮ থেকে ২৪ বছর বেছেছেন, তাই এগুলি আগে।",
    ),
    "25-39": t(
      "Suggested because you chose 25 to 39 years.",
      "यह इसलिए क्योंकि आपने 25 से 39 साल चुना।",
      "আপনি ২৫ থেকে ৩৯ বছর বেছেছেন, তাই এগুলি আগে।",
    ),
    "40-59": t(
      "Suggested because you chose 40 to 59 years.",
      "यह इसलिए क्योंकि आपने 40 से 59 साल चुना।",
      "আপনি ৪০ থেকে ৫৯ বছর বেছেছেন, তাই এগুলি আগে।",
    ),
    "60-plus": t(
      "Suggested because you chose 60 years and above.",
      "यह इसलिए क्योंकि आपने 60 साल और ऊपर चुना।",
      "আপনি ৬০ বছর ও তার বেশি বেছেছেন, তাই এগুলি আগে।",
    ),
    unspecified: t(
      "Good places to start for anyone.",
      "किसी के लिए भी अच्छी शुरुआत।",
      "যে কেউ এগুলি দিয়ে শুরু করতে পারেন।",
    ),
  } satisfies Record<AgeGroup, Tri>,
  asked: t("You asked for this", "आपने यह माँगा", "আপনি এটি চেয়েছেন"),
  want: t("What do you want help with?", "आपको किस काम में मदद चाहिए?", "কোন কাজে সাহায্য চান?"),
  wantNote: t(
    "Tap any. The pictures above change at once.",
    "कोई भी छुएँ। ऊपर की तस्वीरें तुरंत बदलेंगी।",
    "যেকোনওটি ছুঁয়ে দিন। উপরের ছবি সঙ্গে সঙ্গে বদলাবে।",
  ),
  change: t("Change age group", "आयु समूह बदलें", "বয়সের দল বদলান"),
  biggerAsk: t(
    "Would larger words be easier to read?",
    "क्या बड़े अक्षर पढ़ने में आसान होंगे?",
    "অক্ষর বড় হলে কি পড়তে সুবিধা হবে?",
  ),
  biggerYes: t("Yes, make them larger", "हाँ, बड़े करें", "হ্যাঁ, বড় করুন"),
};

export const PREFS_TEXT = {
  age: t("Age group", "आयु समूह", "বয়সের দল"),
  ageNote: t(
    "Only changes what comes first. It never decides which schemes you can get, and it stays on this phone.",
    "इससे सिर्फ यह बदलता है कि पहले क्या दिखे। कौन सी योजना मिलेगी, यह इससे तय नहीं होता। यह इसी फोन में रहता है।",
    "এতে শুধু কোনটা আগে দেখাবে তা বদলায়। কোন প্রকল্প পাবেন, তা এতে ঠিক হয় না। এটি এই ফোনেই থাকে।",
  ),
  size: t("Size of words", "अक्षरों का आकार", "অক্ষরের মাপ"),
  sizes: [
    t("Standard", "सामान्य", "সাধারণ"),
    t("Large", "बड़ा", "বড়"),
    t("Extra large", "बहुत बड़ा", "খুব বড়"),
  ],
  reset: t("Reset my choices", "मेरे चुनाव हटाएँ", "আমার বাছাই মুছুন"),
  resetNote: t(
    "Clears language, age group, interests, colours, word size and sound, then asks again. Your lessons, saved schemes and papers stay.",
    "भाषा, आयु समूह, पसंद, रंग, अक्षरों का आकार और आवाज़ हटेंगे, फिर दोबारा पूछा जाएगा। पाठ, सहेजी योजनाएँ और कागज बने रहेंगे।",
    "ভাষা, বয়সের দল, পছন্দ, রং, অক্ষরের মাপ আর আওয়াজ মুছে আবার জিজ্ঞেস করা হবে। পাঠ, রাখা প্রকল্প আর কাগজ থেকে যাবে।",
  ),
};
