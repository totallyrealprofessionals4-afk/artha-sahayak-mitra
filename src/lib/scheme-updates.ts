import type { ApplyPlace, DbScheme, Tri, TriList } from "./apply";

/**
 * Corrections researched on 24 December 2026, laid over older rows from the schemes table.
 * An organiser's row wins as soon as its last_verified date is later than UPDATED_ON.
 *
 * [VERIFY] stays on everything we could only read in news reports or guides, because the state portals
 * could not be opened during the check. Those pages keep telling visitors to confirm at the official source.
 */
export const UPDATED_ON = "2026-12-24";

const s = (en: string, hi: string, bn: string): Tri => ({ en, hi, bn });
const l = (en: string[], hi: string[], bn: string[]): TriList => ({ en, hi, bn });
const portal = (label: string, url: string): ApplyPlace => ({ type: "portal", label, url });
export const CAMP: ApplyPlace = {
  type: "camp",
  label: "Jan Kalyan Shivir",
  url: "https://jks.wb.gov.in/",
};
const SOCIAL = portal("West Bengal social security", "https://socialsecurity.wb.gov.in/");
const PENSION_STEPS = l(
  [
    "Get the free form at your block office, municipality or a government camp.",
    "Attach copies of your papers. Keep the originals with you.",
    "Submit it and keep the receipt slip.",
  ],
  [
    "ब्लॉक कार्यालय, नगरपालिका या सरकारी शिविर से मुफ्त फॉर्म लें।",
    "कागजों की कॉपी लगाएँ। असली कागज अपने पास रखें।",
    "जमा करें और रसीद संभालकर रखें।",
  ],
  [
    "ব্লক অফিস, পুরসভা বা সরকারি শিবির থেকে বিনামূল্যে ফর্ম নিন।",
    "কাগজের কপি জুড়ে দিন। আসল কাগজ নিজের কাছে রাখুন।",
    "জমা দিন, রসিদ যত্ন করে রাখুন।",
  ],
);
const PENSION_NEWS = s(
  "Reported to have gone up from ₹1,000 to ₹1,500 a month on 1 August 2026.",
  "खबरों के अनुसार 1 अगस्त 2026 से ₹1,000 की जगह ₹1,500 महीना।",
  "খবর অনুযায়ী ১ আগস্ট ২০২৬ থেকে মাসে ₹১,০০০-এর বদলে ₹১,৫০০।",
);
const P1500 = s("₹1,500 a month", "₹1,500 महीना", "মাসে ₹১,৫০০");

