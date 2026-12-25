import type { Lang } from "./i18n";
import type { L } from "./schemes";

export type Lesson = {
  id: string;
  orderIndex: number;
  emoji: string;
  icon?: LessonIconName;
  title: L<string>;
  summary: L<string>;
  body: L<string[]>;
};

export const ROTATION_START_DATE = { year: 2026, month: 10, day: 1 } as const;
export const CONTENT_STORAGE_KEY = "artha.content-cycles";
export const LAST_SEEN_CYCLE_KEY = "last_seen_cycle_id";
const SESSION_DATE_KEY = "artha.rotation-session-date";
export const CONTENT_UPDATED_EVENT = "artha-content-updated";

export const LESSON_ICONS = ["savings", "phone", "shield", "lock", "landmark"] as const;
export type LessonIconName = (typeof LESSON_ICONS)[number];

export const LESSONS: Lesson[] = [
  {
    id: "saving",
    orderIndex: 0,
    emoji: "🫙",
    icon: "savings",
    title: { en: "Saving & Budgeting", hi: "बचत और बजट", bn: "সঞ্চয় ও বাজেট" },
    summary: {
      en: "Build a small saving habit and make a simple plan for household money.",
      hi: "छोटी बचत की आदत बनाएँ और घर के पैसों का आसान हिसाब रखें।",
      bn: "অল্প অল্প সঞ্চয়ের অভ্যাস করুন এবং সংসারের টাকার সহজ হিসাব রাখুন।",
    },
    body: {
      en: [
        "Write down the money that comes in and the things you must pay for: food, rent, medicine, school and electricity.",
        "Keep aside ₹20 or ₹50 on the day money comes in. Save first, then spend what remains.",
        "Keep savings away from daily cash — in a bank account or a separate box.",
        "Check your plan once a week. Even ₹50 a week becomes about ₹2,600 in a year.",
      ],
      hi: [
        "घर में आने वाला पैसा और जरूरी खर्च लिखें: खाना, किराया, दवा, स्कूल और बिजली।",
        "पैसा आते ही ₹20 या ₹50 अलग रखें। पहले बचत करें, फिर बचा हुआ खर्च करें।",
        "बचत को रोज के पैसों से अलग रखें — बैंक खाते में या अलग डिब्बे में।",
        "हफ्ते में एक बार अपना हिसाब देखें। हफ्ते के ₹50 भी साल में करीब ₹2,600 बन जाते हैं।",
      ],
      bn: [
        "ঘরে কত টাকা আসে আর জরুরি খরচ কত, লিখুন: খাবার, ভাড়া, ওষুধ, স্কুল ও বিদ্যুৎ।",
        "টাকা হাতে আসার দিনেই ₹২০ বা ₹৫০ সরিয়ে রাখুন। আগে সঞ্চয়, পরে বাকি টাকা খরচ।",
        "সঞ্চয়ের টাকা রোজের টাকা থেকে আলাদা রাখুন — ব্যাঙ্কে বা আলাদা কৌটোয়।",
        "সপ্তাহে একবার হিসাব দেখুন। সপ্তাহে ₹৫০ও বছরে প্রায় ₹২,৬০০ হয়ে যায়।",
      ],
    },
  },
  {
    id: "payments",
    orderIndex: 1,
    emoji: "📱",
    icon: "phone",
    title: {
      en: "UPI & Digital Payments",
      hi: "UPI और डिजिटल भुगतान",
      bn: "UPI ও ডিজিটাল পেমেন্ট",
    },
    summary: {
      en: "Pay confidently by checking the name, amount and purpose before every tap.",
      hi: "हर भुगतान से पहले नाम, रकम और कारण देखकर भरोसे से पैसे भेजें।",
      bn: "প্রতিবার পেমেন্টের আগে নাম, টাকা ও কারণ দেখে নিশ্চিন্তে টাকা পাঠান।",
    },
    body: {
      en: [
        "Before paying, check the receiver’s name on the screen. Ask if it does not match the shop or person.",
        "To receive money, you never need to enter your UPI PIN or scan a QR code.",
        "Read the amount twice before entering your PIN. A collect request takes money from your account.",
        "If a payment looks stuck, check your bank message or statement before trying again.",
      ],
      hi: [
        "पैसे भेजने से पहले स्क्रीन पर पाने वाले का नाम देखें। दुकान या व्यक्ति का नाम अलग हो तो पूछें।",
        "पैसे पाने के लिए कभी UPI पिन डालना या QR कोड स्कैन करना जरूरी नहीं होता।",
        "पिन डालने से पहले रकम दो बार पढ़ें। कलेक्ट रिक्वेस्ट से आपके खाते से पैसा जाता है।",
        "भुगतान अटका लगे तो दोबारा भेजने से पहले बैंक का संदेश या खाता देखें।",
      ],
      bn: [
        "টাকা পাঠানোর আগে স্ক্রিনে প্রাপকের নাম দেখুন। দোকান বা ব্যক্তির নাম না মিললে জিজ্ঞাসা করুন।",
        "টাকা পাওয়ার জন্য কখনও UPI পিন দিতে বা QR কোড স্ক্যান করতে হয় না।",
        "পিন দেওয়ার আগে টাকার অঙ্ক দুবার পড়ুন। কালেক্ট রিকোয়েস্ট মানে আপনার অ্যাকাউন্ট থেকে টাকা যাবে।",
        "পেমেন্ট আটকে গেলে আবার পাঠানোর আগে ব্যাঙ্কের মেসেজ বা হিসাব দেখুন।",
      ],
    },
  },
  {
    id: "fraud",
    orderIndex: 2,
    emoji: "🛡️",
    icon: "shield",
    title: { en: "Spotting Scams", hi: "ठगी पहचानना", bn: "প্রতারণা চেনা" },
    summary: {
      en: "Recognize urgent calls, fake agents and requests for secret banking details.",
      hi: "जल्दी कराने वाले फोन, नकली एजेंट और गुप्त बैंक जानकारी की माँग पहचानें।",
      bn: "তাড়াহুড়োর ফোন, ভুয়ো এজেন্ট ও গোপন ব্যাঙ্ক তথ্য চাওয়ার ফাঁদ চিনুন।",
    },
    body: {
      en: [
        "Pause when someone creates urgency. A real bank or office gives you time to check.",
        "Never share an OTP, PIN or password. Bank staff and government workers do not ask for them.",
        "If someone says ‘pay first to get money’, stop. Check at an official counter yourself.",
        "Do not open unknown links or install a screen-sharing app because a caller asks you to.",
      ],
      hi: [
        "कोई जल्दी मचाए तो रुकिए। असली बैंक या दफ्तर आपको जाँचने का समय देता है।",
        "OTP, पिन या पासवर्ड कभी न बताएँ। बैंक और सरकारी कर्मचारी यह नहीं माँगते।",
        "कोई कहे ‘पैसा पाने के लिए पहले पैसे दें’ तो रुकें। खुद सरकारी काउंटर पर जाँचें।",
        "अनजान लिंक न खोलें और फोन करने वाले के कहने पर स्क्रीन दिखाने वाला ऐप न डालें।",
      ],
      bn: [
        "কেউ তাড়াহুড়ো করালে থামুন। আসল ব্যাঙ্ক বা অফিস যাচাই করার সময় দেয়।",
        "OTP, পিন বা পাসওয়ার্ড কখনও বলবেন না। ব্যাঙ্ক বা সরকারি কর্মী এগুলো চান না।",
        "কেউ বললে ‘টাকা পেতে আগে টাকা দিন’, থামুন। নিজে সরকারি কাউন্টারে যাচাই করুন।",
        "অচেনা লিঙ্ক খুলবেন না, ফোনে কেউ বললে স্ক্রিন দেখানোর অ্যাপ বসাবেন না।",
      ],
    },
  },
  {
    id: "protection",
    orderIndex: 3,
    emoji: "🔐",
    icon: "lock",
    title: {
      en: "Protecting Your Money",
      hi: "अपने पैसे की सुरक्षा",
      bn: "নিজের টাকা সুরক্ষিত রাখা",
    },
    summary: {
      en: "Use simple checks, records and trusted help to keep accounts and loans safer.",
      hi: "आसान जाँच, लिखित हिसाब और भरोसेमंद मदद से खाता और कर्ज सुरक्षित रखें।",
      bn: "সহজ যাচাই, লিখিত হিসাব ও বিশ্বস্ত সাহায্যে অ্যাকাউন্ট ও ধার নিরাপদ রাখুন।",
    },
    body: {
      en: [
        "Keep your ATM PIN private and cover the keypad when you enter it. Never write the PIN on the card.",
        "Check your passbook or account message regularly. Report a payment you do not recognize quickly.",
        "Before borrowing, ask the total amount you must repay and the final date. Get every promise in writing.",
        "Ask a bank or self-help group before a moneylender, and keep a receipt for every payment.",
      ],
      hi: [
        "ATM पिन गुप्त रखें और डालते समय कीपैड ढकें। पिन कभी कार्ड पर न लिखें।",
        "पासबुक या खाते का संदेश नियमित देखें। अनजान भुगतान दिखे तो जल्दी शिकायत करें।",
        "उधार लेने से पहले पूछें कि कुल कितना और कब तक लौटाना है। हर वादा लिखित में लें।",
        "साहूकार से पहले बैंक या स्वयं सहायता समूह से पूछें और हर भुगतान की रसीद रखें।",
      ],
      bn: [
        "ATM পিন গোপন রাখুন এবং দেওয়ার সময় কীপ্যাড ঢাকুন। কার্ডে কখনও পিন লিখবেন না।",
        "পাসবই বা অ্যাকাউন্টের মেসেজ নিয়মিত দেখুন। অচেনা পেমেন্ট দেখলে দ্রুত জানান।",
        "ধার নেওয়ার আগে মোট কত ও কবে ফেরত দিতে হবে জিজ্ঞাসা করুন। প্রতিটি কথা লিখিত নিন।",
        "মহাজনের আগে ব্যাঙ্ক বা স্বনির্ভর দলে জিজ্ঞাসা করুন এবং প্রতিটি পেমেন্টের রসিদ রাখুন।",
      ],
    },
  },
  {
    id: "schemes",
    orderIndex: 4,
    emoji: "🏛️",
    icon: "landmark",
    title: { en: "Understanding Schemes", hi: "सरकारी योजनाएँ समझना", bn: "সরকারি প্রকল্প বোঝা" },
    summary: {
      en: "Check eligibility, prepare documents and use official channels without paying an agent.",
      hi: "पात्रता जाँचें, कागज तैयार रखें और एजेंट को पैसे दिए बिना सरकारी रास्ता अपनाएँ।",
      bn: "যোগ্যতা যাচাই করুন, কাগজ তৈরি রাখুন এবং এজেন্টকে টাকা না দিয়ে সরকারি পথে যান।",
    },
    body: {
      en: [
        "Start with the scheme’s age, income, place and other eligibility rules. ‘May qualify’ is not final approval.",
        "Keep copies of the documents listed on the official page. Do not hand over your original papers to an agent.",
        "Apply through an official website, government office or government camp (Jan Kalyan Shivir). Ask for a receipt or application number.",
        "Rules and amounts can change. Confirm the latest details on the official page before applying.",
      ],
      hi: [
        "पहले योजना की उम्र, आय, जगह और दूसरी पात्रता देखें। ‘मिल सकती है’ का मतलब अंतिम मंजूरी नहीं है।",
        "सरकारी पेज पर बताए कागजों की प्रतियाँ रखें। असली कागज किसी एजेंट को न दें।",
        "सरकारी वेबसाइट, दफ्तर या सरकारी शिविर (जन कल्याण शिविर) से आवेदन करें। रसीद या आवेदन नंबर लें।",
        "नियम और राशि बदल सकते हैं। आवेदन से पहले सरकारी पेज पर नई जानकारी पक्की करें।",
      ],
      bn: [
        "প্রথমে প্রকল্পের বয়স, আয়, জায়গা ও অন্য যোগ্যতার নিয়ম দেখুন। ‘পেতে পারেন’ মানে চূড়ান্ত অনুমোদন নয়।",
        "সরকারি পেজে বলা কাগজের কপি রাখুন। আসল কাগজ কোনও এজেন্টকে দেবেন না।",
        "সরকারি ওয়েবসাইট, অফিস বা সরকারি শিবিরে (জনকল্যাণ শিবির) আবেদন করুন। রসিদ বা আবেদন নম্বর নিন।",
        "নিয়ম ও টাকার পরিমাণ বদলাতে পারে। আবেদনের আগে সরকারি পেজে নতুন তথ্য যাচাই করুন।",
      ],
    },
  },
];

