import { rankSchemes, type DbScheme, type FinderAnswers } from "./apply";
import type { Tri } from "./i18n";

const s = (en: string, hi: string, bn: string): Tri => ({ en, hi, bn });

/** Everyone a visitor can tap on Home. Ages are starting points and can be changed. */
export type MemberId = "grandmother" | "grandfather" | "mother" | "father" | "daughter" | "son";
export type Member = {
  id: MemberId;
  label: Tri;
  age: number;
  min: number;
  max: number;
  gender: "female" | "male";
  student: boolean;
};
export const MEMBERS: Member[] = [
  {
    id: "grandmother",
    label: s("Grandma", "दादी", "ঠাকুমা"),
    age: 66,
    min: 50,
    max: 110,
    gender: "female",
    student: false,
  },
  {
    id: "grandfather",
    label: s("Grandpa", "दादा", "ঠাকুরদা"),
    age: 70,
    min: 50,
    max: 110,
    gender: "male",
    student: false,
  },
  {
    id: "mother",
    label: s("Mother", "माँ", "মা"),
    age: 42,
    min: 18,
    max: 80,
    gender: "female",
    student: false,
  },
  {
    id: "father",
    label: s("Father", "पिता", "বাবা"),
    age: 46,
    min: 18,
    max: 80,
    gender: "male",
    student: false,
  },
  {
    id: "daughter",
    label: s("Daughter", "बेटी", "মেয়ে"),
    age: 15,
    min: 1,
    max: 40,
    gender: "female",
    student: true,
  },
  {
    id: "son",
    label: s("Son", "बेटा", "ছেলে"),
    age: 12,
    min: 1,
    max: 40,
    gender: "male",
    student: true,
  },
];

export type Family = {
  ages: Partial<Record<MemberId, number>>;
  income: FinderAnswers["income"];
  widow: boolean;
};
export type FamilyMatch = { scheme: DbScheme; members: MemberId[]; score: number };

/** Schemes worth a look for the chosen people, most specific first. Uses the same rules as the full finder. */
export function matchFamily(catalog: DbScheme[], family: Family): FamilyMatch[] {
  const found = new Map<string, FamilyMatch>();
  const widow: MemberId | null = !family.widow
    ? null
    : family.ages.grandmother !== undefined
      ? "grandmother"
      : "mother";
  for (const m of MEMBERS) {
    const age = family.ages[m.id];
    if (age === undefined) continue;
    const answers: FinderAnswers = {
      age,
      gender: m.gender,
      inWestBengal: true,
      student: m.student && age >= 5 && age <= 30,
      widow: m.id === widow,
      income: family.income,
      bank: true,
    };
    for (const match of rankSchemes(catalog, answers)) {
      // Camps are a place to apply, not a benefit. They are mentioned separately.
      if (match.scheme.id === "duare-sarkar") continue;
      // Rupashree helps with a daughter's marriage, so it is not for a mother or grandmother.
      if (match.scheme.id === "rupashree" && m.id !== "daughter") continue;
      // Aikyashree is only for minority communities, which we do not ask about, so it never leads the list.
      if (match.scheme.id === "aikyashree") match.score = 1;
      const old = found.get(match.scheme.id);
      if (old) {
        old.members.push(m.id);
        old.score = Math.max(old.score, match.score);
      } else
        found.set(match.scheme.id, { scheme: match.scheme, members: [m.id], score: match.score });
    }
  }
  return [...found.values()].sort(
    (a, b) =>
      b.score - a.score ||
      a.members.length - b.members.length ||
      a.scheme.sort_order - b.scheme.sort_order,
  );
}

