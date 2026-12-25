import type { Tri } from "./i18n";

/** Words, quick checks and the planner. New Hindi and Bengali here need a native-speaker check. */
const s = (en: string, hi: string, bn: string): Tri => ({ en, hi, bn });

export type Term = { id: string; word: Tri; means: Tri };
const t = (id: string, word: Tri, means: Tri): Term => ({ id, word, means });
export const GLOSSARY: Term[] = [
  t(
    "aadhaar-seeding",
    s("Aadhaar-linked account", "आधार से जुड़ा खाता", "আধার-যুক্ত অ্যাকাউন্ট"),
    s(
      "A bank account your Aadhaar is linked to. Many government payments go only to this account.",
      "वह बैंक खाता जिससे आपका आधार जुड़ा है। कई सरकारी पैसे सिर्फ इसी खाते में आते हैं।",
      "যে ব্যাঙ্ক অ্যাকাউন্টের সঙ্গে আপনার আধার যুক্ত। অনেক সরকারি টাকা শুধু এই অ্যাকাউন্টেই আসে।",
    ),
  ),
  t(
    "auto-debit",
    s("Auto-debit", "ऑटो-डेबिट", "অটো-ডেবিট"),
    s(
      "Money that leaves your account by itself on a set date. Keep enough balance on that day.",
      "तय तारीख पर खाते से अपने आप कटने वाला पैसा। उस दिन खाते में रकम रखें।",
      "নির্দিষ্ট দিনে অ্যাকাউন্ট থেকে নিজে থেকেই যে টাকা কাটে। সেই দিন টাকা রাখুন।",
    ),
  ),
  t(
    "bank-mitra",
    s("Bank mitra", "बैंक मित्र", "ব্যাঙ্ক মিত্র"),
    s(
      "A person the bank appoints to do small deposits and withdrawals near your home. Ask for a printed slip.",
      "बैंक का नियुक्त व्यक्ति जो घर के पास छोटी जमा-निकासी करता है। छपी हुई पर्ची माँगें।",
      "ব্যাঙ্কের নিযুক্ত লোক, যিনি বাড়ির কাছে অল্প টাকা জমা নেন ও দেন। ছাপা স্লিপ চেয়ে নিন।",
    ),
  ),
  t(
    "budget",
    s("Budget", "बजट", "বাজেট"),
    s(
      "A plan for the month written before you spend. It says what must be paid and what is left.",
      "खर्च से पहले लिखा महीने का हिसाब। इसमें ज़रूरी खर्च और बचा पैसा दिखता है।",
      "খরচের আগে লেখা মাসের হিসাব। কী দিতেই হবে আর কত থাকবে, তা এতে থাকে।",
    ),
  ),
  t(
    "cibil",
    s("Credit score", "क्रेडिट स्कोर", "ক্রেডিট স্কোর"),
    s(
      "A number lenders look at to see how you repaid earlier loans. Paying on time keeps it healthy.",
      "एक अंक जिससे कर्ज देने वाले देखते हैं कि आपने पुराने कर्ज कैसे चुकाए। समय पर चुकाने से यह अच्छा रहता है।",
      "একটি সংখ্যা, যা দেখে ঋণদাতা বোঝেন আগের ঋণ কেমন শোধ করেছেন। সময়ে শোধ করলে এটি ভালো থাকে।",
    ),
  ),
  t(
    "collect",
    s("Collect request", "कलेक्ट रिक्वेस्ट", "কালেক্ট রিকোয়েস্ট"),
    s(
      "A UPI message in which someone asks you for money. If you enter your PIN, your money goes out.",
      "UPI संदेश जिसमें कोई आपसे पैसे माँगता है। पिन डालते ही आपका पैसा चला जाता है।",
      "UPI বার্তা, যাতে কেউ আপনার কাছে টাকা চায়। পিন দিলেই আপনার টাকা চলে যায়।",
    ),
  ),
  t(
    "dbt",
    s("DBT", "DBT", "DBT"),
    s(
      "Direct Benefit Transfer. The government sends the money straight to your bank account, with nobody in between.",
      "डायरेक्ट बेनिफिट ट्रांसफर। सरकार पैसा सीधे आपके बैंक खाते में भेजती है, बीच में कोई नहीं।",
      "ডিরেক্ট বেনিফিট ট্রান্সফার। সরকার সরাসরি আপনার ব্যাঙ্ক অ্যাকাউন্টে টাকা পাঠায়, মাঝে কেউ থাকে না।",
    ),
  ),
  t(
    "emi",
    s("EMI", "EMI", "EMI"),
    s(
      "The fixed amount you pay back every month on a loan. Add up all the months to see the full cost.",
      "कर्ज पर हर महीने चुकाई जाने वाली तय रकम। पूरा खर्च जानने के लिए सभी महीनों को जोड़ें।",
      "ঋণে প্রতি মাসে যে নির্দিষ্ট টাকা শোধ করেন। মোট খরচ জানতে সব মাস যোগ করুন।",
    ),
  ),
  t(
    "emergency",
    s("Emergency money", "आपात बचत", "জরুরি সঞ্চয়"),
    s(
      "Money kept only for illness, lost work or a broken roof. Start with one week of expenses.",
      "सिर्फ बीमारी, काम छूटने या छत टूटने जैसी मुसीबत के लिए रखा पैसा। एक हफ्ते के खर्च से शुरू करें।",
      "শুধু অসুখ, কাজ চলে যাওয়া বা ঘর সারানোর মতো বিপদের জন্য রাখা টাকা। এক সপ্তাহের খরচ দিয়ে শুরু করুন।",
    ),
  ),
  t(
    "fd",
    s("Fixed deposit", "फिक्स्ड डिपॉज़िट", "ফিক্সড ডিপোজিট"),
    s(
      "Money you leave in the bank for a fixed time at a fixed interest rate. Taking it out early can cost you.",
      "तय समय और तय ब्याज पर बैंक में रखा पैसा। पहले निकालने पर नुकसान हो सकता है।",
      "নির্দিষ্ট সময় ও নির্দিষ্ট সুদে ব্যাঙ্কে রাখা টাকা। আগে তুললে ক্ষতি হতে পারে।",
    ),
  ),
  t(
    "interest",
    s("Interest", "ब्याज", "সুদ"),
    s(
      "The price of money. The bank pays it to you on savings, and you pay it on a loan.",
      "पैसे की कीमत। बचत पर बैंक आपको देता है, कर्ज पर आप देते हैं।",
      "টাকার দাম। সঞ্চয়ে ব্যাঙ্ক আপনাকে দেয়, ঋণে আপনি দেন।",
    ),
  ),
  t(
    "kyc",
    s("KYC", "KYC", "KYC"),
    s(
      "Know Your Customer. The bank checks who you are. Do it at the branch, never through a link in a message.",
      "नो योर कस्टमर। बैंक आपकी पहचान जाँचता है। शाखा में ही करें, संदेश के लिंक से कभी नहीं।",
      "নো ইয়োর কাস্টমার। ব্যাঙ্ক আপনার পরিচয় যাচাই করে। শাখাতেই করুন, বার্তার লিঙ্কে কখনও নয়।",
    ),
  ),
  t(
    "micro",
    s("Self-help group", "स्वयं सहायता समूह", "স্বনির্ভর গোষ্ঠী"),
    s(
      "A small group, often of women, who save together and lend to each other. Keep the group’s book up to date.",
      "एक छोटा समूह, अक्सर महिलाओं का, जो साथ बचत करता और एक-दूसरे को उधार देता है। समूह की बही पूरी रखें।",
      "ছোট একটি দল, সাধারণত মহিলাদের, যাঁরা একসঙ্গে সঞ্চয় করেন ও একে অপরকে ধার দেন। দলের খাতা ঠিক রাখুন।",
    ),
  ),
  t(
    "nominee",
    s("Nominee", "नॉमिनी", "নমিনি"),
    s(
      "The person you name to receive the money if you die. Check the name on every account and policy.",
      "वह व्यक्ति जिसे आपके न रहने पर पैसा मिलेगा। हर खाते और पॉलिसी पर नाम जाँचें।",
      "আপনি না থাকলে যিনি টাকা পাবেন। প্রতিটি অ্যাকাউন্ট ও পলিসিতে নামটি দেখে নিন।",
    ),
  ),
  t(
    "otp",
    s("OTP", "OTP", "OTP"),
    s(
      "A one-time code sent to your phone. It works like a key, so nobody honest will ask you to read it out.",
      "फोन पर आने वाला एक बार का कोड। यह चाबी जैसा है, इसलिए कोई सच्चा व्यक्ति इसे नहीं पूछेगा।",
      "ফোনে আসা একবারের কোড। এটি চাবির মতো, তাই সৎ কেউ এটি জানতে চাইবেন না।",
    ),
  ),
  t(
    "overdraft",
    s("Overdraft", "ओवरड्राफ्ट", "ওভারড্রাফ্ট"),
    s(
      "Taking out more than you have in the account. It is a loan, and you pay interest on it.",
      "खाते में जितना है उससे ज़्यादा निकालना। यह कर्ज है और इस पर ब्याज लगता है।",
      "অ্যাকাউন্টে যা আছে তার বেশি তোলা। এটি ঋণ, এতে সুদ দিতে হয়।",
    ),
  ),
  t(
    "passbook",
    s("Passbook", "पासबुक", "পাসবই"),
    s(
      "The bank’s record of your account. Print it every month and read each line.",
      "आपके खाते का बैंक का हिसाब। हर महीने छपवाएँ और हर लाइन पढ़ें।",
      "আপনার অ্যাকাউন্টের ব্যাঙ্কের হিসাব। প্রতি মাসে ছাপিয়ে প্রতিটি লাইন পড়ুন।",
    ),
  ),
  t(
    "pension",
    s("Pension", "पेंशन", "পেনশন"),
    s(
      "A regular income after you stop working, or for people who need support.",
      "काम छोड़ने के बाद या ज़रूरतमंद लोगों को नियमित मिलने वाला पैसा।",
      "কাজ ছাড়ার পরে, বা যাঁদের সাহায্য দরকার, তাঁদের নিয়মিত আয়।",
    ),
  ),
  t(
    "phishing",
    s("Phishing", "फिशिंग", "ফিশিং"),
    s(
      "A fake message or website made to look like your bank so that you give away your details.",
      "नकली संदेश या वेबसाइट जो बैंक जैसी दिखती है ताकि आप अपनी जानकारी दे दें।",
      "ব্যাঙ্কের মতো দেখতে নকল বার্তা বা ওয়েবসাইট, যাতে আপনি নিজের তথ্য দিয়ে দেন।",
    ),
  ),
  t(
    "premium",
    s("Premium", "प्रीमियम", "প্রিমিয়াম"),
    s(
      "The amount you pay to keep an insurance policy running. If you miss it, the cover can stop.",
      "बीमा चालू रखने के लिए दी जाने वाली रकम। न देने पर सुरक्षा रुक सकती है।",
      "বিমা চালু রাখতে যে টাকা দেন। না দিলে সুরক্ষা বন্ধ হতে পারে।",
    ),
  ),
  t(
    "rd",
    s("Recurring deposit", "आवर्ती जमा", "রেকারিং ডিপোজিট"),
    s(
      "The same amount saved every month for a fixed time. Good for school fees or a festival.",
      "तय समय तक हर महीने बराबर रकम की बचत। स्कूल फीस या त्योहार के लिए अच्छी।",
      "নির্দিষ্ট সময় ধরে প্রতি মাসে সমান টাকা সঞ্চয়। স্কুলের ফি বা উৎসবের জন্য ভালো।",
    ),
  ),
  t(
    "upi-pin",
    s("UPI PIN", "UPI पिन", "UPI পিন"),
    s(
      "The secret number that sends your money out. You never need it to receive money.",
      "वह गुप्त नंबर जिससे आपका पैसा जाता है। पैसे पाने के लिए यह कभी नहीं चाहिए।",
      "যে গোপন নম্বরে আপনার টাকা বেরিয়ে যায়। টাকা পেতে এটি কখনও লাগে না।",
    ),
  ),
];

