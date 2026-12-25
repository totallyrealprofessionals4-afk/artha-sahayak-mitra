import type { AppLang, Tri } from "./i18n";

const s = (en: string, hi: string, bn: string): Tri => ({ en, hi, bn });

/** "theme" is the visitor's own cloth; the others belong to a part of the site. */
export type Cloth = "theme" | "indigo" | "maroon" | "forest" | "brick";
export const CLOTH: Record<Exclude<Cloth, "theme">, { base: string; tone: string }> = {
  indigo: { base: "#1f2f56", tone: "#3a4c7c" },
  maroon: { base: "#561b23", tone: "#7a363c" },
  forest: { base: "#1f4230", tone: "#3a6249" },
  brick: { base: "#74301d", tone: "#96492f" },
};
export type HomeArt = "wide" | "tall";
export type ArtName =
  | HomeArt
  | `${HomeArt}-${"sand" | "aurora" | "deccan" | "mist"}`
  | `${"name" | "cloth" | "emblem"}-${AppLang}`
  | "house"
  | "book"
  | "phone"
  | "boat"
  | "umbrella"
  | "shield"
  | "papers"
  | "purse"
  | "pot"
  | "heart"
  | "sun"
  | "lotus";
export const clothColour = (c: Cloth) => (c === "theme" ? "var(--structure)" : CLOTH[c].base);

export type DoorId = "family" | "study" | "pension" | "health" | "saving" | "scam";
export type Door = {
  label: Tri;
  about: Tri;
  schemes: string[];
  links: Array<{ to: string; label: Tri; hash?: string }>;
};
/** Every picture on the quilt opens one of these. */
export const DOORS: Record<DoorId, Door> = {
  family: {
    label: s("Help for women", "महिलाओं को मदद", "মহিলাদের টাকা"),
    about: s(
      "Monthly support, marriage and cooking gas.",
      "मासिक सहायता, शादी और रसोई गैस।",
      "মাসিক সহায়তা, বিয়ে আর রান্নার গ্যাস।",
    ),
    schemes: ["lakshmir-bhandar", "rupashree", "ujjwala", "sukanya"],
    links: [],
  },
  study: {
    label: s("School costs", "पढ़ाई का खर्च", "পড়ার খরচ"),
    about: s(
      "Help with school, college and skills.",
      "स्कूल, कॉलेज और हुनर में मदद।",
      "স্কুল, কলেজ ও কাজ শেখায় সাহায্য।",
    ),
    schemes: ["kanyashree", "nsp", "aikyashree", "utkarsh-skill"],
    links: [],
  },
  pension: {
    label: s("Pension", "पेंशन", "ভাতা"),
    about: s(
      "For old age, widows, disability and accidents.",
      "बुढ़ापा, विधवा, विकलांगता और दुर्घटना के लिए।",
      "বার্ধক্য, বৈধব্য, প্রতিবন্ধকতা ও দুর্ঘটনার জন্য।",
    ),
    schemes: ["old-age-pension", "widow-pension-wb", "manabik", "atal-pension", "pmsby", "pmjjby"],
    links: [],
  },
  health: {
    label: s("Hospital bills", "अस्पताल का खर्च", "হাসপাতালের খরচ"),
    about: s(
      "Hospital cover for the family.",
      "परिवार के लिए अस्पताल का कवर।",
      "পরিবারের হাসপাতালের খরচের সুরক্ষা।",
    ),
    schemes: ["ayushman-bharat", "swasthya-sathi"],
    links: [],
  },
  saving: {
    label: s("Saving money", "पैसे बचाना", "টাকা জমানো"),
    about: s(
      "Open an account, plan the month, save a little.",
      "खाता खोलें, महीने का हिसाब बनाएँ, थोड़ा बचाएँ।",
      "অ্যাকাউন্ট খুলুন, মাসের হিসাব করুন, অল্প জমান।",
    ),
    schemes: ["jan-dhan", "sukanya"],
    links: [
      { to: "/lessons", label: s("Five short lessons", "पाँच छोटे पाठ", "পাঁচটি ছোট পাঠ") },
      { to: "/planner", label: s("Plan the month", "महीने का हिसाब", "মাসের হিসাব") },
      { to: "/glossary", label: s("Money words", "पैसे के शब्द", "টাকার শব্দ") },
    ],
  },
  scam: {
    label: s("I was cheated", "ठगी हो गई", "ঠকে গেছি"),
    about: s(
      "Lost money? Call your bank and 1930 first.",
      "पैसे गए? पहले बैंक और 1930 पर फोन करें।",
      "টাকা গেছে? আগে ব্যাঙ্কে আর ১৯৩০-এ ফোন করুন।",
    ),
    schemes: [],
    links: [
      {
        to: "/scams",
        label: s("How these scams work", "ये ठगी कैसे होती है", "এই প্রতারণা কীভাবে হয়"),
      },
      {
        to: "/report-scam",
        label: s(
          "Tell our team about a scam",
          "हमारी टीम को ठगी के बारे में बताएँ",
          "প্রতারণার কথা আমাদের দলকে জানান",
        ),
      },
    ],
  },
};