/** Example messages. The wording and names are invented. */
export type Message = { id: string; from: Tri; text: Tri; scam: boolean; why: Tri };
export const MESSAGES: Message[] = [
  {
    id: "kyc",
    scam: true,
    from: s("SMS from an unknown number", "अनजान नंबर से SMS", "অচেনা নম্বর থেকে SMS"),
    text: s(
      "Your bank account will close tonight. Tap this link and update your KYC now.",
      "आपका बैंक खाता आज रात बंद हो जाएगा। इस लिंक को दबाकर अभी KYC अपडेट करें।",
      "আজ রাতে আপনার ব্যাঙ্ক অ্যাকাউন্ট বন্ধ হয়ে যাবে। এই লিঙ্কে টিপে এখনই KYC আপডেট করুন।",
    ),
    why: s(
      "Hurry plus a link is the trick. Do not tap. Go to your branch or call the number on your passbook.",
      "जल्दी और लिंक, यही चाल है। न दबाएँ। अपनी शाखा जाएँ या पासबुक पर लिखे नंबर पर फोन करें।",
      "তাড়া আর লিঙ্ক, এটাই ফাঁদ। টিপবেন না। নিজের শাখায় যান বা পাসবইয়ে লেখা নম্বরে ফোন করুন।",
    ),
  },
  {
    id: "credit",
    scam: false,
    from: s("SMS from your bank", "आपके बैंक से SMS", "আপনার ব্যাঙ্ক থেকে SMS"),
    text: s(
      "₹1,000 has been credited to your account ending 12.",
      "आपके 12 पर खत्म होने वाले खाते में ₹1,000 जमा हुए।",
      "আপনার ১২ দিয়ে শেষ হওয়া অ্যাকাউন্টে ₹১,০০০ জমা হয়েছে।",
    ),
    why: s(
      "It asks for nothing, so there is nothing to lose by reading it. Check your passbook to be sure.",
      "यह कुछ माँगता नहीं, इसलिए पढ़ने में नुकसान नहीं। पक्का करने के लिए पासबुक देखें।",
      "এতে কিছু চাওয়া হয়নি, তাই পড়লে ক্ষতি নেই। নিশ্চিত হতে পাসবই দেখে নিন।",
    ),
  },
  {
    id: "refund",
    scam: true,
    from: s("Phone call", "फोन कॉल", "ফোন"),
    text: s(
      "You have a ₹2,000 refund. Enter your UPI PIN to receive it.",
      "आपका ₹2,000 का रिफंड है। पाने के लिए अपना UPI पिन डालें।",
      "আপনার ₹২,০০০ ফেরত আছে। পেতে হলে UPI পিন দিন।",
    ),
    why: s(
      "You never need a PIN to receive money. A PIN only sends money out.",
      "पैसे पाने के लिए पिन कभी नहीं लगता। पिन से सिर्फ पैसे जाते हैं।",
      "টাকা পেতে কখনও পিন লাগে না। পিন দিলে টাকা শুধু বেরিয়ে যায়।",
    ),
  },
  {
    id: "otp",
    scam: false,
    from: s("SMS after you asked for a code", "आपके कोड माँगने पर SMS", "আপনি কোড চাওয়ার পরে SMS"),
    text: s(
      "Your code is on its way to you. Do not share it with anyone.",
      "आपका कोड आपको भेजा जा रहा है। इसे किसी को न बताएँ।",
      "আপনার কোড আপনাকে পাঠানো হচ্ছে। এটি কাউকে জানাবেন না।",
    ),
    why: s(
      "Fine if you asked for it yourself. It turns into a scam when someone calls and asks you to read it out.",
      "आपने खुद माँगा हो तो ठीक है। कोई फोन करके कोड पढ़ने को कहे, तो वह ठगी है।",
      "নিজে চেয়ে থাকলে ঠিক আছে। কেউ ফোন করে কোডটি পড়ে শোনাতে বললে সেটি প্রতারণা।",
    ),
  },
  {
    id: "agent",
    scam: true,
    from: s("A man at your door", "दरवाज़े पर आया आदमी", "বাড়িতে আসা একজন লোক"),
    text: s(
      "Pay me ₹500 today and your pension will be approved this week.",
      "आज मुझे ₹500 दीजिए, इसी हफ्ते आपकी पेंशन मंज़ूर हो जाएगी।",
      "আজ আমাকে ₹৫০০ দিন, এই সপ্তাহেই আপনার ভাতা মঞ্জুর হয়ে যাবে।",
    ),
    why: s(
      "Nobody can sell an approval. Apply yourself at the office or a camp, and take a receipt.",
      "मंज़ूरी कोई बेच नहीं सकता। दफ्तर या शिविर में खुद आवेदन करें और रसीद लें।",
      "অনুমোদন কেউ বিক্রি করতে পারে না। অফিসে বা শিবিরে নিজে আবেদন করুন, রসিদ নিন।",
    ),
  },
];