export type Check = { q: Tri; options: Tri[]; answer: number; why: Tri };
/** One question at the end of each lesson, taken from the lesson's own text. */
export const LESSON_CHECKS: Record<string, Check> = {
  saving: {
    q: s(
      "Money comes in today. What comes first?",
      "आज पैसा आया। सबसे पहले क्या करें?",
      "আজ টাকা হাতে এল। আগে কী করবেন?",
    ),
    options: [
      s("Put a little aside", "थोड़ा अलग रखें", "একটু সরিয়ে রাখব"),
      s("Spend, then save what is left", "खर्च करें, बचे तो बचाएँ", "খরচ করে যা থাকে তা রাখব"),
    ],
    answer: 0,
    why: s(
      "Saving first works because later there is often nothing left.",
      "पहले बचाना काम करता है, क्योंकि बाद में अक्सर कुछ नहीं बचता।",
      "আগে সঞ্চয় করলে কাজ হয়, কারণ পরে প্রায়ই কিছু থাকে না।",
    ),
  },
  payments: {
    q: s(
      "Someone says: enter your UPI PIN to receive money. True?",
      "कोई कहे: पैसे पाने के लिए UPI पिन डालें। सही है?",
      "কেউ বলল: টাকা পেতে UPI পিন দিন। ঠিক কথা?",
    ),
    options: [s("Yes", "हाँ", "হ্যাঁ"), s("No", "नहीं", "না")],
    answer: 1,
    why: s(
      "A PIN only sends money out.",
      "पिन से सिर्फ पैसा जाता है।",
      "পিন দিলে টাকা শুধু বেরিয়ে যায়।",
    ),
  },
  fraud: {
    q: s(
      "A caller says your account closes in ten minutes. What do you do?",
      "फोन पर कोई कहे कि दस मिनट में खाता बंद होगा। आप क्या करेंगे?",
      "ফোনে কেউ বলল দশ মিনিটে অ্যাকাউন্ট বন্ধ হবে। কী করবেন?",
    ),
    options: [
      s("Hang up and check at the branch", "फोन काटकर शाखा में पूछें", "ফোন কেটে শাখায় জেনে নেব"),
      s(
        "Answer quickly to save the account",
        "खाता बचाने के लिए जल्दी जवाब दें",
        "অ্যাকাউন্ট বাঁচাতে তাড়াতাড়ি উত্তর দেব",
      ),
    ],
    answer: 0,
    why: s(
      "Hurry is the trick. A real bank gives you time.",
      "जल्दी ही चाल है। असली बैंक समय देता है।",
      "তাড়াটাই ফাঁদ। আসল ব্যাঙ্ক সময় দেয়।",
    ),
  },
  protection: {
    q: s(
      "Where should you write your ATM PIN?",
      "ATM पिन कहाँ लिखना चाहिए?",
      "ATM পিন কোথায় লিখবেন?",
    ),
    options: [
      s("On the card cover", "कार्ड के कवर पर", "কার্ডের খাপে"),
      s("Nowhere near the card", "कार्ड के पास कहीं नहीं", "কার্ডের কাছে কোথাও নয়"),
    ],
    answer: 1,
    why: s(
      "Anyone who finds both can take your money.",
      "जिसे दोनों मिल जाएँ वह पैसा निकाल सकता है।",
      "দুটোই যে পাবে, সে টাকা তুলে নিতে পারবে।",
    ),
  },
  schemes: {
    q: s(
      "An agent asks ₹500 to approve your form. What do you do?",
      "एजेंट फॉर्म मंज़ूर कराने के ₹500 माँगे। आप क्या करेंगे?",
      "এজেন্ট ফর্ম মঞ্জুর করাতে ₹৫০০ চাইল। কী করবেন?",
    ),
    options: [
      s("Pay, it saves time", "दे दें, समय बचेगा", "দিয়ে দেব, সময় বাঁচবে"),
      s("Refuse and apply myself", "मना करें और खुद आवेदन करें", "না বলব, নিজে আবেদন করব"),
    ],
    answer: 1,
    why: s(
      "Nobody can sell an approval. Applying is free.",
      "मंज़ूरी कोई बेच नहीं सकता। आवेदन मुफ्त है।",
      "অনুমোদন কেউ বেচতে পারে না। আবেদন করতে টাকা লাগে না।",
    ),
  },
};

