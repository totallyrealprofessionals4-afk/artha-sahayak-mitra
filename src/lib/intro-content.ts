import type { Tri } from "./i18n";

const s = (en: string, hi: string, bn: string): Tri => ({ en, hi, bn });
export type IntroKind = "sms" | "alert" | "call" | "win" | "code";

/** Invented scam lines for the opening. Every one of them ends up in pieces. */
export const INTRO_CARDS: Array<{ kind: IntroKind; from: Tri; text: Tri }> = [
  {
    kind: "sms",
    from: s("Unknown number", "अनजान नंबर", "অচেনা নম্বর"),
    text: s("Your account closes TODAY", "आपका खाता आज ही बंद होगा", "আজই আপনার অ্যাকাউন্ট বন্ধ"),
  },
  {
    kind: "win",
    from: s("Lucky draw", "लकी ड्रॉ", "লাকি ড্র"),
    text: s("You won ₹25,00,000!", "आप जीते ₹25,00,000!", "আপনি জিতেছেন ₹২৫,০০,০০০!"),
  },
  {
    kind: "call",
    from: s("Calling…", "फोन आ रहा है…", "ফোন আসছে…"),
    text: s("“Bank officer”", "“बैंक अधिकारी”", "“ব্যাঙ্ক অফিসার”"),
  },
  {
    kind: "alert",
    from: s("Urgent", "ज़रूरी", "জরুরি"),
    text: s("KYC expired. Tap now", "KYC खत्म। अभी दबाएँ", "KYC শেষ। এখনই টিপুন"),
  },
  {
    kind: "code",
    from: s("Tell me the code", "कोड बताइए", "কোডটা বলুন"),
    text: s("OTP? OTP? OTP?", "OTP? OTP? OTP?", "OTP? OTP? OTP?"),
  },
  {
    kind: "sms",
    from: s("Scheme agent", "योजना एजेंट", "প্রকল্প এজেন্ট"),
    text: s("Pay ₹500, pension approved", "₹500 दो, पेंशन पक्की", "₹৫০০ দিন, ভাতা পাকা"),
  },
  {
    kind: "alert",
    from: s("Power office", "बिजली दफ्तर", "বিদ্যুৎ অফিস"),
    text: s("Power cut tonight at 9", "आज रात 9 बजे बिजली कटेगी", "আজ রাত ৯টায় লাইন কাটবে"),
  },
  {
    kind: "win",
    from: s("Refund", "रिफंड", "ফেরত"),
    text: s("Enter PIN, get ₹2,000", "पिन डालो, ₹2,000 पाओ", "পিন দিন, ₹২,০০০ নিন"),
  },
  {
    kind: "sms",
    from: s("New number", "नया नंबर", "নতুন নম্বর"),
    text: s("Mum, send money fast", "माँ, जल्दी पैसे भेजो", "মা, তাড়াতাড়ি টাকা পাঠাও"),
  },
  {
    kind: "call",
    from: s("Calling…", "फोन आ रहा है…", "ফোন আসছে…"),
    text: s("“Police station”", "“पुलिस थाना”", "“থানা থেকে”"),
  },
  {
    kind: "code",
    from: s("Remote help", "रिमोट मदद", "রিমোট সাহায্য"),
    text: s("Install this app", "यह ऐप डालो", "এই অ্যাপটা বসান"),
  },
  {
    kind: "win",
    from: s("Work from home", "घर बैठे काम", "ঘরে বসে কাজ"),
    text: s("Earn ₹9,000 a day", "रोज़ ₹9,000 कमाओ", "রোজ ₹৯,০০০ আয়"),
  },
];

export const INTRO = {
  stop: s("STOP", "रुकिए", "থামুন"),
  press: s("Hit it to break the scams", "ठगी तोड़ने के लिए दबाएँ", "প্রতারণা ভাঙতে চাপ দিন"),
  skip: s("Skip", "छोड़ें", "বাদ দিন"),
  sound: s("Sound", "आवाज़", "শব্দ"),
  again: s("Watch the opening again", "शुरुआत फिर से देखें", "শুরুটা আবার দেখুন"),
} satisfies Record<string, Tri>;

/** Arrival time in seconds of each card: a calm first ping, then faster and faster. */
export function arrivals(count: number): number[] {
  const out: number[] = [];
  let t = 0.35,
    gap = 0.52;
  for (let i = 0; i < count; i++) {
    out.push(t);
    t += gap;
    gap = Math.max(0.045, gap * 0.79);
  }
  return out;
}
/** Playback speed after the hit: frozen, then slow motion, then normal. */
export const smashSpeed = (t: number) => (t < 0.14 ? 0 : t < 0.75 ? 0.22 : 1.15);
/** Nobody gets stuck: the opening breaks by itself. */
export const AUTO_STOP = 7.5;