export const HOME = {
  title: s(
    "Which government schemes could help your family?",
    "कौन सी सरकारी योजनाएँ आपके परिवार के काम आ सकती हैं?",
    "কোন সরকারি প্রকল্প আপনার পরিবারের কাজে লাগতে পারে?",
  ),
  tap: s(
    "Tap everyone who lives at home. No name or Aadhaar needed.",
    "घर में जो-जो रहते हैं, उन्हें दबाएँ। नाम या आधार नहीं चाहिए।",
    "বাড়িতে যাঁরা থাকেন, তাঁদের টিপুন। নাম বা আধার লাগবে না।",
  ),
  income: s("Family income in a month", "परिवार की महीने की कमाई", "পরিবারের মাসিক আয়"),
  widow: s("One of the women is a widow", "घर में कोई विधवा हैं", "বাড়িতে কেউ বিধবা"),
  younger: s("One year younger", "एक साल कम", "এক বছর কম"),
  older: s("One year older", "एक साल ज़्यादा", "এক বছর বেশি"),
  worth: s("{n} schemes worth checking", "{n} योजनाएँ देखने लायक", "{n}টি প্রকল্প দেখে নিন"),
  nobody: s(
    "Tap someone to begin.",
    "शुरू करने के लिए किसी को दबाएँ।",
    "শুরু করতে কারও ছবিতে টিপুন।",
  ),
  seeAll: s("See all schemes", "सभी योजनाएँ देखें", "সব প্রকল্প দেখুন"),
  scamTitle: s("Real or a scam?", "असली या ठगी?", "আসল, না প্রতারণা?"),
  scamLead: s(
    "Five messages. Decide what you would do.",
    "पाँच संदेश। सोचिए आप क्या करेंगे।",
    "পাঁচটি বার্তা। ভেবে দেখুন আপনি কী করতেন।",
  ),
  safe: s("Looks fine", "ठीक लगता है", "ঠিক মনে হচ্ছে"),
  scam: s("It’s a scam", "यह ठगी है", "এটি প্রতারণা"),
  right: s("Yes, you got it.", "हाँ, सही पहचाना।", "হ্যাঁ, ঠিক ধরেছেন।"),
  wrong: s("Careful with this one.", "इसमें सावधान रहें।", "এটিতে সাবধান।"),
  nextOne: s("Next message", "अगला संदेश", "পরের বার্তা"),
  score: s(
    "You judged {n} of {total} correctly",
    "आपने {total} में से {n} सही पहचाने",
    "{total}টির মধ্যে {n}টি ঠিক ধরেছেন",
  ),
  playAgain: s("Try them again", "फिर से खेलें", "আবার দেখুন"),
  learnMore: s("How these scams work", "ये ठगी कैसे होती है", "এই প্রতারণা কীভাবে হয়"),
  saveTitle: s(
    "What if you kept a little aside each week?",
    "हर हफ्ते थोड़ा अलग रखें तो?",
    "প্রতি সপ্তাহে একটু করে সরিয়ে রাখলে?",
  ),
  perWeek: s("Each week", "हर हफ्ते", "প্রতি সপ্তাহে"),
  inYear: s("After one year", "एक साल बाद", "এক বছর পরে"),
  noInterest: s(
    "Before any interest. Pay for food, rent and medicine first.",
    "ब्याज के बिना। पहले खाना, किराया और दवा का खर्च करें।",
    "সুদ ছাড়া হিসাব। আগে খাবার, ভাড়া আর ওষুধের খরচ মেটান।",
  ),
  saveLesson: s("Read: saving and budgeting", "पढ़ें: बचत और बजट", "পড়ুন: সঞ্চয় ও বাজেট"),
  lessonsTitle: s("Five short lessons", "पाँच छोटे पाठ", "পাঁচটি ছোট পাঠ"),
  peopleTitle: s(
    "Run by students in Kolkata",
    "कोलकाता के छात्र चलाते हैं",
    "চালায় কলকাতার ছাত্রছাত্রীরা",
  ),
  peopleBody: s(
    "We are volunteers. We teach free workshops, answer calls and write these pages.",
    "हम स्वयंसेवक हैं। मुफ्त कार्यशालाएँ लेते हैं, फोन पर मदद करते हैं और ये पन्ने लिखते हैं।",
    "আমরা স্বেচ্ছাসেবক। বিনামূল্যে কর্মশালা করি, ফোনে সাহায্য করি, আর এই পাতাগুলি লিখি।",
  ),
  joinWorkshop: s("Come to a workshop", "कार्यशाला में आएँ", "কর্মশালায় আসুন"),
  meetTeam: s("Meet the team", "टीम से मिलें", "দলের সঙ্গে পরিচয়"),
  bigger: s("Larger text", "बड़े अक्षर", "বড় লেখা"),
} satisfies Record<string, Tri>;