export const QUILT = {
  title: s("What do you need help with?", "किस काम में मदद चाहिए?", "কোন কাজে সাহায্য চাই?"),
  lead: s(
    "Tap a picture. We tell you in simple words which government schemes may help, and which papers to take.",
    "चित्र दबाएँ। कौन सी सरकारी योजना काम आ सकती है और कौन से कागज ले जाने हैं, आसान शब्दों में बताएँगे।",
    "ছবিতে টিপুন। কোন সরকারি প্রকল্প কাজে লাগতে পারে আর কী কাগজ নিয়ে যাবেন, সহজ কথায় বলে দেব।",
  ),
  hear: s("Listen to this page", "यह पन्ना सुनें", "পাতাটি শুনুন"),
  quiet: s("Stop", "रोकें", "থামান"),
  noVoice: s(
    "This phone has no voice for this language. Ask us to call you instead.",
    "इस फोन में इस भाषा की आवाज़ नहीं है। हमसे फोन करने को कहें।",
    "এই ফোনে বাংলা পড়ে শোনানোর ব্যবস্থা নেই। আমাদের ফোন করতে বলুন।",
  ),
  callMe: s("Call me and explain", "मुझे फोन करके समझाएँ", "আমাকে ফোন করে বুঝিয়ে দিন"),
  free: s("It is free", "यह मुफ्त है", "টাকা লাগে না"),
  noName: s(
    "No name or Aadhaar needed to look",
    "देखने के लिए नाम या आधार नहीं चाहिए",
    "দেখতে নাম বা আধার লাগে না",
  ),
  noAgent: s("You do not need an agent", "दलाल की ज़रूरत नहीं", "দালাল লাগে না"),
  cheated: s(
    "Someone took your money? Call 1930 now",
    "किसी ने पैसे ठग लिए? अभी 1930 पर फोन करें",
    "কেউ টাকা ঠকিয়ে নিয়েছে? এখনই ১৯৩০-এ ফোন করুন",
  ),
  changed: s("What changed in 2026", "2026 में क्या बदला", "২০২৬-এ কী বদলেছে"),
  close: s("Close", "बंद करें", "বন্ধ করুন"),
  changesLead: s(
    "West Bengal changed several big schemes this year. If you knew the old names, start here.",
    "पश्चिम बंगाल ने इस साल कई बड़ी योजनाएँ बदली हैं। पुराने नाम जानते थे तो यहाँ से शुरू करें।",
    "পশ্চিমবঙ্গে এ বছর কয়েকটি বড় প্রকল্প বদলেছে। পুরনো নাম জানা থাকলে এখান থেকে শুরু করুন।",
  ),
  before: s("Before", "पहले", "আগে"),
  now: s("Now", "अब", "এখন"),
  checkedOn: s(
    "Checked on 24 December 2026 from news reports and guides. Confirm at the official portal before you act.",
    "24 दिसंबर 2026 को खबरों और गाइड से जाँचा गया। कुछ करने से पहले सरकारी पोर्टल पर पक्का करें।",
    "২৪ ডিসেম্বর ২০২৬-এ খবর ও নির্দেশিকা থেকে দেখা। কিছু করার আগে সরকারি পোর্টালে নিশ্চিত হন।",
  ),
  benefit: s("What you get", "क्या मिलता है", "কী পাবেন"),
  quickLook: s("Quick look", "एक नज़र", "এক নজরে"),
  count: s("{n} schemes", "{n} योजनाएँ", "{n}টি প্রকল্প"),
  allKinds: s("Every kind", "हर तरह की", "সব ধরনের"),
  sortFor: s("Order", "क्रम", "সাজান"),
  sortMain: s("Most asked first", "ज़्यादा पूछी जाने वाली पहले", "বেশি জিজ্ঞাসা করা আগে"),
  sortName: s("By name", "नाम से", "নাম অনুযায়ী"),
  papersCount: s("{n} papers needed", "{n} कागज चाहिए", "{n}টি কাগজ লাগবে"),
  stepPapers: s("Gather papers", "कागज जुटाएँ", "কাগজ জোগাড়"),
  stepSubmit: s("Submit it yourself", "खुद जमा करें", "নিজে জমা দিন"),
  stepReceipt: s("Keep the receipt", "रसीद रखें", "রসিদ রাখুন"),
  allReady: s(
    "Every paper is ready. Now go and submit.",
    "सारे कागज तैयार हैं। अब जमा करने जाएँ।",
    "সব কাগজ তৈরি। এবার জমা দিতে যান।",
  ),
  signs: s("Warning signs", "खतरे के निशान", "বিপদের লক্ষণ"),
  doThis: s("What to do", "क्या करें", "কী করবেন"),
  helpTitle: s("Where to get help", "मदद कहाँ मिलेगी", "কোথায় সাহায্য পাবেন"),
  h1930: s(
    "Money already gone: cyber helpline",
    "पैसे चले गए: साइबर हेल्पलाइन",
    "টাকা চলে গেছে: সাইবার হেল্পলাইন",
  ),
  chakshu: s(
    "Report a suspicious call or message",
    "संदिग्ध फोन या संदेश की सूचना दें",
    "সন্দেহজনক ফোন বা বার্তা জানান",
  ),
  rbi: s(
    "Bank did not solve it in 30 days: RBI Ombudsman, 14448",
    "बैंक ने 30 दिन में हल नहीं किया: RBI लोकपाल, 14448",
    "ব্যাঙ্ক ৩০ দিনে সমাধান করেনি: RBI ওম্বাডসম্যান, ১৪৪৪৮",
  ),
  sachet: s(
    "Fake investment or deposit scheme",
    "नकली निवेश या जमा योजना",
    "ভুয়ো বিনিয়োগ বা জমার প্রকল্প",
  ),
  settings: s("Settings", "सेटिंग", "সেটিংস"),
  calm: s("Keep pictures still", "चित्र स्थिर रखें", "ছবি স্থির রাখুন"),
  explore: s("Explore", "देखें", "দেখুন"),
} satisfies Record<string, Tri>;
