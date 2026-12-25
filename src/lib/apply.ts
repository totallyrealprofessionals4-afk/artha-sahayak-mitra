import type { Lang } from "./i18n";
import { NOT_MATCHED } from "./scheme-updates";

export type Tri = Record<Lang, string>;
export type TriList = Record<Lang, string[]>;
export type ApplyPlace = {
  type: "portal" | "camp" | "bank" | "office";
  label: string;
  url: string;
};
export type DbScheme = {
  id: string;
  emoji: string;
  name: Tri;
  short_description: Tri;
  eligibility: Tri;
  age_min: number | null;
  age_max: number | null;
  gender: "any" | "female" | "male";
  residence: "wb" | "india";
  income_criteria: Tri;
  category: string;
  needs_student: boolean;
  needs_widow: boolean;
  needs_bank: boolean;
  documents: TriList;
  where_to_apply: ApplyPlace[];
  steps: TriList;
  cost: string;
  official_url: string;
  last_verified: string;
  active: boolean;
  sort_order: number;
  max_monthly_income?: number | null;
  /** The benefit in a few words, when we have a source for it. */
  amount?: Tri;
  /** What changed recently. */
  news?: Tri;
};

/** Lowest monthly income inside each answer, used to rule out schemes with a clear income limit. */
const INCOME_FLOOR = {
  under10k: 0,
  "10to25k": 10_000,
  "25to50k": 25_000,
  over50k: 50_000,
} as const;

export type FinderAnswers = {
  age: number;
  gender: "female" | "male" | "other";
  inWestBengal: boolean;
  student: boolean;
  widow: boolean;
  income: "under10k" | "10to25k" | "25to50k" | "over50k";
  bank: boolean;
};

export type Match = { scheme: DbScheme; score: number; reasons: Tri[] };

const r = (en: string, hi: string, bn: string): Tri => ({ en, hi, bn });

/** Ranks schemes a person MAY be eligible for. Hard rules exclude; soft signals raise the score. */
export function rankSchemes(schemes: DbScheme[], a: FinderAnswers): Match[] {
  const out: Match[] = [];
  for (const s of schemes) {
    if (!s.active || NOT_MATCHED.has(s.id)) continue;
    if (s.residence === "wb" && !a.inWestBengal) continue;
    if (s.age_min !== null && a.age < s.age_min) continue;
    if (s.age_max !== null && a.age > s.age_max) continue;
    if (s.gender !== "any" && s.gender !== a.gender) continue;
    if (s.max_monthly_income && INCOME_FLOOR[a.income] >= s.max_monthly_income) continue;
    if (s.needs_student && !a.student) continue;
    if (s.needs_widow && !a.widow) continue;
    const reasons: Tri[] = [];
    let score = 1;
    if (s.age_min !== null || s.age_max !== null) {
      score += 2;
      reasons.push(
        r(
          `Your age (${a.age}) is in the range for this scheme.`,
          `आपकी उम्र (${a.age}) इस योजना की सीमा में है।`,
          `আপনার বয়স (${a.age}) এই প্রকল্পের সীমার মধ্যে।`,
        ),
      );
    }
    if (s.gender === "female") {
      score += 2;
      reasons.push(
        r(
          "This scheme is for women and girls.",
          "यह योजना महिलाओं और लड़कियों के लिए है।",
          "এই প্রকল্প মহিলা ও মেয়েদের জন্য।",
        ),
      );
    }
    if (s.needs_student) {
      score += 3;
      reasons.push(r("You are studying.", "आप पढ़ाई कर रहे हैं।", "আপনি পড়াশোনা করছেন।"));
    }
    if (s.needs_widow) {
      score += 3;
      reasons.push(
        r("This pension supports widows.", "यह पेंशन विधवाओं के लिए है।", "এই ভাতা বিধবাদের জন্য।"),
      );
    }
    if (s.residence === "wb") {
      score += 1;
      reasons.push(
        r("You live in West Bengal.", "आप पश्चिम बंगाल में रहते हैं।", "আপনি পশ্চিমবঙ্গে থাকেন।"),
      );
    }
    if (a.income === "under10k" || a.income === "10to25k") score += 1;
    if (s.id === "jan-dhan" && !a.bank) {
      score += 4;
      reasons.push(
        r(
          "You do not have a bank account yet.",
          "आपका अभी बैंक खाता नहीं है।",
          "আপনার এখনও ব্যাংক অ্যাকাউন্ট নেই।",
        ),
      );
    }
    if (s.id === "jan-dhan" && a.bank) score -= 2;
    if (s.needs_bank && !a.bank)
      reasons.push(
        r(
          "You will need a bank account first — Jan Dhan can help.",
          "पहले बैंक खाता चाहिए — जन धन मदद कर सकता है।",
          "আগে ব্যাংক অ্যাকাউন্ট দরকার — জন ধন সাহায্য করতে পারে।",
        ),
      );
    if (!reasons.length)
      reasons.push(
        r("Open to most people.", "ज़्यादातर लोगों के लिए खुली है।", "বেশিরভাগ মানুষের জন্য খোলা।"),
      );
    out.push({ scheme: s, score, reasons });
  }
  return out.sort((x, y) => y.score - x.score || x.scheme.sort_order - y.scheme.sort_order);
}