type Update = Partial<Omit<DbScheme, "id">>;
export const UPDATES: Record<string, Update> = {
  "lakshmir-bhandar": {
    name: s(
      "Annapurna Yojana (earlier Lakshmir Bhandar)",
      "अन्नपूर्णा योजना (पहले लक्ष्मीर भंडार)",
      "অন্নপূর্ণা যোজনা (আগে লক্ষ্মীর ভান্ডার)",
    ),
    amount: s("₹3,000 a month", "₹3,000 महीना", "মাসে ₹৩,০০০"),
    news: s(
      "Took the place of Lakshmir Bhandar on 1 June 2026. The rules and the papers changed too.",
      "1 जून 2026 से लक्ष्मीर भंडार की जगह आई। नियम और कागज भी बदले हैं।",
      "১ জুন ২০২৬ থেকে লক্ষ্মীর ভান্ডারের জায়গায় এসেছে। নিয়ম আর কাগজও বদলেছে।",
    ),
    short_description: s(
      "₹3,000 a month for women in West Bengal, paid straight into the woman’s own bank account.",
      "पश्चिम बंगाल की महिलाओं को हर महीने ₹3,000, सीधे उनके अपने बैंक खाते में।",
      "পশ্চিমবঙ্গের মহিলাদের মাসে ₹৩,০০০, সরাসরি তাঁর নিজের ব্যাঙ্ক অ্যাকাউন্টে।",
    ),
    eligibility: s(
      "Women aged 25 to 60 living in West Bengal, with a bank account linked to Aadhaar. If you were already getting Lakshmir Bhandar, reports say your name is moved after checking and you usually do not apply again [VERIFY].",
      "पश्चिम बंगाल में रहने वाली 25 से 60 वर्ष की महिलाएँ, जिनका बैंक खाता आधार से जुड़ा हो। लक्ष्मीर भंडार पहले से मिलता था तो खबरों के अनुसार जाँच के बाद नाम अपने आप आता है, अक्सर दोबारा आवेदन नहीं करना पड़ता [VERIFY]।",
      "পশ্চিমবঙ্গে থাকেন এমন ২৫ থেকে ৬০ বছরের মহিলা, যাঁর ব্যাঙ্ক অ্যাকাউন্ট আধারের সঙ্গে যুক্ত। আগে লক্ষ্মীর ভান্ডার পেলে, খবর অনুযায়ী যাচাইয়ের পরে নাম নিজে থেকেই আসে, সাধারণত আবার আবেদন করতে হয় না [VERIFY]।",
    ),
    income_criteria: s(
      "Not for permanent government staff or pensioners, or for people who pay income tax [VERIFY].",
      "स्थायी सरकारी कर्मचारी, सरकारी पेंशन पाने वाले और आयकर देने वाले इसमें नहीं आते [VERIFY]।",
      "স্থায়ী সরকারি কর্মী, সরকারি পেনশনভোগী আর আয়করদাতারা এর মধ্যে পড়েন না [VERIFY]।",
    ),
    documents: l(
      [
        "Voter ID card (EPIC)",
        "Aadhaar card (show it only at the office or on the official portal)",
        "Working mobile number",
        "Your own bank passbook, linked to Aadhaar",
      ],
      [
        "वोटर कार्ड (EPIC)",
        "आधार कार्ड (सिर्फ दफ्तर या सरकारी पोर्टल पर दिखाएँ)",
        "चालू मोबाइल नंबर",
        "आधार से जुड़े अपने खाते की पासबुक",
      ],
      [
        "ভোটার কার্ড (EPIC)",
        "আধার কার্ড (শুধু অফিসে বা সরকারি পোর্টালে দেখান)",
        "চালু মোবাইল নম্বর",
        "আধারের সঙ্গে যুক্ত নিজের অ্যাকাউন্টের পাসবই",
      ],
    ),
    steps: l(
      [
        "If you got Lakshmir Bhandar before, check your status first. You may not need to apply.",
        "To apply, use the state’s Social Registry portal or go to your block or municipality office.",
        "Check that your bank account is linked to Aadhaar.",
        "Keep the application number.",
      ],
      [
        "पहले लक्ष्मीर भंडार मिलता था तो पहले अपनी स्थिति देखें। शायद आवेदन न करना पड़े।",
        "आवेदन के लिए राज्य का सोशल रजिस्ट्री पोर्टल देखें, या ब्लॉक या नगरपालिका कार्यालय जाएँ।",
        "देख लें कि बैंक खाता आधार से जुड़ा है।",
        "आवेदन नंबर संभालकर रखें।",
      ],
      [
        "আগে লক্ষ্মীর ভান্ডার পেলে প্রথমে নিজের আবেদনের অবস্থা দেখুন। হয়তো আবেদন করতে হবে না।",
        "আবেদন করতে রাজ্যের সোশ্যাল রেজিস্ট্রি পোর্টাল দেখুন, বা ব্লক বা পুরসভার অফিসে যান।",
        "ব্যাঙ্ক অ্যাকাউন্ট আধারের সঙ্গে যুক্ত কি না দেখে নিন।",
        "আবেদনের নম্বর যত্ন করে রাখুন।",
      ],
    ),
    where_to_apply: [
      portal("West Bengal Social Registry", "https://socialregistry.wb.gov.in/"),
      CAMP,
    ],
    official_url: "https://socialregistry.wb.gov.in/",
  },
  kanyashree: {
    amount: s(
      "₹1,000 a year, ₹25,000 at 18",
      "साल में ₹1,000, 18 पर ₹25,000",
      "বছরে ₹১,০০০, ১৮ হলে ₹২৫,০০০",
    ),
    news: s(
      "Reported to be renamed Kanyaratna in August 2026, with larger amounts from the 2027 session. Old IDs stay valid.",
      "खबर है कि अगस्त 2026 में नाम कन्यारत्न हुआ और 2027 सत्र से राशि बढ़ेगी। पुरानी आईडी चलती रहेगी।",
      "খবর, আগস্ট ২০২৬-এ নাম হয়েছে কন্যারত্ন, আর ২০২৭ শিক্ষাবর্ষ থেকে টাকা বাড়বে। পুরনো আইডি চলবে।",
    ),
    short_description: s(
      "₹1,000 a year for girls who stay in school, and ₹25,000 once at 18 if they are still studying and unmarried.",
      "पढ़ाई जारी रखने वाली लड़कियों को साल में ₹1,000, और 18 की उम्र में पढ़ाई जारी और अविवाहित रहने पर एक बार ₹25,000।",
      "পড়াশোনা চালিয়ে যাওয়া মেয়েদের বছরে ₹১,০০০, আর ১৮ বছরে পড়াশোনা চললে ও অবিবাহিত থাকলে একবার ₹২৫,০০০।",
    ),
    eligibility: s(
      "Unmarried girls aged 13 to 18 in Class 8 or above get the yearly grant. The one-time grant is for ages 18 to 19 [VERIFY].",
      "कक्षा 8 या ऊपर पढ़ने वाली 13 से 18 वर्ष की अविवाहित लड़कियों को सालाना अनुदान। एक बार वाला अनुदान 18 से 19 वर्ष के लिए [VERIFY]।",
      "অষ্টম শ্রেণি বা তার উপরে পড়া ১৩ থেকে ১৮ বছরের অবিবাহিত মেয়েরা বার্ষিক অনুদান পায়। এককালীন অনুদান ১৮ থেকে ১৯ বছরের জন্য [VERIFY]।",
    ),
    income_criteria: s(
      "Guides give a family income limit of ₹1,20,000 a year. Ask the school about exceptions [VERIFY].",
      "गाइड में परिवार की सालाना आय सीमा ₹1,20,000 बताई गई है। छूट के बारे में स्कूल से पूछें [VERIFY]।",
      "নির্দেশিকায় পরিবারের বার্ষিক আয়ের সীমা ₹১,২০,০০০ বলা আছে। ছাড়ের কথা স্কুলে জিজ্ঞাসা করুন [VERIFY]।",
    ),
    where_to_apply: [
      { type: "office", label: "Your school or college", url: "" },
      portal("Kanyashree", "https://kanyashree.wb.gov.in/"),
    ],
    official_url: "https://kanyashree.wb.gov.in/",
  },
  "swasthya-sathi": {
    name: s(
      "Health cover for Swasthya Sathi families (MMSBY)",
      "स्वास्थ्य साथी परिवारों का नया कवर (MMSBY)",
      "স্বাস্থ্য সাথী পরিবারের নতুন স্বাস্থ্য বিমা (MMSBY)",
    ),
    amount: s("Up to ₹5 lakh a year", "साल में ₹5 लाख तक", "বছরে ₹৫ লক্ষ পর্যন্ত"),
    news: s(
      "Since 16 August 2026, Swasthya Sathi families are moving to Ayushman Bharat or to the new state scheme, MMSBY.",
      "16 अगस्त 2026 से स्वास्थ्य साथी परिवार आयुष्मान भारत या राज्य की नई योजना MMSBY में जा रहे हैं।",
      "১৬ আগস্ট ২০২৬ থেকে স্বাস্থ্য সাথী পরিবারগুলি আয়ুষ্মান ভারত বা রাজ্যের নতুন প্রকল্প MMSBY-তে যাচ্ছে।",
    ),
    short_description: s(
      "Cashless hospital treatment up to ₹5 lakh a year for the family, if you had Swasthya Sathi but are not covered by Ayushman Bharat.",
      "परिवार के लिए साल में ₹5 लाख तक बिना नकद अस्पताल इलाज, अगर स्वास्थ्य साथी था पर आयुष्मान भारत में नाम नहीं है।",
      "স্বাস্থ্য সাথী ছিল কিন্তু আয়ুষ্মান ভারতে নাম নেই, এমন পরিবারের জন্য বছরে ₹৫ লক্ষ পর্যন্ত নগদ ছাড়া হাসপাতালে চিকিৎসা।",
    ),
    eligibility: s(
      "Permanent residents of West Bengal enrolled in Swasthya Sathi who do not qualify for Ayushman Bharat [VERIFY].",
      "पश्चिम बंगाल के स्थायी निवासी जो स्वास्थ्य साथी में थे और आयुष्मान भारत के पात्र नहीं हैं [VERIFY]।",
      "পশ্চিমবঙ্গের স্থায়ী বাসিন্দা, যাঁরা স্বাস্থ্য সাথীতে ছিলেন কিন্তু আয়ুষ্মান ভারতের যোগ্য নন [VERIFY]।",
    ),
    income_criteria: s(
      "Family income up to ₹8 lakh a year [VERIFY].",
      "परिवार की आय साल में ₹8 लाख तक [VERIFY]।",
      "পরিবারের আয় বছরে ₹৮ লক্ষ পর্যন্ত [VERIFY]।",
    ),
    documents: l(
      [
        "Swasthya Sathi card or number",
        "Aadhaar card (show it only at the official desk or portal)",
        "Ration card",
        "Mobile number",
      ],
      [
        "स्वास्थ्य साथी कार्ड या नंबर",
        "आधार कार्ड (सिर्फ सरकारी डेस्क या पोर्टल पर दिखाएँ)",
        "राशन कार्ड",
        "मोबाइल नंबर",
      ],
      [
        "স্বাস্থ্য সাথী কার্ড বা নম্বর",
        "আধার কার্ড (শুধু সরকারি ডেস্কে বা পোর্টালে দেখান)",
        "রেশন কার্ড",
        "মোবাইল নম্বর",
      ],
    ),
    steps: l(
      [
        "Check on the State Health Agency portal whether your family is in Ayushman Bharat or MMSBY.",
        "If you are not listed, ask the ASHA worker or a government camp for the MMSBY form.",
        "Before a planned treatment, ask the hospital desk which card it accepts now.",
      ],
      [
        "राज्य स्वास्थ्य एजेंसी के पोर्टल पर देखें कि परिवार आयुष्मान भारत में है या MMSBY में।",
        "नाम न मिले तो आशा कार्यकर्ता या सरकारी शिविर से MMSBY का फॉर्म माँगें।",
        "इलाज से पहले अस्पताल के डेस्क पर पूछें कि अब कौन सा कार्ड चलता है।",
      ],
      [
        "রাজ্য স্বাস্থ্য সংস্থার পোর্টালে দেখুন পরিবার আয়ুষ্মান ভারতে আছে, না MMSBY-তে।",
        "নাম না পেলে আশাকর্মী বা সরকারি শিবিরে MMSBY ফর্ম চান।",
        "চিকিৎসার আগে হাসপাতালের ডেস্কে জেনে নিন এখন কোন কার্ড চলে।",
      ],
    ),
    where_to_apply: [
      portal("West Bengal State Health Agency", "https://sha.wbhealth.gov.in/"),
      portal("Swasthya Sathi", "https://swasthyasathi.gov.in/"),
      CAMP,
    ],
    official_url: "https://sha.wbhealth.gov.in/",
  },
  "ayushman-bharat": {
    amount: s("Up to ₹5 lakh a year", "साल में ₹5 लाख तक", "বছরে ₹৫ লক্ষ পর্যন্ত"),
    news: s(
      "Started in West Bengal on 16 August 2026.",
      "पश्चिम बंगाल में 16 अगस्त 2026 से शुरू।",
      "পশ্চিমবঙ্গে চালু হয়েছে ১৬ আগস্ট ২০২৬ থেকে।",
    ),
    where_to_apply: [
      portal("Ayushman Bharat PM-JAY", "https://pmjay.gov.in/"),
      portal("Check your card", "https://beneficiary.nha.gov.in/"),
      portal("West Bengal State Health Agency", "https://sha.wbhealth.gov.in/"),
    ],
    official_url: "https://pmjay.gov.in/",
  },
  "old-age-pension": {
    amount: P1500,
    news: PENSION_NEWS,
    short_description: s(
      "₹1,500 a month for people aged 60 or more with little income.",
      "60 वर्ष या अधिक उम्र के कम आय वाले लोगों को हर महीने ₹1,500।",
      "কম আয়ের ৬০ বছর বা তার বেশি বয়সের মানুষের জন্য মাসে ₹১,৫০০।",
    ),
    steps: PENSION_STEPS,
    where_to_apply: [CAMP, SOCIAL],
  },
  "widow-pension-wb": {
    amount: P1500,
    news: PENSION_NEWS,
    short_description: s(
      "₹1,500 a month for widows in West Bengal with little income.",
      "पश्चिम बंगाल की कम आय वाली विधवाओं को हर महीने ₹1,500।",
      "পশ্চিমবঙ্গের কম আয়ের বিধবাদের জন্য মাসে ₹১,৫০০।",
    ),
    eligibility: s(
      "Widowed women living in West Bengal who get no other state pension. Guides disagree on the lowest age, so ask your block office [VERIFY].",
      "पश्चिम बंगाल में रहने वाली विधवा महिलाएँ जिन्हें राज्य की कोई और पेंशन नहीं मिलती। न्यूनतम उम्र पर गाइड एकमत नहीं हैं, इसलिए ब्लॉक कार्यालय से पूछें [VERIFY]।",
      "পশ্চিমবঙ্গে থাকেন এমন বিধবা মহিলা, যিনি রাজ্যের অন্য কোনও ভাতা পান না। সর্বনিম্ন বয়স নিয়ে নির্দেশিকাগুলি একমত নয়, তাই ব্লক অফিসে জিজ্ঞাসা করুন [VERIFY]।",
    ),
    steps: PENSION_STEPS,
    where_to_apply: [CAMP, SOCIAL],
  },
  "duare-sarkar": {
    category: "Camps",
    name: s(
      "Jan Kalyan Shivir (earlier Duare Sarkar)",
      "जन कल्याण शिविर (पहले दुआरे सरकार)",
      "জনকল্যাণ শিবির (আগে দুয়ারে সরকার)",
    ),
    news: s(
      "Government camps have a new name and a new portal since June 2026.",
      "जून 2026 से सरकारी शिविरों का नाम और पोर्टल नया है।",
      "জুন ২০২৬ থেকে সরকারি শিবিরের নাম ও পোর্টাল নতুন।",
    ),
    where_to_apply: [CAMP],
    official_url: CAMP.url,
  },
  "jan-dhan": {
    amount: s("₹0 to open", "खाता ₹0 में", "খুলতে ₹০"),
    eligibility: s(
      "Any Indian aged 10 or more who has no bank account.",
      "10 वर्ष या अधिक का कोई भी भारतीय जिसका बैंक खाता नहीं है।",
      "১০ বছর বা তার বেশি বয়সের যে কোনও ভারতীয়, যাঁর ব্যাঙ্ক অ্যাকাউন্ট নেই।",
    ),
  },
  pmsby: {
    amount: s(
      "₹2 lakh cover for ₹20 a year",
      "साल में ₹20, कवर ₹2 लाख",
      "বছরে ₹২০, সুরক্ষা ₹২ লক্ষ",
    ),
    short_description: s(
      "Accident insurance through your bank. ₹2 lakh for death or total disability and ₹1 lakh for partial disability from an accident.",
      "बैंक के ज़रिए दुर्घटना बीमा। दुर्घटना में मृत्यु या पूरी विकलांगता पर ₹2 लाख, आंशिक विकलांगता पर ₹1 लाख।",
      "ব্যাঙ্কের মাধ্যমে দুর্ঘটনা বিমা। দুর্ঘটনায় মৃত্যু বা সম্পূর্ণ অক্ষমতায় ₹২ লক্ষ, আংশিক অক্ষমতায় ₹১ লক্ষ।",
    ),
    eligibility: s(
      "Bank account holders aged 18 to 70. The cover runs from 1 June to 31 May and renews from your account each year.",
      "18 से 70 वर्ष के बैंक खाताधारक। कवर 1 जून से 31 मई तक रहता है और हर साल खाते से नवीनीकृत होता है।",
      "১৮ থেকে ৭০ বছরের ব্যাঙ্ক অ্যাকাউন্টধারী। সুরক্ষা ১ জুন থেকে ৩১ মে, প্রতি বছর অ্যাকাউন্ট থেকে নবীকরণ হয়।",
    ),
  },
  pmjjby: {
    amount: s(
      "₹2 lakh cover for ₹436 a year",
      "साल में ₹436, कवर ₹2 लाख",
      "বছরে ₹৪৩৬, সুরক্ষা ₹২ লক্ষ",
    ),
    short_description: s(
      "Life insurance through your bank. The family gets ₹2 lakh if the insured person dies, whatever the cause.",
      "बैंक के ज़रिए जीवन बीमा। बीमित व्यक्ति की किसी भी कारण से मृत्यु पर परिवार को ₹2 लाख।",
      "ব্যাঙ্কের মাধ্যমে জীবন বিমা। যে কোনও কারণে বিমাকৃত ব্যক্তির মৃত্যু হলে পরিবার পায় ₹২ লক্ষ।",
    ),
    eligibility: s(
      "Join between 18 and 50 with a bank account. Cover can continue to 55. The first payment is smaller if you join late in the year.",
      "18 से 50 वर्ष की उम्र में बैंक खाते के साथ जुड़ें। कवर 55 तक चल सकता है। साल के बीच में जुड़ने पर पहली किस्त कम होती है।",
      "১৮ থেকে ৫০ বছর বয়সে ব্যাঙ্ক অ্যাকাউন্ট থাকলে যোগ দিন। সুরক্ষা ৫৫ পর্যন্ত চলতে পারে। বছরের মাঝে যোগ দিলে প্রথম টাকা কম লাগে।",
    ),
  },
  "atal-pension": {
    amount: s(
      "₹1,000 to ₹5,000 a month after 60",
      "60 के बाद ₹1,000 से ₹5,000 महीना",
      "৬০-এর পরে মাসে ₹১,০০০ থেকে ₹৫,০০০",
    ),
    short_description: s(
      "Pay a small amount every month until 60, then get the monthly pension you chose for life.",
      "60 वर्ष तक हर महीने थोड़ी रकम दें, फिर जीवन भर अपनी चुनी हुई मासिक पेंशन पाएँ।",
      "৬০ বছর পর্যন্ত প্রতি মাসে অল্প টাকা দিন, তারপর আজীবন নিজের বেছে নেওয়া মাসিক পেনশন পান।",
    ),
    eligibility: s(
      "Bank or post office savings account holders aged 18 to 40. The scheme has been extended to 2030–31.",
      "18 से 40 वर्ष के बैंक या डाकघर बचत खाताधारक। योजना 2030–31 तक बढ़ाई गई है।",
      "১৮ থেকে ৪০ বছরের ব্যাঙ্ক বা ডাকঘরের সঞ্চয় অ্যাকাউন্টধারী। প্রকল্পটি ২০৩০–৩১ পর্যন্ত বাড়ানো হয়েছে।",
    ),
    income_criteria: s(
      "Not for anyone who pays or has ever paid income tax.",
      "जो आयकर देते हैं या कभी दे चुके हैं, वे नहीं जुड़ सकते।",
      "যাঁরা আয়কর দেন বা কখনও দিয়েছেন, তাঁরা যোগ দিতে পারবেন না।",
    ),
  },
};