export const PLAN = {
  title: s("Plan the month", "महीने का हिसाब", "মাসের হিসাব"),
  lead: s(
    "Put in your own numbers. Nothing is saved or sent.",
    "अपने नंबर डालें। कुछ भी सहेजा या भेजा नहीं जाता।",
    "নিজের হিসাব বসান। কিছুই রাখা বা পাঠানো হয় না।",
  ),
  income: s("Money coming in", "आने वाला पैसा", "হাতে আসা টাকা"),
  food: s("Food", "खाना", "খাবার"),
  home: s("Rent and electricity", "किराया और बिजली", "ভাড়া ও বিদ্যুৎ"),
  health: s("Medicine", "दवा", "ওষুধ"),
  school: s("School and travel", "स्कूल और आना-जाना", "স্কুল ও যাতায়াত"),
  loan: s("Loan payments", "कर्ज की किस्त", "ঋণের কিস্তি"),
  other: s("Everything else", "बाकी सब", "বাকি সব"),
  left: s("Left at the end of the month", "महीने के अंत में बचा", "মাসের শেষে থাকবে"),
  short: s("Short by", "इतना कम पड़ेगा", "এতটা কম পড়বে"),
  shortTip: s(
    "Spending is more than income. Look at the longest strip first.",
    "खर्च आमदनी से ज़्यादा है। पहले सबसे लंबी पट्टी देखें।",
    "খরচ আয়ের চেয়ে বেশি। আগে সবচেয়ে লম্বা ফিতেটি দেখুন।",
  ),
  leftTip: s(
    "Move part of this aside on the day money comes in.",
    "इसमें से कुछ पैसा आने के दिन ही अलग रखें।",
    "টাকা হাতে আসার দিনেই এর কিছুটা সরিয়ে রাখুন।",
  ),
  example: s(
    "Example numbers. Change them to yours.",
    "उदाहरण के नंबर हैं। अपने नंबर लिखें।",
    "উদাহরণের সংখ্যা। নিজেরটা বসান।",
  ),
  clear: s("Start from zero", "शून्य से शुरू करें", "শূন্য থেকে শুরু"),
  goalTitle: s("How long until I have it?", "कितने दिन में जुड़ जाएगा?", "কতদিনে জমবে?"),
  goal: s("What I need", "जितना चाहिए", "যত টাকা চাই"),
  have: s("What I have now", "अभी जितना है", "এখন যত আছে"),
  monthly: s(
    "What I can keep each month",
    "हर महीने जितना रख सकते हैं",
    "প্রতি মাসে যত রাখতে পারি",
  ),
  months: s("{n} months", "{n} महीने", "{n} মাস"),
  already: s("You already have enough", "आपके पास पहले से पूरा है", "আপনার কাছে আগেই যথেষ্ট আছে"),
  noMonthly: s(
    "Put in a monthly amount to see the time",
    "समय देखने के लिए महीने की रकम लिखें",
    "সময় দেখতে মাসের টাকা লিখুন",
  ),
  goalNote: s(
    "Assumes the same amount every month and no interest.",
    "हर महीने बराबर रकम और बिना ब्याज मानकर।",
    "প্রতি মাসে সমান টাকা, সুদ ছাড়া ধরে।",
  ),
  open: s("Plan your whole month", "पूरे महीने का हिसाब बनाएँ", "পুরো মাসের হিসাব করুন"),
} satisfies Record<string, Tri>;

