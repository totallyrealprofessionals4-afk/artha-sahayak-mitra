import type { Lang } from "./i18n";

export type L<T> = Record<Lang, T>;

export type Scheme = {
  id: string;
  emoji: string;
  name: L<string>;
  what: L<string>;
  who: L<string>;
  documents: L<string[]>;
  steps: L<string[]>;
  rules: {
    minAge?: number;
    maxAge?: number;
    gender?: "female" | "male";
    maxMonthlyIncome?: number;
    occupations?: string[];
  };
};

export const SCHEMES: Scheme[] = [
  {
    id: "widow-pension-wb",
    emoji: "🤍",
    name: {
      en: "Widow Pension (Jai Bangla / Vidhoba Bhata)",
      hi: "विधवा पेंशन (जय बांग्ला योजना)",
      bn: "বিধবা ভাতা (জয় বাংলা প্রকল্প)",
    },
    what: {
      en: "A monthly pension of about ₹1,000 from the West Bengal government for widows who have little or no income.",
      hi: "पश्चिम बंगाल सरकार से विधवा महिलाओं के लिए हर महीने करीब ₹1,000 की पेंशन, जिनकी कमाई बहुत कम या नहीं है।",
      bn: "পশ্চিমবঙ্গ সরকারের তরফে বিধবা মহিলাদের জন্য প্রতি মাসে প্রায় ₹১,০০০ ভাতা, যাঁদের আয় খুব কম বা নেই।",
    },
    who: {
      en: "Widowed women, usually 18 years or older, living in West Bengal, from a poor family, who do not already get another pension.",
      hi: "विधवा महिलाएँ, आमतौर पर 18 साल या ऊपर, पश्चिम बंगाल में रहने वाली, गरीब परिवार से, जिन्हें कोई दूसरी पेंशन न मिलती हो।",
      bn: "বিধবা মহিলা, সাধারণত ১৮ বছর বা তার বেশি, পশ্চিমবঙ্গে থাকেন, গরিব পরিবারের, এবং অন্য কোনও ভাতা পান না।",
    },
    documents: {
      en: [
        "Aadhaar card",
        "Husband's death certificate",
        "Bank passbook (first page)",
        "Passport size photo",
        "Address proof / ration card",
        "Income declaration",
      ],
      hi: [
        "आधार कार्ड",
        "पति का मृत्यु प्रमाणपत्र",
        "बैंक पासबुक (पहला पन्ना)",
        "पासपोर्ट साइज फोटो",
        "पते का सबूत / राशन कार्ड",
        "आमदनी का घोषणापत्र",
      ],
      bn: [
        "আধার কার্ড",
        "স্বামীর মৃত্যুর শংসাপত্র",
        "ব্যাঙ্ক পাসবই (প্রথম পাতা)",
        "পাসপোর্ট সাইজ ছবি",
        "ঠিকানার প্রমাণ / রেশন কার্ড",
        "আয়ের ঘোষণাপত্র",
      ],
    },
    steps: {
      en: [
        "Go to your nearest government camp (Jan Kalyan Shivir), BDO office or municipality office.",
        "Ask for the Jai Bangla pension form.",
        "Fill it with help from the staff and attach photocopies.",
        "Take a receipt and keep it safe.",
      ],
      hi: [
        "पास के सरकारी शिविर (जन कल्याण शिविर), बीडीओ दफ्तर या नगरपालिका जाएँ।",
        "जय बांग्ला पेंशन का फॉर्म माँगें।",
        "कर्मचारी की मदद से फॉर्म भरें और कागजों की फोटोकॉपी लगाएँ।",
        "रसीद लें और सँभालकर रखें।",
      ],
      bn: [
        "কাছের সরকারি শিবির (জনকল্যাণ শিবির), বিডিও অফিস বা পুরসভায় যান।",
        "জয় বাংলা ভাতার ফর্ম চান।",
        "কর্মীদের সাহায্যে ফর্ম পূরণ করুন ও কাগজের নকল দিন।",
        "রসিদ নিন এবং যত্ন করে রাখুন।",
      ],
    },
    rules: { minAge: 18, gender: "female", maxMonthlyIncome: 15000 },
  },
  {
    id: "old-age-pension",
    emoji: "👵",
    name: {
      en: "Old Age Pension (Taposili Bandhu / IGNOAPS)",
      hi: "वृद्धावस्था पेंशन",
      bn: "বার্ধক্য ভাতা",
    },
    what: {
      en: "A monthly pension of about ₹1,000 for elderly people from poor families, paid straight into the bank account.",
      hi: "गरीब परिवार के बुजुर्गों के लिए हर महीने करीब ₹1,000 पेंशन, सीधे बैंक खाते में।",
      bn: "গরিব পরিবারের বয়স্ক মানুষের জন্য প্রতি মাসে প্রায় ₹১,০০০ ভাতা, সরাসরি ব্যাঙ্ক অ্যাকাউন্টে।",
    },
    who: {
      en: "Men and women aged 60 years or above, living in West Bengal, from a low income household.",
      hi: "60 साल या उससे ऊपर के महिला-पुरुष, पश्चिम बंगाल के निवासी, कम आमदनी वाले परिवार से।",
      bn: "৬০ বছর বা তার বেশি বয়সের মহিলা ও পুরুষ, পশ্চিমবঙ্গের বাসিন্দা, কম আয়ের পরিবারের।",
    },
    documents: {
      en: [
        "Aadhaar card",
        "Age proof",
        "Bank passbook",
        "Ration card",
        "Photo",
        "Income declaration",
      ],
      hi: ["आधार कार्ड", "उम्र का सबूत", "बैंक पासबुक", "राशन कार्ड", "फोटो", "आमदनी का घोषणापत्र"],
      bn: ["আধার কার্ড", "বয়সের প্রমাণ", "ব্যাঙ্ক পাসবই", "রেশন কার্ড", "ছবি", "আয়ের ঘোষণাপত্র"],
    },
    steps: {
      en: [
        "Visit a government camp (Jan Kalyan Shivir) or your Panchayat / municipality office.",
        "Ask for the old age pension form.",
        "Submit the form with photocopies of your papers.",
        "Collect the receipt and check your bank passbook after some weeks.",
      ],
      hi: [
        "सरकारी शिविर (जन कल्याण शिविर) या पंचायत / नगरपालिका दफ्तर जाएँ।",
        "वृद्धावस्था पेंशन का फॉर्म माँगें।",
        "कागजों की फोटोकॉपी के साथ फॉर्म जमा करें।",
        "रसीद लें और कुछ हफ्तों बाद बैंक पासबुक देखें।",
      ],
      bn: [
        "সরকারি শিবির (জনকল্যাণ শিবির) বা পঞ্চায়েত / পুরসভা অফিসে যান।",
        "বার্ধক্য ভাতার ফর্ম চান।",
        "কাগজের নকল সহ ফর্ম জমা দিন।",
        "রসিদ নিন, কয়েক সপ্তাহ পরে ব্যাঙ্ক পাসবই দেখুন।",
      ],
    },
    rules: { minAge: 60, maxMonthlyIncome: 15000 },
  },
  {
    id: "lakshmir-bhandar",
    emoji: "💐",
    name: {
      en: "Lakshmir Bhandar",
      hi: "लक्ष्मीर भंडार",
      bn: "লক্ষ্মীর ভাণ্ডার",
    },
    what: {
      en: "Monthly money support (about ₹1,000–₹1,200) for women heads of family in West Bengal.",
      hi: "पश्चिम बंगाल में घर की महिला मुखिया को हर महीने करीब ₹1,000–₹1,200 की मदद।",
      bn: "পশ্চিমবঙ্গে পরিবারের মহিলা প্রধানদের জন্য প্রতি মাসে প্রায় ₹১,০০০–₹১,২০০ সহায়তা।",
    },
    who: {
      en: "Women aged 25 to 60 years, living in West Bengal, who do not receive a regular government salary or pension. Confirm current enrollment conditions with officials.",
      hi: "25 से 60 साल की महिलाएँ, पश्चिम बंगाल की निवासी, जिन्हें नियमित सरकारी वेतन या पेंशन नहीं मिलती। मौजूदा शर्तें सरकारी कार्यालय में जाँचें।",
      bn: "২৫ থেকে ৬০ বছরের মহিলা, পশ্চিমবঙ্গের বাসিন্দা, যাঁরা নিয়মিত সরকারি বেতন বা পেনশন পান না। বর্তমান শর্ত সরকারি অফিসে যাচাই করুন।",
    },
    documents: {
      en: [
        "Swasthya Sathi card",
        "Aadhaar card",
        "Bank passbook in your own name",
        "Caste certificate (if SC/ST)",
        "Photo",
      ],
      hi: [
        "स्वास्थ्य साथी कार्ड",
        "आधार कार्ड",
        "अपने नाम की बैंक पासबुक",
        "जाति प्रमाणपत्र (अगर SC/ST)",
        "फोटो",
      ],
      bn: [
        "স্বাস্থ্যসাথী কার্ড",
        "আধার কার্ড",
        "নিজের নামে ব্যাঙ্ক পাসবই",
        "জাতিগত শংসাপত্র (SC/ST হলে)",
        "ছবি",
      ],
    },
    steps: {
      en: [
        "Go to a government camp (Jan Kalyan Shivir) in your area.",
        "Fill the Lakshmir Bhandar form.",
        "Give photocopies of Swasthya Sathi card, Aadhaar and bank passbook.",
        "Keep the acknowledgement slip.",
      ],
      hi: [
        "अपने इलाके के सरकारी शिविर (जन कल्याण शिविर) जाएँ।",
        "लक्ष्मीर भंडार का फॉर्म भरें।",
        "स्वास्थ्य साथी कार्ड, आधार और बैंक पासबुक की फोटोकॉपी दें।",
        "पावती पर्ची सँभालकर रखें।",
      ],
      bn: [
        "আপনার এলাকার সরকারি শিবিরে (জনকল্যাণ শিবির) যান।",
        "লক্ষ্মীর ভাণ্ডারের ফর্ম পূরণ করুন।",
        "স্বাস্থ্যসাথী কার্ড, আধার ও ব্যাঙ্ক পাসবইয়ের নকল দিন।",
        "রসিদ যত্ন করে রাখুন।",
      ],
    },
    rules: { minAge: 25, maxAge: 60, gender: "female" },
  },
  {
    id: "kanyashree",
    emoji: "🎀",
    name: { en: "Kanyashree Prakalpa", hi: "कन्याश्री प्रकल्प", bn: "কন্যাশ্রী প্রকল্প" },
    what: {
      en: "Money for unmarried girls who stay in school: a yearly amount of ₹1,000 and a one-time ₹25,000 at age 18.",
      hi: "पढ़ाई जारी रखने वाली अविवाहित लड़कियों के लिए हर साल ₹1,000 और 18 साल पर एक बार ₹25,000।",
      bn: "পড়াশোনা চালিয়ে যাওয়া অবিবাহিত মেয়েদের জন্য বছরে ₹১,০০০ এবং ১৮ বছরে একবার ₹২৫,০০০।",
    },
    who: {
      en: "Unmarried girls aged 13 to 18 studying in school or college, family income usually up to ₹1.2 lakh a year.",
      hi: "13 से 18 साल की अविवाहित लड़कियाँ जो स्कूल या कॉलेज में पढ़ती हैं, परिवार की सालाना आमदनी आमतौर पर ₹1.2 लाख तक।",
      bn: "১৩ থেকে ১৮ বছরের অবিবাহিত মেয়ে যারা স্কুল বা কলেজে পড়ে, পরিবারের বার্ষিক আয় সাধারণত ₹১.২ লক্ষ পর্যন্ত।",
    },
    documents: {
      en: [
        "Birth certificate",
        "Aadhaar card",
        "Bank account in the girl's name",
        "School / college certificate",
        "Unmarried declaration",
      ],
      hi: [
        "जन्म प्रमाणपत्र",
        "आधार कार्ड",
        "लड़की के नाम का बैंक खाता",
        "स्कूल / कॉलेज का प्रमाणपत्र",
        "अविवाहित होने का घोषणापत्र",
      ],
      bn: [
        "জন্ম শংসাপত্র",
        "আধার কার্ড",
        "মেয়ের নামে ব্যাঙ্ক অ্যাকাউন্ট",
        "স্কুল / কলেজের শংসাপত্র",
        "অবিবাহিত ঘোষণাপত্র",
      ],
    },
    steps: {
      en: [
        "Ask your school or college office for the Kanyashree form (K1 or K2).",
        "Fill it with a teacher's help.",
        "Submit with the papers to the school office.",
        "The money comes into the girl's own bank account.",
      ],
      hi: [
        "अपने स्कूल या कॉलेज के दफ्तर से कन्याश्री फॉर्म (K1 या K2) लें।",
        "शिक्षक की मदद से भरें।",
        "कागजों के साथ स्कूल दफ्तर में जमा करें।",
        "पैसा लड़की के अपने बैंक खाते में आता है।",
      ],
      bn: [
        "স্কুল বা কলেজ অফিস থেকে কন্যাশ্রী ফর্ম (K1 বা K2) নিন।",
        "শিক্ষকের সাহায্যে পূরণ করুন।",
        "কাগজপত্র সহ স্কুল অফিসে জমা দিন।",
        "টাকা মেয়ের নিজের ব্যাঙ্ক অ্যাকাউন্টে আসে।",
      ],
    },
    rules: { minAge: 13, maxAge: 19, gender: "female", occupations: ["student"] },
  },
  {
    id: "sukanya",
    emoji: "🐷",
    name: {
      en: "Sukanya Samriddhi Account",
      hi: "सुकन्या समृद्धि खाता",
      bn: "সুকন্যা সমৃদ্ধি অ্যাকাউন্ট",
    },
    what: {
      en: "A savings account for a girl child at the post office or bank. You can put in as little as ₹250 a year and it earns high interest for her future.",
      hi: "पोस्ट ऑफिस या बैंक में बेटी के नाम बचत खाता। साल में सिर्फ ₹250 से शुरू, और ब्याज ज्यादा मिलता है।",
      bn: "পোস্ট অফিস বা ব্যাঙ্কে মেয়ের নামে সঞ্চয় অ্যাকাউন্ট। বছরে মাত্র ₹২৫০ দিয়ে শুরু, সুদ বেশি পাওয়া যায়।",
    },
    who: {
      en: "Parents or guardians of a girl child below 10 years of age. Up to two girls per family.",
      hi: "10 साल से छोटी बेटी के माता-पिता या अभिभावक। एक परिवार की दो बेटियों तक।",
      bn: "১০ বছরের কম বয়সী মেয়ের বাবা-মা বা অভিভাবক। পরিবারে দুই মেয়ে পর্যন্ত।",
    },
    documents: {
      en: [
        "Girl's birth certificate",
        "Aadhaar of parent",
        "Address proof",
        "Photos",
        "First deposit of ₹250",
      ],
      hi: [
        "बेटी का जन्म प्रमाणपत्र",
        "माता या पिता का आधार",
        "पते का सबूत",
        "फोटो",
        "पहली जमा ₹250",
      ],
      bn: [
        "মেয়ের জন্ম শংসাপত্র",
        "বাবা বা মায়ের আধার",
        "ঠিকানার প্রমাণ",
        "ছবি",
        "প্রথম জমা ₹২৫০",
      ],
    },
    steps: {
      en: [
        "Go to the nearest post office or bank branch.",
        "Ask for the Sukanya Samriddhi form.",
        "Give the girl's birth certificate and your ID.",
        "Deposit ₹250 or more and keep the passbook safe.",
      ],
      hi: [
        "पास के पोस्ट ऑफिस या बैंक जाएँ।",
        "सुकन्या समृद्धि का फॉर्म माँगें।",
        "बेटी का जन्म प्रमाणपत्र और अपना पहचान पत्र दें।",
        "₹250 या ज्यादा जमा करें और पासबुक सँभालें।",
      ],
      bn: [
        "কাছের পোস্ট অফিস বা ব্যাঙ্কে যান।",
        "সুকন্যা সমৃদ্ধির ফর্ম চান।",
        "মেয়ের জন্ম শংসাপত্র ও নিজের পরিচয়পত্র দিন।",
        "₹২৫০ বা বেশি জমা দিন, পাসবই যত্নে রাখুন।",
      ],
    },
    rules: { gender: "female" },
  },
  {
    id: "swasthya-sathi",
    emoji: "🏥",
    name: {
      en: "Swasthya Sathi (health card)",
      hi: "स्वास्थ्य साथी (स्वास्थ्य कार्ड)",
      bn: "স্বাস্থ্যসাথী (স্বাস্থ্য কার্ড)",
    },
    what: {
      en: "A free health card for the whole family, giving hospital treatment up to ₹5 lakh a year. The card is in the woman's name.",
      hi: "पूरे परिवार के लिए मुफ्त स्वास्थ्य कार्ड, साल में ₹5 लाख तक अस्पताल का इलाज। कार्ड घर की महिला के नाम होता है।",
      bn: "গোটা পরিবারের জন্য বিনামূল্যে স্বাস্থ্য কার্ড, বছরে ₹৫ লক্ষ পর্যন্ত হাসপাতালের চিকিৎসা। কার্ড বাড়ির মহিলার নামে।",
    },
    who: {
      en: "Almost every family living in West Bengal can get it. No income limit for the basic card.",
      hi: "पश्चिम बंगाल में रहने वाला लगभग हर परिवार ले सकता है। इसके लिए आमदनी की सीमा नहीं है।",
      bn: "পশ্চিমবঙ্গের প্রায় সব পরিবারই পেতে পারে। এর জন্য আয়ের সীমা নেই।",
    },
    documents: {
      en: ["Aadhaar of family members", "Address proof", "Family photo or photos", "Mobile number"],
      hi: ["परिवार के सदस्यों का आधार", "पते का सबूत", "फोटो", "मोबाइल नंबर"],
      bn: ["পরিবারের সদস্যদের আধার", "ঠিকানার প্রমাণ", "ছবি", "মোবাইল নম্বর"],
    },
    steps: {
      en: [
        "Visit a government camp (Jan Kalyan Shivir).",
        "Fill the Swasthya Sathi form with the woman of the house as the main holder.",
        "Give Aadhaar details of each family member.",
        "Collect the card and show it at any listed hospital.",
      ],
      hi: [
        "सरकारी शिविर (जन कल्याण शिविर) जाएँ।",
        "घर की महिला को मुख्य सदस्य बनाकर फॉर्म भरें।",
        "हर सदस्य का आधार विवरण दें।",
        "कार्ड लें और सूची वाले अस्पताल में दिखाएँ।",
      ],
      bn: [
        "সরকারি শিবিরে (জনকল্যাণ শিবির) যান।",
        "বাড়ির মহিলাকে প্রধান রেখে ফর্ম পূরণ করুন।",
        "প্রতিটি সদস্যের আধার তথ্য দিন।",
        "কার্ড নিন এবং তালিকাভুক্ত হাসপাতালে দেখান।",
      ],
    },
    rules: {},
  },
  {
    id: "jan-dhan",
    emoji: "🏦",
    name: { en: "Jan Dhan bank account", hi: "जन धन बैंक खाता", bn: "জন ধন ব্যাঙ্ক অ্যাকাউন্ট" },
    what: {
      en: "A zero balance bank account. You do not need to keep any minimum money in it, and it comes with a RuPay card and small accident cover.",
      hi: "बिना न्यूनतम राशि वाला बैंक खाता। इसमें पैसे रखना जरूरी नहीं, साथ में रुपे कार्ड और छोटा दुर्घटना बीमा मिलता है।",
      bn: "শূন্য ব্যালান্স ব্যাঙ্ক অ্যাকাউন্ট। ন্যূনতম টাকা রাখতে হয় না, সঙ্গে রুপে কার্ড ও ছোট দুর্ঘটনা বিমা থাকে।",
    },
    who: {
      en: "Any Indian aged 10 years or above who does not already have a bank account.",
      hi: "कोई भी भारतीय जिसकी उम्र 10 साल या ऊपर हो और जिसका बैंक खाता न हो।",
      bn: "১০ বছর বা তার বেশি বয়সের যে কোনও ভারতীয় যাঁর ব্যাঙ্ক অ্যাকাউন্ট নেই।",
    },
    documents: {
      en: ["Aadhaar card", "One passport size photo", "Mobile number"],
      hi: ["आधार कार्ड", "एक पासपोर्ट साइज फोटो", "मोबाइल नंबर"],
      bn: ["আধার কার্ড", "একটি পাসপোর্ট সাইজ ছবি", "মোবাইল নম্বর"],
    },
    steps: {
      en: [
        "Go to any bank branch or bank mitra (banking correspondent) near you.",
        "Ask for a Jan Dhan zero balance account.",
        "Give Aadhaar and a photo, and sign or give a thumb impression.",
        "Collect your passbook and RuPay card.",
      ],
      hi: [
        "पास की बैंक शाखा या बैंक मित्र के पास जाएँ।",
        "जन धन जीरो बैलेंस खाता खोलने को कहें।",
        "आधार और फोटो दें, दस्तखत या अंगूठा लगाएँ।",
        "पासबुक और रुपे कार्ड लें।",
      ],
      bn: [
        "কাছের ব্যাঙ্ক শাখা বা ব্যাঙ্ক মিত্রের কাছে যান।",
        "জন ধন জিরো ব্যালান্স অ্যাকাউন্ট খুলতে বলুন।",
        "আধার ও ছবি দিন, সই বা টিপছাপ দিন।",
        "পাসবই ও রুপে কার্ড নিন।",
      ],
    },
    rules: { minAge: 10 },
  },
  {
    id: "utkarsh-skill",
    emoji: "🧵",
    name: {
      en: "Utkarsh Bangla skill training",
      hi: "उत्कर्ष बांग्ला कौशल प्रशिक्षण",
      bn: "উৎকর্ষ বাংলা দক্ষতা প্রশিক্ষণ",
    },
    what: {
      en: "Free short training in skills like tailoring, beauty work, computer basics or care work, with a certificate that helps in getting a job.",
      hi: "सिलाई, ब्यूटी, कंप्यूटर या देखभाल जैसे कामों की मुफ्त छोटी ट्रेनिंग, साथ में प्रमाणपत्र जो नौकरी में मदद करता है।",
      bn: "সেলাই, বিউটি, কম্পিউটার বা পরিচর্যার মতো কাজের বিনামূল্যে ছোট প্রশিক্ষণ, সঙ্গে শংসাপত্র যা কাজ পেতে সাহায্য করে।",
    },
    who: {
      en: "Young people roughly 18 to 45 years old who have left school or are looking for work.",
      hi: "करीब 18 से 45 साल के युवा जो पढ़ाई छोड़ चुके हैं या काम ढूँढ रहे हैं।",
      bn: "প্রায় ১৮ থেকে ৪৫ বছরের যুবক-যুবতী যাঁরা পড়া ছেড়েছেন বা কাজ খুঁজছেন।",
    },
    documents: {
      en: ["Aadhaar card", "Last school certificate (if any)", "Photos", "Bank passbook"],
      hi: ["आधार कार्ड", "आखिरी पढ़ाई का प्रमाणपत्र (अगर हो)", "फोटो", "बैंक पासबुक"],
      bn: ["আধার কার্ড", "শেষ পড়াশোনার শংসাপত্র (থাকলে)", "ছবি", "ব্যাঙ্ক পাসবই"],
    },
    steps: {
      en: [
        "Ask at the block office or a nearby training centre about Utkarsh Bangla.",
        "Choose a trade you like.",
        "Register with Aadhaar and photos.",
        "Attend the classes and collect the certificate.",
      ],
      hi: [
        "ब्लॉक दफ्तर या पास के ट्रेनिंग सेंटर में उत्कर्ष बांग्ला के बारे में पूछें।",
        "अपनी पसंद का काम चुनें।",
        "आधार और फोटो से नाम लिखवाएँ।",
        "कक्षा में जाएँ और प्रमाणपत्र लें।",
      ],
      bn: [
        "ব্লক অফিস বা কাছের প্রশিক্ষণ কেন্দ্রে উৎকর্ষ বাংলা নিয়ে জিজ্ঞাসা করুন।",
        "পছন্দের কাজ বেছে নিন।",
        "আধার ও ছবি দিয়ে নাম লেখান।",
        "ক্লাসে যান এবং শংসাপত্র নিন।",
      ],
    },
    rules: {
      minAge: 18,
      maxAge: 45,
      occupations: ["unemployed", "worker", "homemaker", "student"],
    },
  },
  {
    id: "rupashree",
    emoji: "💍",
    name: { en: "Rupashree Prakalpa", hi: "रूपश्री प्रकल्प", bn: "রূপশ্রী প্রকল্প" },
    what: {
      en: "A one-time help of ₹25,000 from the West Bengal government for the marriage of a daughter from a poor family.",
      hi: "गरीब परिवार की बेटी की शादी के लिए पश्चिम बंगाल सरकार से एक बार ₹25,000 की मदद।",
      bn: "গরিব পরিবারের মেয়ের বিয়ের জন্য পশ্চিমবঙ্গ সরকারের তরফে একবার ₹২৫,০০০ সহায়তা।",
    },
    who: {
      en: "Unmarried girls aged 18 or above, living in West Bengal, family income up to about ₹1.5 lakh a year, marrying for the first time.",
      hi: "18 साल या ऊपर की अविवाहित लड़कियाँ, पश्चिम बंगाल की निवासी, परिवार की सालाना आमदनी करीब ₹1.5 लाख तक, पहली शादी।",
      bn: "১৮ বছর বা তার বেশি অবিবাহিত মেয়ে, পশ্চিমবঙ্গের বাসিন্দা, পরিবারের বার্ষিক আয় প্রায় ₹১.৫ লক্ষ পর্যন্ত, প্রথম বিয়ে।",
    },
    documents: {
      en: [
        "Age proof",
        "Aadhaar card",
        "Bank passbook in girl's name",
        "Income declaration",
        "Marriage date proof / invitation",
      ],
      hi: [
        "उम्र का सबूत",
        "आधार कार्ड",
        "लड़की के नाम की बैंक पासबुक",
        "आमदनी का घोषणापत्र",
        "शादी की तारीख का सबूत / कार्ड",
      ],
      bn: [
        "বয়সের প্রমাণ",
        "আধার কার্ড",
        "মেয়ের নামে ব্যাঙ্ক পাসবই",
        "আয়ের ঘোষণাপত্র",
        "বিয়ের তারিখের প্রমাণ / কার্ড",
      ],
    },
    steps: {
      en: [
        "Get the Rupashree form from the BDO, SDO or municipality office.",
        "Apply at least 30 days before the marriage date.",
        "Attach the papers and submit the form.",
        "The money comes into the girl's own bank account.",
      ],
      hi: [
        "बीडीओ, एसडीओ या नगरपालिका दफ्तर से रूपश्री फॉर्म लें।",
        "शादी की तारीख से कम से कम 30 दिन पहले आवेदन करें।",
        "कागज लगाकर फॉर्म जमा करें।",
        "पैसा लड़की के अपने बैंक खाते में आता है।",
      ],
      bn: [
        "বিডিও, এসডিও বা পুরসভা অফিস থেকে রূপশ্রী ফর্ম নিন।",
        "বিয়ের তারিখের অন্তত ৩০ দিন আগে আবেদন করুন।",
        "কাগজপত্র দিয়ে ফর্ম জমা দিন।",
        "টাকা মেয়ের নিজের ব্যাঙ্ক অ্যাকাউন্টে আসে।",
      ],
    },
    rules: { minAge: 18, gender: "female", maxMonthlyIncome: 12500 },
  },
  {
    id: "ujjwala",
    emoji: "🔥",
    name: {
      en: "PM Ujjwala Yojana (free gas connection)",
      hi: "पीएम उज्ज्वला योजना (मुफ्त गैस कनेक्शन)",
      bn: "পিএম উজ্জ্বলা যোজনা (বিনামূল্যে গ্যাস সংযোগ)",
    },
    what: {
      en: "A free LPG gas connection with the first refill and stove for women of poor households, so cooking is safer than a wood chulha.",
      hi: "गरीब परिवार की महिलाओं को मुफ्त एलपीजी गैस कनेक्शन, पहला सिलेंडर और चूल्हा, ताकि लकड़ी के चूल्हे से बचा जा सके।",
      bn: "গরিব পরিবারের মহিলাদের জন্য বিনামূল্যে এলপিজি গ্যাস সংযোগ, প্রথম সিলিন্ডার ও স্টোভ, যাতে কাঠের উনুন থেকে রেহাই মেলে।",
    },
    who: {
      en: "Adult women from poor households who do not already have an LPG connection in the family.",
      hi: "गरीब परिवार की बालिग महिलाएँ, जिनके घर में पहले से एलपीजी कनेक्शन न हो।",
      bn: "গরিব পরিবারের প্রাপ্তবয়স্ক মহিলা, যাঁদের বাড়িতে আগে থেকে এলপিজি সংযোগ নেই।",
    },
    documents: {
      en: [
        "Aadhaar card",
        "Ration card",
        "Bank passbook",
        "Photo",
        "Family declaration (KYC form)",
      ],
      hi: [
        "आधार कार्ड",
        "राशन कार्ड",
        "बैंक पासबुक",
        "फोटो",
        "परिवार का घोषणापत्र (केवाईसी फॉर्म)",
      ],
      bn: [
        "আধার কার্ড",
        "রেশন কার্ড",
        "ব্যাঙ্ক পাসবই",
        "ছবি",
        "পরিবারের ঘোষণাপত্র (কেওয়াইসি ফর্ম)",
      ],
    },
    steps: {
      en: [
        "Go to the nearest gas agency (Indane, Bharat Gas or HP).",
        "Ask for the Ujjwala KYC form.",
        "Give Aadhaar, ration card and bank passbook copies.",
        "Collect the cylinder, stove and the passbook of the connection.",
      ],
      hi: [
        "पास की गैस एजेंसी (इंडेन, भारत गैस या एचपी) जाएँ।",
        "उज्ज्वला केवाईसी फॉर्म माँगें।",
        "आधार, राशन कार्ड और बैंक पासबुक की कॉपी दें।",
        "सिलेंडर, चूल्हा और कनेक्शन की पासबुक लें।",
      ],
      bn: [
        "কাছের গ্যাস এজেন্সিতে (ইন্ডেন, ভারত গ্যাস বা এইচপি) যান।",
        "উজ্জ্বলা কেওয়াইসি ফর্ম চান।",
        "আধার, রেশন কার্ড ও ব্যাঙ্ক পাসবইয়ের নকল দিন।",
        "সিলিন্ডার, স্টোভ ও সংযোগের পাসবই নিন।",
      ],
    },
    rules: { minAge: 18, gender: "female", maxMonthlyIncome: 20000 },
  },
  {
    id: "atal-pension",
    emoji: "🧓",
    name: { en: "Atal Pension Yojana", hi: "अटल पेंशन योजना", bn: "অটল পেনশন যোজনা" },
    what: {
      en: "You put in a small amount every month now and get a fixed pension of ₹1,000 to ₹5,000 a month after age 60.",
      hi: "अभी हर महीने थोड़ी रकम जमा करें और 60 साल के बाद ₹1,000 से ₹5,000 महीने की पक्की पेंशन पाएँ।",
      bn: "এখন প্রতি মাসে অল্প টাকা জমা দিন, ৬০ বছরের পরে মাসে ₹১,০০০ থেকে ₹৫,০০০ নিশ্চিত পেনশন পান।",
    },
    who: {
      en: "Anyone aged 18 to 40 with a bank account who is not an income tax payer.",
      hi: "18 से 40 साल का कोई भी व्यक्ति जिसका बैंक खाता हो और जो आयकर न देता हो।",
      bn: "১৮ থেকে ৪০ বছরের যে কেউ, যাঁর ব্যাঙ্ক অ্যাকাউন্ট আছে এবং যিনি আয়কর দেন না।",
    },
    documents: {
      en: ["Aadhaar card", "Bank account passbook", "Mobile number"],
      hi: ["आधार कार्ड", "बैंक खाता पासबुक", "मोबाइल नंबर"],
      bn: ["আধার কার্ড", "ব্যাঙ্ক অ্যাকাউন্ট পাসবই", "মোবাইল নম্বর"],
    },
    steps: {
      en: [
        "Go to the bank or post office where you have your account.",
        "Ask for the Atal Pension Yojana form.",
        "Choose the pension amount you want and the monthly deposit.",
        "The money is cut from your account automatically every month.",
      ],
      hi: [
        "जिस बैंक या पोस्ट ऑफिस में खाता है वहाँ जाएँ।",
        "अटल पेंशन योजना का फॉर्म माँगें।",
        "कितनी पेंशन चाहिए और हर महीने कितना जमा होगा, चुनें।",
        "पैसा हर महीने खाते से अपने आप कट जाता है।",
      ],
      bn: [
        "যে ব্যাঙ্ক বা পোস্ট অফিসে আপনার অ্যাকাউন্ট আছে সেখানে যান।",
        "অটল পেনশন যোজনার ফর্ম চান।",
        "কত পেনশন চান ও মাসে কত জমা দেবেন বেছে নিন।",
        "প্রতি মাসে টাকা অ্যাকাউন্ট থেকে নিজে থেকেই কাটে।",
      ],
    },
    rules: { minAge: 18, maxAge: 40 },
  },
  {
    id: "jeevan-jyoti-suraksha",
    emoji: "🛡️",
    name: {
      en: "PMJJBY & PMSBY (cheap insurance)",
      hi: "पीएमजेजेबीवाई और पीएमएसबीवाई (सस्ता बीमा)",
      bn: "পিএমজেজেবিওয়াই ও পিএমএসবিওয়াই (সস্তা বিমা)",
    },
    what: {
      en: "Two very cheap insurance covers: life cover of ₹2 lakh for about ₹436 a year, and accident cover of ₹2 lakh for about ₹20 a year.",
      hi: "दो बहुत सस्ते बीमा: साल में करीब ₹436 में ₹2 लाख का जीवन बीमा और करीब ₹20 में ₹2 लाख का दुर्घटना बीमा।",
      bn: "দুটি খুব সস্তা বিমা: বছরে প্রায় ₹৪৩৬-এ ₹২ লক্ষের জীবন বিমা এবং প্রায় ₹২০-এ ₹২ লক্ষের দুর্ঘটনা বিমা।",
    },
    who: {
      en: "Account holders aged 18 to 50 for the life cover, and 18 to 70 for the accident cover.",
      hi: "जीवन बीमा के लिए 18 से 50 साल और दुर्घटना बीमा के लिए 18 से 70 साल के खाताधारक।",
      bn: "জীবন বিমার জন্য ১৮ থেকে ৫০ বছর এবং দুর্ঘটনা বিমার জন্য ১৮ থেকে ৭০ বছরের অ্যাকাউন্টধারী।",
    },
    documents: {
      en: ["Aadhaar card", "Bank account passbook", "Nominee's name and details"],
      hi: ["आधार कार्ड", "बैंक खाता पासबुक", "नॉमिनी का नाम और जानकारी"],
      bn: ["আধার কার্ড", "ব্যাঙ্ক অ্যাকাউন্ট পাসবই", "নমিনির নাম ও তথ্য"],
    },
    steps: {
      en: [
        "Visit your bank branch or bank mitra.",
        "Ask for the PMJJBY and PMSBY consent form.",
        "Write the nominee's name carefully.",
        "The yearly premium is cut from your account; keep the certificate.",
      ],
      hi: [
        "अपनी बैंक शाखा या बैंक मित्र के पास जाएँ।",
        "पीएमजेजेबीवाई और पीएमएसबीवाई का सहमति फॉर्म माँगें।",
        "नॉमिनी का नाम ध्यान से लिखें।",
        "सालाना किस्त खाते से कटती है; प्रमाणपत्र सँभालें।",
      ],
      bn: [
        "নিজের ব্যাঙ্ক শাখা বা ব্যাঙ্ক মিত্রের কাছে যান।",
        "পিএমজেজেবিওয়াই ও পিএমএসবিওয়াই-এর সম্মতি ফর্ম চান।",
        "নমিনির নাম যত্ন করে লিখুন।",
        "বছরের প্রিমিয়াম অ্যাকাউন্ট থেকে কাটে; শংসাপত্র রাখুন।",
      ],
    },
    rules: { minAge: 18, maxAge: 70 },
  },
  {
    id: "ayushman-bharat",
    emoji: "🩺",
    name: {
      en: "Ayushman Bharat (PM-JAY)",
      hi: "आयुष्मान भारत (पीएम-जय)",
      bn: "আয়ুষ্মান ভারত (পিএম-জেএওয়াই)",
    },
    what: {
      en: "Free hospital treatment up to ₹5 lakh a year for the whole family at listed government and private hospitals.",
      hi: "पूरे परिवार के लिए साल में ₹5 लाख तक मुफ्त अस्पताल इलाज, सूची वाले सरकारी और निजी अस्पतालों में।",
      bn: "গোটা পরিবারের জন্য বছরে ₹৫ লক্ষ পর্যন্ত বিনামূল্যে হাসপাতালে চিকিৎসা, তালিকাভুক্ত সরকারি ও বেসরকারি হাসপাতালে।",
    },
    who: {
      en: "Poor and low income families named in the government list, and all senior citizens aged 70 and above.",
      hi: "सरकारी सूची में शामिल गरीब और कम आमदनी वाले परिवार, और 70 साल या ऊपर के सभी बुजुर्ग।",
      bn: "সরকারি তালিকায় থাকা গরিব ও কম আয়ের পরিবার, এবং ৭০ বছর বা তার বেশি বয়সের সব প্রবীণ।",
    },
    documents: {
      en: ["Aadhaar card", "Ration card", "Mobile number", "Family details"],
      hi: ["आधार कार्ड", "राशन कार्ड", "मोबाइल नंबर", "परिवार की जानकारी"],
      bn: ["আধার কার্ড", "রেশন কার্ড", "মোবাইল নম্বর", "পরিবারের তথ্য"],
    },
    steps: {
      en: [
        "Go to a common service centre (CSC) or the help desk in a listed hospital.",
        "Ask them to check if your name is in the list using Aadhaar or ration card.",
        "Give a photo and thumb impression for the Ayushman card.",
        "Carry the card whenever anyone in the family goes to hospital.",
      ],
      hi: [
        "कॉमन सर्विस सेंटर (सीएससी) या सूची वाले अस्पताल के हेल्प डेस्क जाएँ।",
        "आधार या राशन कार्ड से नाम सूची में है या नहीं, जाँच करवाएँ।",
        "आयुष्मान कार्ड के लिए फोटो और अंगूठा दें।",
        "अस्पताल जाते समय कार्ड साथ ले जाएँ।",
      ],
      bn: [
        "কমন সার্ভিস সেন্টার (সিএসসি) বা তালিকাভুক্ত হাসপাতালের হেল্প ডেস্কে যান।",
        "আধার বা রেশন কার্ড দিয়ে নাম তালিকায় আছে কিনা দেখান।",
        "আয়ুষ্মান কার্ডের জন্য ছবি ও টিপছাপ দিন।",
        "হাসপাতালে গেলে কার্ড সঙ্গে নিয়ে যান।",
      ],
    },
    rules: { maxMonthlyIncome: 25000 },
  },
  {
    id: "aikyashree",
    emoji: "📚",
    name: { en: "Aikyashree scholarship", hi: "ऐक्यश्री छात्रवृत्ति", bn: "ঐক্যশ্রী বৃত্তি" },
    what: {
      en: "Scholarship money for students from minority families in West Bengal, from class 1 up to college, to help with fees and books.",
      hi: "पश्चिम बंगाल के अल्पसंख्यक परिवारों के छात्रों के लिए कक्षा 1 से कॉलेज तक छात्रवृत्ति, फीस और किताबों के लिए।",
      bn: "পশ্চিমবঙ্গের সংখ্যালঘু পরিবারের পড়ুয়াদের জন্য প্রথম শ্রেণি থেকে কলেজ পর্যন্ত বৃত্তি, ফি ও বইয়ের খরচে সাহায্য।",
    },
    who: {
      en: "Students from minority communities studying in West Bengal, with family income usually up to ₹2 lakh a year and good attendance.",
      hi: "पश्चिम बंगाल में पढ़ने वाले अल्पसंख्यक समुदाय के छात्र, परिवार की सालाना आमदनी आमतौर पर ₹2 लाख तक और ठीक हाजिरी।",
      bn: "পশ্চিমবঙ্গে পড়া সংখ্যালঘু সম্প্রদায়ের পড়ুয়া, পরিবারের বার্ষিক আয় সাধারণত ₹২ লক্ষ পর্যন্ত এবং ভালো উপস্থিতি।",
    },
    documents: {
      en: [
        "Aadhaar card",
        "Bank passbook in student's name",
        "Last exam marksheet",
        "Income declaration",
        "School / college certificate",
      ],
      hi: [
        "आधार कार्ड",
        "छात्र के नाम की बैंक पासबुक",
        "पिछली परीक्षा की मार्कशीट",
        "आमदनी का घोषणापत्र",
        "स्कूल / कॉलेज का प्रमाणपत्र",
      ],
      bn: [
        "আধার কার্ড",
        "পড়ুয়ার নামে ব্যাঙ্ক পাসবই",
        "গত পরীক্ষার মার্কশিট",
        "আয়ের ঘোষণাপত্র",
        "স্কুল / কলেজের শংসাপত্র",
      ],
    },
    steps: {
      en: [
        "Ask the school or college office about the Aikyashree scholarship.",
        "Apply online on the state scholarship portal with their help.",
        "Give the papers to the institution for checking.",
        "The money comes into the student's own bank account.",
      ],
      hi: [
        "स्कूल या कॉलेज दफ्तर से ऐक्यश्री छात्रवृत्ति के बारे में पूछें।",
        "उनकी मदद से राज्य के छात्रवृत्ति पोर्टल पर ऑनलाइन आवेदन करें।",
        "जाँच के लिए कागज संस्था में जमा करें।",
        "पैसा छात्र के अपने बैंक खाते में आता है।",
      ],
      bn: [
        "স্কুল বা কলেজ অফিসে ঐক্যশ্রী বৃত্তি নিয়ে জিজ্ঞাসা করুন।",
        "তাঁদের সাহায্যে রাজ্যের বৃত্তি পোর্টালে অনলাইনে আবেদন করুন।",
        "যাচাইয়ের জন্য কাগজপত্র প্রতিষ্ঠানে জমা দিন।",
        "টাকা পড়ুয়ার নিজের ব্যাঙ্ক অ্যাকাউন্টে আসে।",
      ],
    },
    rules: { maxAge: 30, occupations: ["student"], maxMonthlyIncome: 16600 },
  },
];

export type QuizAnswers = {
  age: number;
  income: number;
  gender: "female" | "male" | "other";
  occupation: string;
};

export function matchSchemes(a: QuizAnswers): Scheme[] {
  return SCHEMES.filter((s) => {
    const r = s.rules;
    if (r.minAge !== undefined && a.age < r.minAge) return false;
    if (r.maxAge !== undefined && a.age > r.maxAge) return false;
    if (r.gender && r.gender !== a.gender) return false;
    if (r.maxMonthlyIncome !== undefined && a.income > r.maxMonthlyIncome) return false;
    if (r.occupations && !r.occupations.includes(a.occupation)) return false;
    return true;
  });
}