/** Schemes the table does not have yet. */
export const EXTRA_SCHEMES: DbScheme[] = [
  {
    id: "manabik",
    emoji: "",
    name: s("Manabik disability pension", "मानबिक विकलांगता पेंशन", "মানবিক প্রতিবন্ধী ভাতা"),
    amount: P1500,
    news: PENSION_NEWS,
    short_description: s(
      "₹1,500 a month for people in West Bengal with a disability of 40% or more.",
      "पश्चिम बंगाल में 40% या अधिक विकलांगता वाले लोगों को हर महीने ₹1,500।",
      "পশ্চিমবঙ্গে ৪০% বা তার বেশি প্রতিবন্ধকতা আছে এমন মানুষের জন্য মাসে ₹১,৫০০।",
    ),
    eligibility: s(
      "People living in West Bengal with a disability certificate showing 40% or more [VERIFY].",
      "पश्चिम बंगाल के निवासी जिनके विकलांगता प्रमाणपत्र में 40% या अधिक लिखा हो [VERIFY]।",
      "পশ্চিমবঙ্গের বাসিন্দা, যাঁর প্রতিবন্ধী শংসাপত্রে ৪০% বা তার বেশি লেখা আছে [VERIFY]।",
    ),
    age_min: null,
    age_max: null,
    gender: "any",
    residence: "wb",
    income_criteria: s(
      "Low household income [VERIFY]",
      "कम पारिवारिक आय [VERIFY]",
      "কম পারিবারিক আয় [VERIFY]",
    ),
    max_monthly_income: null,
    category: "Pension",
    needs_student: false,
    needs_widow: false,
    needs_bank: true,
    documents: l(
      ["Disability certificate", "Proof of residence", "Bank passbook copy", "Income certificate"],
      ["विकलांगता प्रमाणपत्र", "निवास प्रमाण", "बैंक पासबुक की कॉपी", "आय प्रमाणपत्र"],
      ["প্রতিবন্ধী শংসাপত্র", "বাসস্থানের প্রমাণ", "ব্যাঙ্ক পাসবইয়ের কপি", "আয়ের শংসাপত্র"],
    ),
    where_to_apply: [CAMP, SOCIAL],
    steps: PENSION_STEPS,
    cost: "Free",
    official_url: SOCIAL.url,
    last_verified: UPDATED_ON,
    active: true,
    sort_order: 55,
  },
];