type CalendarDate = { year: number; month: number; day: number };

function isLesson(value: unknown): value is Lesson {
  if (!value || typeof value !== "object") return false;
  const item = value as Partial<Lesson>;
  return (
    typeof item.id === "string" &&
    typeof item.orderIndex === "number" &&
    typeof item.title === "object" &&
    typeof item.summary === "object" &&
    typeof item.body === "object"
  );
}

export function readLessons(): Lesson[] {
  if (typeof window === "undefined") return LESSONS;
  try {
    const value: unknown = JSON.parse(window.localStorage.getItem(CONTENT_STORAGE_KEY) ?? "null");
    if (!Array.isArray(value)) return LESSONS;
    const lessons = value.filter(isLesson).sort((a, b) => a.orderIndex - b.orderIndex);
    return lessons.length ? lessons : LESSONS;
  } catch {
    return LESSONS;
  }
}

export function saveLessons(lessons: Lesson[]) {
  if (typeof window === "undefined") return;
  const normalized = lessons.map((lesson, orderIndex) => ({ ...lesson, orderIndex }));
  window.localStorage.setItem(CONTENT_STORAGE_KEY, JSON.stringify(normalized));
  window.dispatchEvent(new Event(CONTENT_UPDATED_EVENT));
}

export function resetLessons() {
  if (typeof window === "undefined") return;
  window.localStorage.removeItem(CONTENT_STORAGE_KEY);
  window.dispatchEvent(new Event(CONTENT_UPDATED_EVENT));
}