/** Detects OTPs, PINs, Aadhaar, card or account numbers so we can warn before anything is sent. */
export function detectSensitive(text: string): "aadhaar" | "card" | "account" | "otp" | null {
  const t = text.replace(/[\s-]/g, "");
  if (
    /(?<!\d)\d{4}\d{4}\d{4}(?!\d)/.test(t) &&
    /\b\d{4}\s?\d{4}\s?\d{4}\b/.test(text) &&
    t.match(/\d{12}/) &&
    !/\d{13}/.test(t)
  )
    return "aadhaar";
  if (/(?<!\d)\d{15,16}(?!\d)/.test(t)) return "card";
  if (/(?<!\d)\d{9,18}(?!\d)/.test(t) && /(account|a\/c|acc|खाता|অ্যাকাউন্ট|হিসাব)/i.test(text))
    return "account";
  if (
    /(otp|pin|cvv|password|ओटीपी|पिन|পিন|ওটিপি|পাসওয়ার্ড)/i.test(text) &&
    /(?<!\d)\d{4,8}(?!\d)/.test(t)
  )
    return "otp";
  if (/(?<!\d)\d{12}(?!\d)/.test(t)) return "aadhaar";
  return null;
}

const EN_ONES = [
  "zero",
  "one",
  "two",
  "three",
  "four",
  "five",
  "six",
  "seven",
  "eight",
  "nine",
  "ten",
  "eleven",
  "twelve",
  "thirteen",
  "fourteen",
  "fifteen",
  "sixteen",
  "seventeen",
  "eighteen",
  "nineteen",
];
const EN_TENS = [
  "",
  "",
  "twenty",
  "thirty",
  "forty",
  "fifty",
  "sixty",
  "seventy",
  "eighty",
  "ninety",
];
function enBelow100(n: number): string {
  return n < 20
    ? EN_ONES[n]!
    : EN_TENS[Math.floor(n / 10)]! + (n % 10 ? "-" + EN_ONES[n % 10]! : "");
}
function enBelow1000(n: number): string {
  const h = Math.floor(n / 100),
    rest = n % 100;
  return [h ? `${EN_ONES[h]} hundred` : "", rest ? enBelow100(rest) : ""].filter(Boolean).join(" ");
}
/** Indian-system English number words (lakh, crore). */
export function numberToEnglish(n: number): string {
  if (n === 0) return "zero";
  const parts: string[] = [];
  const crore = Math.floor(n / 1e7);
  n %= 1e7;
  const lakh = Math.floor(n / 1e5);
  n %= 1e5;
  const thousand = Math.floor(n / 1000);
  n %= 1000;
  if (crore) parts.push(`${numberToEnglish(crore)} crore`);
  if (lakh) parts.push(`${enBelow100(lakh)} lakh`);
  if (thousand) parts.push(`${enBelow100(thousand)} thousand`);
  if (n) parts.push(enBelow1000(n));
  return parts.join(" ");
}
const HI = ["शून्य", "एक", "दो", "तीन", "चार", "पाँच", "छह", "सात", "आठ", "नौ", "दस"];
const BN = ["শূন্য", "এক", "দুই", "তিন", "চার", "পাঁচ", "ছয়", "সাত", "আট", "নয়", "দশ"];
const HI_H: Record<number, string> = {
  1: "एक सौ",
  2: "दो सौ",
  3: "तीन सौ",
  4: "चार सौ",
  5: "पाँच सौ",
  6: "छह सौ",
  7: "सात सौ",
  8: "आठ सौ",
  9: "नौ सौ",
};
const BN_H: Record<number, string> = {
  1: "একশো",
  2: "দুশো",
  3: "তিনশো",
  4: "চারশো",
  5: "পাঁচশো",
  6: "ছয়শো",
  7: "সাতশো",
  8: "আটশো",
  9: "নয়শো",
};
/** Speaks a rupee amount. Hindi/Bengali use simple digit-group words; the voice engine handles the rest. */
export function rupeesToWords(amount: number, lang: Lang): string {
  if (lang === "en") return `${numberToEnglish(amount)} rupees`;
  const words = lang === "hi" ? HI : BN,
    hund = lang === "hi" ? HI_H : BN_H;
  const unit =
    lang === "hi"
      ? { th: "हज़ार", lakh: "लाख", cr: "करोड़", rs: "रुपये" }
      : { th: "হাজার", lakh: "লাখ", cr: "কোটি", rs: "টাকা" };
  const say = (n: number) =>
    n <= 10 ? words[n]! : n.toLocaleString(lang === "hi" ? "hi-IN" : "bn-IN");
  let n = amount;
  const parts: string[] = [];
  const cr = Math.floor(n / 1e7);
  n %= 1e7;
  const lk = Math.floor(n / 1e5);
  n %= 1e5;
  const th = Math.floor(n / 1000);
  n %= 1000;
  if (cr) parts.push(`${say(cr)} ${unit.cr}`);
  if (lk) parts.push(`${say(lk)} ${unit.lakh}`);
  if (th) parts.push(`${say(th)} ${unit.th}`);
  const h = Math.floor(n / 100),
    rest = n % 100;
  if (h) parts.push(hund[h]!);
  if (rest) parts.push(say(rest));
  if (!parts.length) parts.push(words[0]!);
  return `${parts.join(" ")} ${unit.rs}`;
}