/** Not matched from age and income alone: a camp is a place, and we never ask about disability. */
export const NOT_MATCHED = new Set(["duare-sarkar", "manabik"]);

export const withUpdate = (row: DbScheme): DbScheme => {
  const u = UPDATES[row.id];
  return u && (row.last_verified || "") < UPDATED_ON
    ? { ...row, ...u, last_verified: UPDATED_ON }
    : row;
};

/** What a returning visitor most needs to know, for Home. */
export const CHANGES: Array<{ id: string; was: Tri; now: Tri }> = [
  {
    id: "lakshmir-bhandar",
    was: s("Lakshmir Bhandar", "लक्ष्मीर भंडार", "লক্ষ্মীর ভান্ডার"),
    now: s("Annapurna Yojana, ₹3,000", "अन्नपूर्णा योजना, ₹3,000", "অন্নপূর্ণা যোজনা, ₹৩,০০০"),
  },
  {
    id: "swasthya-sathi",
    was: s("Swasthya Sathi", "स्वास्थ्य साथी", "স্বাস্থ্য সাথী"),
    now: s("Ayushman Bharat or MMSBY", "आयुष्मान भारत या MMSBY", "আয়ুষ্মান ভারত বা MMSBY"),
  },
  {
    id: "old-age-pension",
    was: s("Pension ₹1,000", "पेंशन ₹1,000", "ভাতা ₹১,০০০"),
    now: s("Pension ₹1,500", "पेंशन ₹1,500", "ভাতা ₹১,৫০০"),
  },
  {
    id: "duare-sarkar",
    was: s("Duare Sarkar", "दुआरे सरकार", "দুয়ারে সরকার"),
    now: s("Jan Kalyan Shivir", "जन कल्याण शिविर", "জনকল্যাণ শিবির"),
  },
];