export function localizedText(value: L<string>, lang: Lang) {
  return value[lang]?.trim() || value.en?.trim() || "";
}

export function localizedScreens(value: L<string[]>, lang: Lang) {
  const selected = value[lang]?.filter((screen) => screen.trim()) ?? [];
  return selected.length ? selected : (value.en?.filter((screen) => screen.trim()) ?? []);
}

/** India Standard Time is always UTC+5:30, so this needs no time zone data on the phone. */
function istCalendarDate(date: Date): CalendarDate {
  const ist = new Date(date.getTime() + 330 * 60_000);
  return { year: ist.getUTCFullYear(), month: ist.getUTCMonth() + 1, day: ist.getUTCDate() };
}

export function getSessionRotationDate() {
  if (typeof window === "undefined" || !window.sessionStorage) return new Date();
  const stored = window.sessionStorage.getItem(SESSION_DATE_KEY);
  if (stored) {
    const parsed = new Date(stored);
    if (!Number.isNaN(parsed.getTime())) return parsed;
  }
  const now = new Date();
  window.sessionStorage.setItem(SESSION_DATE_KEY, now.toISOString());
  return now;
}

function turnoverOrdinal(date: CalendarDate) {
  return date.year * 24 + (date.month - 1) * 2 + (date.day >= 15 ? 1 : 0);
}

export function getActiveLesson(date = getSessionRotationDate(), lessons = readLessons()) {
  if (!lessons.length) return undefined;
  const elapsedTurnovers = Math.max(
    0,
    turnoverOrdinal(istCalendarDate(date)) - turnoverOrdinal(ROTATION_START_DATE),
  );
  return lessons[elapsedTurnovers % lessons.length];
}

export function getNextTurnoverDate(date = getSessionRotationDate()) {
  const current = istCalendarDate(date);
  if (current.day < 15) return { ...current, day: 15 };
  return current.month === 12
    ? { year: current.year + 1, month: 1, day: 1 }
    : { year: current.year, month: current.month + 1, day: 1 };
}

export function formatTurnoverDate(date: CalendarDate, lang: Lang) {
  const locale = lang === "bn" ? "bn-IN" : lang === "hi" ? "hi-IN" : "en-IN";
  const value = new Date(Date.UTC(date.year, date.month - 1, date.day, 12));
  return new Intl.DateTimeFormat(locale, {
    day: "numeric",
    month: "short",
    timeZone: "UTC",
  }).format(value);
}