/** Cleans chat text for speaking: no markdown, links or emoji; rupees as words; OTP/UPI spelled out. */
export function cleanForSpeech(text: string, lang: Lang): string {
  return text
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/https?:\/\/\S+/g, "")
    .replace(/[*_#`>~|]/g, "")
    .replace(/\p{Extended_Pictographic}/gu, "")
    .replace(/(?:₹|Rs\.?\s?|INR\s?)([\d,]+)/gi, (_, n: string) =>
      rupeesToWords(Number(n.replace(/,/g, "")), lang),
    )
    .replace(/\bOTP\b/g, "O T P")
    .replace(/\bUPI\b/g, "U P I")
    .replace(/\bPIN\b/g, "pin")
    .replace(/\s+/g, " ")
    .trim();
}

export function splitSentences(text: string): string[] {
  return text
    .split(/(?<=[.!?।])\s+/)
    .map((s) => s.trim())
    .filter(Boolean);
}

const BN_DIGITS = "০১২৩৪৫৬৭৮৯",
  HI_DIGITS = "०१२३४५६७८९";
function asciiDigits(text: string) {
  return text
    .replace(/[০-৯]/g, (d) => String(BN_DIGITS.indexOf(d)))
    .replace(/[०-९]/g, (d) => String(HI_DIGITS.indexOf(d)));
}
/** "my age is 52" / "আমার বয়স ৫২" → 52 */
export function parseSpokenNumber(text: string): number | null {
  const m = asciiDigits(text).match(/\d{1,3}/);
  if (m) return Number(m[0]);
  const ones: Record<string, number> = {
    one: 1,
    two: 2,
    three: 3,
    four: 4,
    five: 5,
    six: 6,
    seven: 7,
    eight: 8,
    nine: 9,
    ten: 10,
    eleven: 11,
    twelve: 12,
    thirteen: 13,
    fourteen: 14,
    fifteen: 15,
    sixteen: 16,
    seventeen: 17,
    eighteen: 18,
    nineteen: 19,
  };
  const tens: Record<string, number> = {
    twenty: 20,
    thirty: 30,
    forty: 40,
    fifty: 50,
    sixty: 60,
    seventy: 70,
    eighty: 80,
    ninety: 90,
  };
  let total = 0;
  let found = false;
  for (const w of text.toLowerCase().split(/[\s-]+/)) {
    if (tens[w]) {
      total += tens[w];
      found = true;
    } else if (ones[w]) {
      total += ones[w];
      found = true;
    }
  }
  return found ? total : null;
}
export function parseSpokenYesNo(text: string): boolean | null {
  const t = text.toLowerCase();
  if (/\b(no|nope|not)\b|नहीं|\bना|না|নেই|নয়/.test(t)) return false;
  if (/\b(yes|yeah|yep|haan|ha)\b|हाँ|हां|জি|হ্যাঁ|হা|আছে/.test(t)) return true;
  return null;
}
