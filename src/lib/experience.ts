import type { Lang, Tri } from "./i18n";

export type Persona = "woman" | "teen" | "senior";

export type ScamStory = {
  id: string;
  title: Tri;
  story: Tri;
  lesson: Tri;
  signs?: Tri[];
  steps?: Tri[];
};

export const SCAM_STORIES: ScamStory[] = [
  {
    id: "kyc-call",
    title: { en: "The urgent KYC call", hi: "जल्दी वाला KYC फोन", bn: "জরুরি KYC ফোন" },
    story: {
      en: "Priya got a call saying her account would close today. The caller asked for her OTP to ‘finish KYC’. Priya ended the call and visited her branch instead.",
      hi: "प्रिया को फोन आया कि आज उसका खाता बंद हो जाएगा। फोन करने वाले ने ‘KYC पूरा करने’ के लिए OTP माँगा। प्रिया ने फोन काटकर बैंक जाना ठीक समझा।",
      bn: "প্রিয়াকে ফোন করে বলা হল, আজই তাঁর অ্যাকাউন্ট বন্ধ হবে। ‘KYC শেষ করতে’ OTP চাওয়া হল। প্রিয়া ফোন কেটে নিজে ব্যাঙ্কে গেলেন।",
    },
    lesson: {
      en: "Pause. Banks never ask for an OTP on a call.",
      hi: "रुकिए। बैंक फोन पर OTP नहीं माँगता।",
      bn: "থামুন। ব্যাঙ্ক ফোনে OTP চায় না।",
    },
    signs: [
      { en: "“Today only”", hi: "“बस आज ही”", bn: "“আজই শেষ দিন”" },
      { en: "Asks for an OTP", hi: "OTP माँगता है", bn: "OTP চায়" },
    ],
    steps: [
      { en: "Hang up", hi: "फोन काटें", bn: "ফোন কেটে দিন" },
      {
        en: "Call the number on your passbook or card",
        hi: "पासबुक या कार्ड पर लिखे नंबर पर फोन करें",
        bn: "পাসবই বা কার্ডে লেখা নম্বরে ফোন করুন",
      },
    ],
  },
  {
    id: "fake-agent",
    title: {
      en: "The paid scheme agent",
      hi: "पैसे माँगने वाला योजना एजेंट",
      bn: "টাকা চাওয়া প্রকল্প এজেন্ট",
    },
    story: {
      en: "Mina was promised a government payment if she first paid an agent ₹500. She checked at a government camp (Jan Kalyan Shivir) and learned there was no such fee.",
      hi: "मीना से कहा गया कि पहले एजेंट को ₹500 दें, फिर सरकारी पैसा मिलेगा। सरकारी शिविर (जन कल्याण शिविर) में पता चला कि ऐसी कोई फीस नहीं थी।",
      bn: "মিনাকে বলা হল, আগে এজেন্টকে ₹৫০০ দিলে সরকারি টাকা পাবেন। সরকারি শিবিরে (জনকল্যাণ শিবির) জেনে নিলেন, এমন কোনও ফি নেই।",
    },
    lesson: {
      en: "Use official counters and ask for a receipt.",
      hi: "सरकारी काउंटर पर जाएँ और रसीद लें।",
      bn: "সরকারি কাউন্টারে যান এবং রসিদ নিন।",
    },
    signs: [
      { en: "Money before help", hi: "मदद से पहले पैसे", bn: "সাহায্যের আগে টাকা" },
      { en: "Promises approval", hi: "मंज़ूरी का वादा", bn: "মঞ্জুরির কথা দেয়" },
    ],
    steps: [
      { en: "Go to the counter yourself", hi: "खुद काउंटर पर जाएँ", bn: "নিজে কাউন্টারে যান" },
      { en: "Take a receipt", hi: "रसीद लें", bn: "রসিদ নিন" },
    ],
  },
  {
    id: "screen-share",
    title: {
      en: "The screen-share request",
      hi: "स्क्रीन दिखाने की माँग",
      bn: "স্ক্রিন দেখানোর অনুরোধ",
    },
    story: {
      en: "A caller asked Arun to install an app so they could ‘fix’ his UPI. He did not install it. A screen-share app can let strangers see secret banking details.",
      hi: "एक फोन करने वाले ने अरुण से UPI ‘ठीक’ करने के लिए ऐप डालने को कहा। अरुण ने ऐप नहीं डाला। स्क्रीन-शेयर ऐप से अनजान लोग बैंक की गुप्त बातें देख सकते हैं।",
      bn: "একজন ফোন করে অরুণকে UPI ‘ঠিক করতে’ একটি অ্যাপ বসাতে বলল। অরুণ তা করেননি। স্ক্রিন-শেয়ার অ্যাপ দিয়ে অচেনা লোক গোপন ব্যাঙ্ক তথ্য দেখতে পারে।",
    },
    lesson: {
      en: "Never install an app because a stranger calls.",
      hi: "अनजान फोन पर कोई ऐप न डालें।",
      bn: "অচেনা কারও ফোনে কোনও অ্যাপ বসাবেন না।",
    },
    signs: [
      { en: "Asks you to install an app", hi: "ऐप डालने को कहता है", bn: "অ্যাপ বসাতে বলে" },
      {
        en: "Stays on the call while you do it",
        hi: "करते समय फोन पर रहता है",
        bn: "কাজটি করার সময় ফোনে থাকে",
      },
    ],
    steps: [
      { en: "Do not install it", hi: "ऐप न डालें", bn: "অ্যাপ বসাবেন না" },
      {
        en: "If you did: switch off the internet and call the bank",
        hi: "डाल दिया हो तो इंटरनेट बंद करें और बैंक को फोन करें",
        bn: "বসিয়ে ফেললে ইন্টারনেট বন্ধ করে ব্যাঙ্কে ফোন করুন",
      },
    ],
  },
  {
    id: "fake-job",
    title: {
      en: "The job that asks for a deposit",
      hi: "जमा माँगने वाली नौकरी",
      bn: "জমা চাওয়া চাকরি",
    },
    story: {
      en: "Rafiq was offered work packing boxes at home. First he had to pay ₹1,200 for a ‘registration kit’. He asked for the office address and the caller stopped answering.",
      hi: "रफीक को घर बैठे डिब्बे पैक करने का काम मिला। पहले ‘पंजीकरण किट’ के ₹1,200 माँगे गए। दफ्तर का पता पूछा तो फोन उठना बंद हो गया।",
      bn: "রফিককে বাড়িতে বসে বাক্স প্যাক করার কাজ দেওয়া হল। আগে ‘রেজিস্ট্রেশন কিট’-এর জন্য ₹১,২০০ চাইল। অফিসের ঠিকানা জানতে চাইতেই ফোন ধরা বন্ধ।",
    },
    lesson: {
      en: "A real job pays you. You do not pay for it.",
      hi: "असली नौकरी आपको पैसे देती है। आप उसे नहीं देते।",
      bn: "আসল চাকরি আপনাকে টাকা দেয়। আপনি তাকে দেন না।",
    },
    signs: [
      { en: "A fee before any work", hi: "काम से पहले फीस", bn: "কাজের আগেই ফি" },
      {
        en: "No office you can visit",
        hi: "कोई दफ्तर नहीं जहाँ जा सकें",
        bn: "যাওয়ার মতো কোনও অফিস নেই",
      },
    ],
    steps: [
      {
        en: "Ask for the address and visit",
        hi: "पता माँगें और जाकर देखें",
        bn: "ঠিকানা চেয়ে নিজে গিয়ে দেখুন",
      },
      {
        en: "Never send your ID on WhatsApp",
        hi: "WhatsApp पर पहचान पत्र न भेजें",
        bn: "WhatsApp-এ পরিচয়পত্র পাঠাবেন না",
      },
    ],
  },
  {
    id: "loan-app",
    title: { en: "The five-minute loan", hi: "पाँच मिनट का कर्ज", bn: "পাঁচ মিনিটের ঋণ" },
    story: {
      en: "Sabita borrowed ₹3,000 from an app that asked to read her contacts. A week later it wanted ₹5,000 and rang her relatives. She stopped paying more, kept screenshots and complained.",
      hi: "सबिता ने एक ऐप से ₹3,000 लिए, जिसने उसके संपर्क पढ़ने की अनुमति माँगी। हफ्ते भर में ₹5,000 माँगे और रिश्तेदारों को फोन किए। उसने और पैसे देना बंद किया, स्क्रीनशॉट रखे और शिकायत की।",
      bn: "সবিতা একটি অ্যাপ থেকে ₹৩,০০০ ধার নিলেন, যেটি তাঁর কনট্যাক্ট দেখার অনুমতি চেয়েছিল। এক সপ্তাহে ₹৫,০০০ চাইল, আত্মীয়দেরও ফোন করল। তিনি আর টাকা দেননি, স্ক্রিনশট রেখে অভিযোগ করলেন।",
    },
    lesson: {
      en: "Ask which bank or registered lender is behind the app before you borrow.",
      hi: "कर्ज लेने से पहले पूछें कि ऐप के पीछे कौन सा बैंक या पंजीकृत संस्था है।",
      bn: "ধার নেওয়ার আগে জেনে নিন অ্যাপের পিছনে কোন ব্যাঙ্ক বা নথিভুক্ত সংস্থা আছে।",
    },
    signs: [
      {
        en: "Wants your contacts and photos",
        hi: "संपर्क और फोटो माँगता है",
        bn: "কনট্যাক্ট ও ছবি দেখতে চায়",
      },
      { en: "No written rate", hi: "ब्याज लिखकर नहीं देता", bn: "সুদের হার লিখে দেয় না" },
    ],
    steps: [
      { en: "Keep screenshots", hi: "स्क्रीनशॉट रखें", bn: "স্ক্রিনশট রাখুন" },
      {
        en: "Report on RBI Sachet or cybercrime.gov.in",
        hi: "RBI सचेत या cybercrime.gov.in पर शिकायत करें",
        bn: "RBI সচেত বা cybercrime.gov.in-এ অভিযোগ জানান",
      },
    ],
  },
  {
    id: "video-police",
    title: { en: "The policeman on video", hi: "वीडियो पर पुलिसवाला", bn: "ভিডিয়োতে পুলিশ" },
    story: {
      en: "A man in uniform told Tapan by video that a parcel in his name held drugs, and that he must stay on the call and move his savings to a ‘safe account’. Tapan called his daughter, and they went to the local police station.",
      hi: "वर्दी पहने एक आदमी ने वीडियो पर तपन से कहा कि उनके नाम के पार्सल में नशा मिला है, फोन न काटें और बचत ‘सुरक्षित खाते’ में भेजें। तपन ने बेटी को फोन किया और दोनों थाने गए।",
      bn: "উর্দি পরা একজন ভিডিয়োয় তপনকে বলল, তাঁর নামের পার্সেলে মাদক মিলেছে, ফোন কাটা চলবে না, সঞ্চয় ‘নিরাপদ অ্যাকাউন্টে’ পাঠাতে হবে। তপন মেয়েকে ফোন করলেন, দুজনে থানায় গেলেন।",
    },
    lesson: {
      en: "Police do not arrest anyone over video or ask for money to clear a name.",
      hi: "पुलिस वीडियो पर गिरफ्तार नहीं करती और नाम साफ करने के पैसे नहीं माँगती।",
      bn: "পুলিশ ভিডিয়োয় গ্রেফতার করে না, নাম পরিষ্কার করতে টাকাও চায় না।",
    },
    signs: [
      {
        en: "You must not tell anyone",
        hi: "किसी को बताने से रोकता है",
        bn: "কাউকে বলতে বারণ করে",
      },
      { en: "A ‘safe account’", hi: "‘सुरक्षित खाता’", bn: "‘নিরাপদ অ্যাকাউন্ট’" },
    ],
    steps: [
      {
        en: "Hang up and tell your family",
        hi: "फोन काटें और घरवालों को बताएँ",
        bn: "ফোন কেটে বাড়ির লোককে বলুন",
      },
      { en: "Go to your own police station", hi: "अपने थाने जाएँ", bn: "নিজের এলাকার থানায় যান" },
    ],
  },
];

export const OFFICIAL_SOURCES = {
  westBengal: "https://jks.wb.gov.in/",
  myScheme: "https://www.myscheme.gov.in/",
  socialSecurity: "https://socialsecurity.wb.gov.in/",
};