export const LEARN = {
  glossary: s("Money words", "पैसे के शब्द", "টাকার শব্দ"),
  glossaryLead: s(
    "What the bank and the forms really mean.",
    "बैंक और फॉर्म के शब्दों का असली मतलब।",
    "ব্যাঙ্ক আর ফর্মের কথার আসল মানে।",
  ),
  searchWords: s("Search a word", "शब्द खोजें", "শব্দ খুঁজুন"),
  noWord: s("That word is not here yet.", "यह शब्द अभी यहाँ नहीं है।", "এই শব্দটি এখনও এখানে নেই।"),
  check: s("Check yourself", "खुद को परखें", "নিজেকে যাচাই করুন"),
  yesRight: s("That’s right.", "सही है।", "ঠিক।"),
  notThat: s("Not this one.", "यह नहीं।", "এটি নয়।"),
} satisfies Record<string, Tri>;

/** Months until a goal at a steady monthly amount, with no interest. Null when it can never be reached. */
export function monthsToGoal(goal: number, have: number, monthly: number): number | null {
  const gap = Math.max(0, goal - have);
  if (gap === 0) return 0;
  return monthly > 0 ? Math.ceil(gap / monthly) : null;
}
/** Reads what people type: digits in any of the three scripts, commas and spaces allowed. */
export function parseRupees(text: string): number {
  const digits = text
    .replace(/[০-৯]/g, (d) => String(d.charCodeAt(0) - 0x09e6))
    .replace(/[०-९]/g, (d) => String(d.charCodeAt(0) - 0x0966))
    .replace(/\D/g, "")
    .slice(0, 9);
  return digits ? Number(digits) : 0;
}
const LOCALE = { en: "en-IN", hi: "hi-IN-u-nu-latn", bn: "bn-IN" } as const;
export const rupees = (n: number, lang: keyof typeof LOCALE) =>
  `₹${Math.round(n).toLocaleString(LOCALE[lang])}`;
