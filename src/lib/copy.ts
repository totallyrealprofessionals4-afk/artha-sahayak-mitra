import type { Lang, Tri } from "./i18n";

/**
 * Interface text shared by the website and the native app.
 * New Hindi and Bengali lines here still need a native-speaker check: see TRANSLATION_REVIEW.md.
 */
const s = (en: string, hi: string, bn: string): Tri => ({ en, hi, bn });

export const COPY = {
  // Navigation
  home: s("Home", "होम", "হোম"),
  schemes: s("Schemes", "योजनाएँ", "প্রকল্প"),
  applications: s("Applications", "आवेदन", "আবেদন"),
  learn: s("Learn", "सीखें", "শিখুন"),
  more: s("More", "और", "আরও"),
  safety: s("Money safety", "पैसे की सुरक्षा", "টাকার সুরক্ষা"),
  workshops: s("Workshops", "कार्यशालाएँ", "কর্মশালা"),
  help: s("Ask a question", "सवाल पूछें", "প্রশ্ন করুন"),
  settings: s("Settings", "सेटिंग", "সেটিংস"),
  about: s("About us", "हमारे बारे में", "আমাদের কথা"),
  privacy: s("Privacy", "गोपनीयता", "গোপনীয়তা"),
  library: s("Workshop handouts", "कार्यशाला की सामग्री", "কর্মশালার কাগজপত্র"),
  language: s("Language", "भाषा", "ভাষা"),
  back: s("Back", "वापस", "ফিরে যান"),
  next: s("Next", "आगे", "পরের ধাপ"),
  retry: s("Try again", "फिर कोशिश करें", "আবার চেষ্টা করুন"),
  loading: s("Loading…", "लोड हो रहा है…", "লোড হচ্ছে…"),
  save: s("Save", "सहेजें", "রেখে দিন"),
  saved: s("Saved", "सहेजा गया", "রাখা হয়েছে"),
  share: s("Share", "भेजें", "পাঠান"),
  cancel: s("Cancel", "रद्द करें", "বাতিল"),
  yes: s("Yes", "हाँ", "হ্যাঁ"),
  no: s("No", "नहीं", "না"),
  offline: s(
    "No internet. You can still read saved lessons and schemes.",
    "इंटरनेट नहीं है। सहेजे हुए पाठ और योजनाएँ पढ़ सकते हैं।",
    "ইন্টারনেট নেই। রাখা পাঠ ও প্রকল্প পড়তে পারবেন।",
  ),

  // Independence and limits
  independent: s(
    "Independent project. Not a government service.",
    "स्वतंत्र परियोजना। सरकारी सेवा नहीं।",
    "স্বাধীন উদ্যোগ। সরকারি পরিষেবা নয়।",
  ),
  limits: s(
    "We explain schemes and help you get your papers ready. You submit the application yourself at the official office, camp or website. Officials decide who qualifies.",
    "हम योजना समझाते हैं और कागज तैयार करने में मदद करते हैं। आवेदन आप खुद सरकारी दफ्तर, शिविर या वेबसाइट पर जमा करते हैं। कौन पात्र है, यह अधिकारी तय करते हैं।",
    "আমরা প্রকল্প বুঝিয়ে দিই আর কাগজ গুছিয়ে নিতে সাহায্য করি। আবেদন আপনি নিজে সরকারি অফিস, শিবির বা ওয়েবসাইটে জমা দেন। কে যোগ্য, তা আধিকারিকরাই ঠিক করেন।",
  ),
  neverType: s(
    "Do not write your Aadhaar, bank account, OTP or PIN here.",
    "यहाँ आधार, बैंक खाता, OTP या PIN न लिखें।",
    "এখানে আধার, ব্যাঙ্ক অ্যাকাউন্ট, OTP বা PIN লিখবেন না।",
  ),
  sensitiveBlocked: s(
    "That looks like an ID, bank number or OTP, so it was not saved or sent.",
    "यह पहचान, बैंक नंबर या OTP जैसा लगा, इसलिए सहेजा या भेजा नहीं गया।",
    "এটি পরিচয়পত্র, ব্যাঙ্ক নম্বর বা OTP-র মতো, তাই রাখা বা পাঠানো হয়নি।",
  ),
  unconfirmed: s(
    "Some details here are not confirmed yet. Check with the official source before you apply.",
    "यहाँ की कुछ बातें अभी पक्की नहीं हुई हैं। आवेदन से पहले सरकारी स्रोत से जाँच लें।",
    "এখানকার কিছু তথ্য এখনও যাচাই হয়নি। আবেদনের আগে সরকারি সূত্রে দেখে নিন।",
  ),
  rulesChange: s(
    "Rules and amounts change. Check with the official source before you apply.",
    "नियम और राशि बदलते हैं। आवेदन से पहले सरकारी स्रोत से जाँच लें।",
    "নিয়ম আর টাকার পরিমাণ বদলায়। আবেদনের আগে সরকারি সূত্রে দেখে নিন।",
  ),
  updated: s("Details from", "जानकारी की तारीख", "তথ্যের তারিখ"),
  offlineCopy: s(
    "Saved copy. It may not be the latest.",
    "सहेजी हुई प्रति। यह सबसे नई न भी हो।",
    "রাখা কপি। সবচেয়ে নতুন না-ও হতে পারে।",
  ),
  languagePending: s(
    "This language is not translated yet, so you see Hindi.",
    "इस भाषा का अनुवाद अभी बाकी है, इसलिए हिंदी दिख रही है।",
    "এই ভাষায় অনুবাদ এখনও হয়নি, তাই হিন্দি দেখানো হচ্ছে।",
  ),

  // Home
  homeTitle: s(
    "Money and scheme help, in plain words",
    "पैसे और योजनाओं की बात, आसान शब्दों में",
    "টাকা আর সরকারি প্রকল্পের কথা, সহজ ভাষায়",
  ),
  chooseLanguage: s(
    "Which language do you read?",
    "आप कौन सी भाषा पढ़ते हैं?",
    "আপনি কোন ভাষায় পড়েন?",
  ),
  nextStep: s("Your next step", "आपका अगला कदम", "আপনার পরের কাজ"),
  collectPapers: s("Papers for {name}", "{name} के कागज", "{name}: কাগজপত্র"),
  papersReady: s(
    "{ready} of {total} papers ready",
    "{total} में से {ready} कागज तैयार",
    "{total}টির মধ্যে {ready}টি কাগজ তৈরি",
  ),
  continueLabel: s("Continue", "जारी रखें", "চালিয়ে যান"),
  submitReady: s("Papers for {name} are ready", "{name} के कागज तैयार हैं", "{name}: কাগজ তৈরি"),
  submitWhere: s("See where to submit", "देखें कहाँ जमा करें", "কোথায় জমা দেবেন দেখুন"),
  readLesson: s("Read the lesson", "पाठ पढ़ें", "পাঠটি পড়ুন"),
  minutes: s("{n} short steps", "{n} छोटे कदम", "{n}টি ছোট ধাপ"),
  findTitle: s(
    "See which schemes may suit your family",
    "देखें कौन सी योजनाएँ आपके परिवार के काम की हैं",
    "কোন প্রকল্প আপনার পরিবারের কাজে লাগতে পারে দেখুন",
  ),
  findBody: s(
    "Seven short questions. We do not ask your name.",
    "सात छोटे सवाल। हम नाम नहीं पूछते।",
    "সাতটি ছোট প্রশ্ন। নাম জানতে চাই না।",
  ),
  findSchemes: s("Find schemes for me", "मेरे लिए योजनाएँ खोजें", "আমার জন্য প্রকল্প খুঁজুন"),
  schemesRow: s(
    "Pensions, health, scholarships and savings",
    "पेंशन, स्वास्थ्य, छात्रवृत्ति और बचत",
    "ভাতা, স্বাস্থ্য, বৃত্তি ও সঞ্চয়",
  ),
  applicationsRow: s(
    "Papers you are getting ready",
    "जो कागज आप तैयार कर रहे हैं",
    "যে কাগজ গুছিয়ে নিচ্ছেন",
  ),
  learnRow: s(
    "{done} of {total} lessons read",
    "{total} में से {done} पाठ पढ़े",
    "{total}টির মধ্যে {done}টি পাঠ পড়া হয়েছে",
  ),
  safetyRow: s(
    "Spot a scam and know who to call",
    "ठगी पहचानें और जानें किसे फोन करें",
    "প্রতারণা চিনুন, কাকে ফোন করবেন জানুন",
  ),
  workshopsRow: s("Dates and registration", "तारीखें और पंजीकरण", "তারিখ ও নাম লেখানো"),
  helpRow: s(
    "Computer-written answers. Optional.",
    "कंप्यूटर के लिखे जवाब। ज़रूरी नहीं।",
    "কম্পিউটারের লেখা উত্তর। ইচ্ছে হলে ব্যবহার করুন।",
  ),
  lostMoney: s(
    "Lost money to a scam? Call your bank and 1930 now.",
    "ठगी में पैसे गए? अभी अपने बैंक और 1930 पर फोन करें।",
    "প্রতারণায় টাকা গেছে? এখনই ব্যাঙ্কে আর ১৯৩০ নম্বরে ফোন করুন।",
  ),
  call1930: s("Call 1930", "1930 पर फोन करें", "১৯৩০-এ ফোন করুন"),

  // Schemes
  searchSchemes: s("Search schemes", "योजना खोजें", "প্রকল্প খুঁজুন"),
  all: s("All", "सभी", "সব"),
  westBengal: s("West Bengal", "पश्चिम बंगाल", "পশ্চিমবঙ্গ"),
  national: s("All India", "पूरा भारत", "সারা ভারত"),
  savedOnly: s("Saved", "सहेजी हुई", "রেখে দেওয়া"),
  noResults: s(
    "No scheme matches this search.",
    "इस खोज से कोई योजना नहीं मिली।",
    "এই খোঁজে কোনও প্রকল্প পাওয়া যায়নি।",
  ),
  noSaved: s(
    "You have not saved any schemes yet.",
    "आपने अभी कोई योजना नहीं सहेजी।",
    "এখনও কোনও প্রকল্প রেখে দেননি।",
  ),
  clearFilters: s("Show all schemes", "सभी योजनाएँ दिखाएँ", "সব প্রকল্প দেখান"),
  who: s("Who it is for", "किसके लिए है", "কাদের জন্য"),
  papers: s("Papers needed", "ज़रूरी कागज", "যে কাগজ লাগবে"),
  howToApply: s("How to apply", "आवेदन कैसे करें", "কীভাবে আবেদন করবেন"),
  officialSources: s("Official sources", "सरकारी स्रोत", "সরকারি সূত্র"),
  opensOfficial: s("Opens the official website", "सरकारी वेबसाइट खुलेगी", "সরকারি ওয়েবসাইট খুলবে"),
  cost: s("Cost", "खर्च", "খরচ"),
  free: s("Free to apply", "आवेदन मुफ्त है", "আবেদন করতে টাকা লাগে না"),
  startPreparing: s("Prepare my papers", "कागज तैयार करें", "কাগজ গুছিয়ে নিন"),
  noAgent: s(
    "Do not pay an agent. Ask for a receipt when you submit.",
    "एजेंट को पैसे न दें। जमा करते समय रसीद लें।",
    "এজেন্টকে টাকা দেবেন না। জমা দেওয়ার সময় রসিদ নিন।",
  ),
  campDates: s(
    "Camp dates are announced locally. Ask your panchayat or ward office.",
    "शिविर की तारीखें स्थानीय रूप से घोषित होती हैं। पंचायत या वार्ड कार्यालय से पूछें।",
    "শিবিরের তারিখ স্থানীয়ভাবে জানানো হয়। পঞ্চায়েত বা ওয়ার্ড অফিসে জিজ্ঞাসা করুন।",
  ),

  // Finder
  resultsTitle: s("Schemes to look at first", "पहले ये योजनाएँ देखें", "আগে এই প্রকল্পগুলি দেখুন"),
  resultsNote: s(
    "This is a guide, not an approval. Officials decide.",
    "यह सिर्फ जानकारी है, मंज़ूरी नहीं। फैसला अधिकारी करते हैं।",
    "এটি শুধু ধারণা, অনুমোদন নয়। সিদ্ধান্ত আধিকারিকদের।",
  ),
  noMatches: s(
    "We did not find a close match. Your panchayat or ward office can tell you more.",
    "कोई नज़दीकी योजना नहीं मिली। पंचायत या वार्ड कार्यालय से पूछ सकते हैं।",
    "কাছাকাছি কোনও প্রকল্প পাওয়া যায়নি। পঞ্চায়েত বা ওয়ার্ড অফিসে জেনে নিতে পারেন।",
  ),
  answersPrivate: s(
    "Your answers stay on this phone.",
    "आपके जवाब इसी फोन पर रहते हैं।",
    "আপনার উত্তর এই ফোনেই থাকে।",
  ),
  startAgain: s("Start again", "फिर से शुरू करें", "আবার শুরু করুন"),
  qAge: s("How old is the person?", "उम्र कितनी है?", "বয়স কত?"),
  qGender: s("Woman, man or other?", "महिला, पुरुष या अन्य?", "মহিলা, পুরুষ না অন্য?"),
  qPlace: s(
    "Do they live in West Bengal?",
    "क्या पश्चिम बंगाल में रहते हैं?",
    "পশ্চিমবঙ্গে থাকেন?",
  ),
  qStudent: s("Are they studying now?", "क्या अभी पढ़ाई चल रही है?", "এখন পড়াশোনা করছেন?"),
  qWidow: s("Has her husband died?", "क्या पति का निधन हो चुका है?", "স্বামী কি মারা গেছেন?"),
  qIncome: s(
    "About how much does the whole family earn in a month?",
    "पूरे परिवार की महीने की कमाई लगभग कितनी है?",
    "পুরো পরিবারের মাসিক আয় মোটামুটি কত?",
  ),
  qBank: s("Do they have a bank account?", "क्या बैंक खाता है?", "ব্যাঙ্ক অ্যাকাউন্ট আছে?"),
  woman: s("Woman", "महिला", "মহিলা"),
  man: s("Man", "पुरुष", "পুরুষ"),
  other: s("Other", "अन्य", "অন্য"),
  incUnder10: s("Under ₹10,000", "₹10,000 से कम", "₹১০,০০০-এর কম"),
  inc10to25: s("₹10,000 to ₹25,000", "₹10,000 से ₹25,000", "₹১০,০০০ থেকে ₹২৫,০০০"),
  inc25to50: s("₹25,000 to ₹50,000", "₹25,000 से ₹50,000", "₹২৫,০০০ থেকে ₹৫০,০০০"),
  incOver50: s("Over ₹50,000", "₹50,000 से ज़्यादा", "₹৫০,০০০-এর বেশি"),
  ageHint: s("Type the age in years", "उम्र साल में लिखें", "বয়স বছরে লিখুন"),
  ageError: s(
    "Enter an age between 1 and 119.",
    "1 से 119 के बीच उम्र लिखें।",
    "১ থেকে ১১৯-এর মধ্যে বয়স লিখুন।",
  ),

  // Applications
  prepTitle: s("Preparation", "तैयारी", "প্রস্তুতি"),
  noPrep: s(
    "Choose a scheme and tick off each paper as you find it. Your list will appear here.",
    "एक योजना चुनें और हर कागज मिलने पर टिक करें। आपकी सूची यहाँ दिखेगी।",
    "একটি প্রকল্প বেছে নিন, কাগজ হাতে এলে টিক দিন। আপনার তালিকা এখানে দেখা যাবে।",
  ),
  chooseScheme: s("Choose a scheme", "योजना चुनें", "প্রকল্প বেছে নিন"),
  tickPapers: s(
    "Tick each paper when you have it",
    "कागज मिल जाए तो टिक करें",
    "কাগজ হাতে এলে টিক দিন",
  ),
  copyDetails: s(
    "Details to copy onto the form",
    "फॉर्म पर लिखने के लिए जानकारी",
    "ফর্মে লেখার জন্য তথ্য",
  ),
  detailsPrivate: s(
    "Optional. Saved on this phone only.",
    "ज़रूरी नहीं। सिर्फ इसी फोन पर रहता है।",
    "ইচ্ছে হলে লিখুন। শুধু এই ফোনেই থাকে।",
  ),
  name: s("Name", "नाम", "নাম"),
  age: s("Age", "उम्र", "বয়স"),
  district: s("District", "जिला", "জেলা"),
  family: s("People in the family", "परिवार में लोग", "পরিবারে কতজন"),
  phone: s("Phone", "फोन", "ফোন"),
  optional: s("optional", "वैकल्पिक", "ঐচ্ছিক"),
  whereSubmit: s("Where to submit", "कहाँ जमा करें", "কোথায় জমা দেবেন"),
  afterSubmit: s("After you submit", "जमा करने के बाद", "জমা দেওয়ার পরে"),
  receiptNumber: s("Receipt or reference number", "रसीद या संदर्भ नंबर", "রসিদ বা রেফারেন্স নম্বর"),
  markSubmitted: s("I have submitted it", "मैंने जमा कर दिया", "জমা দিয়েছি"),
  submittedOn: s(
    "You marked this as submitted on {date}",
    "आपने {date} को जमा किया लिखा",
    "আপনি {date} তারিখে জমা দিয়েছেন বলে লিখেছেন",
  ),
  undoSubmitted: s("Not submitted yet", "अभी जमा नहीं किया", "এখনও জমা দিইনি"),
  sharePack: s("Share this list", "यह सूची भेजें", "এই তালিকা পাঠান"),
  removePrep: s("Remove from this phone", "इस फोन से हटाएँ", "এই ফোন থেকে মুছুন"),
  removeConfirm: s(
    "Remove your ticks and details for this scheme?",
    "इस योजना के टिक और जानकारी हटाएँ?",
    "এই প্রকল্পের টিক ও তথ্য মুছে ফেলবেন?",
  ),
  askTeam: s(
    "Ask our team to call you",
    "हमारी टीम से फोन करने को कहें",
    "আমাদের দলকে ফোন করতে বলুন",
  ),
  accountApps: s(
    "Applications saved in your account",
    "आपके खाते में सहेजे आवेदन",
    "আপনার অ্যাকাউন্টে রাখা আবেদন",
  ),
  callTime: s("Best time to call", "फोन का सही समय", "ফোন করার সুবিধাজনক সময়"),
  callConsent: s(
    "The Artha Sahayak team may call me about this. It is free.",
    "अर्थ सहायक टीम मुझे इस बारे में फोन कर सकती है। यह मुफ्त है।",
    "এই বিষয়ে অর্থ সহায়ক দল আমাকে ফোন করতে পারে। এতে টাকা লাগে না।",
  ),
  callDone: s(
    "Request received. We will try to call you. We cannot promise that a scheme will be approved.",
    "अनुरोध मिल गया। हम फोन करने की कोशिश करेंगे। योजना मंज़ूर होने का वादा नहीं कर सकते।",
    "অনুরোধ পেয়েছি। আমরা ফোন করার চেষ্টা করব। প্রকল্প অনুমোদনের কথা দিতে পারি না।",
  ),
  callInvalid: s(
    "Add your first name and phone number, and tick the box.",
    "नाम और फोन नंबर लिखें, और बॉक्स पर टिक करें।",
    "নাম ও ফোন নম্বর লিখুন, আর বক্সে টিক দিন।",
  ),
  send: s("Send", "भेजें", "পাঠান"),
  sending: s("Sending…", "भेज रहे हैं…", "পাঠানো হচ্ছে…"),
  notSent: s(
    "Not sent. Check your internet and try again. Your answers are still here.",
    "नहीं भेजा गया। इंटरनेट देखें और फिर कोशिश करें। आपकी लिखी बातें यहीं हैं।",
    "পাঠানো যায়নি। ইন্টারনেট দেখে আবার চেষ্টা করুন। যা লিখেছেন, এখানেই আছে।",
  ),

  // Learn
  lessonsTitle: s("Lessons", "पाठ", "পাঠ"),
  currentTopic: s(
    "Workshop topic until {date}",
    "{date} तक कार्यशाला का विषय",
    "{date} পর্যন্ত কর্মশালার বিষয়",
  ),
  allLessons: s("All lessons", "सभी पाठ", "সব পাঠ"),
  read: s("Read", "पढ़ा", "পড়া হয়েছে"),
  finish: s("Mark as read", "पढ़ लिया", "পড়া হয়ে গেছে"),
  stepOf: s("Step {n} of {total}", "{total} में से कदम {n}", "{total}টির মধ্যে ধাপ {n}"),
  listen: s("Listen", "सुनें", "শুনুন"),
  stop: s("Stop", "रोकें", "থামান"),
  lessonMissing: s(
    "This lesson is no longer available.",
    "यह पाठ अब उपलब्ध नहीं है।",
    "এই পাঠটি আর নেই।",
  ),

  // Safety
  safetyTitle: s(
    "Stop, check, then decide",
    "रुकें, जाँचें, फिर तय करें",
    "থামুন, দেখে নিন, তারপর ঠিক করুন",
  ),
  examples: s("How these scams work", "ये ठगी कैसे होती है", "এই প্রতারণা কীভাবে হয়"),
  examplesNote: s(
    "Example situations with invented names.",
    "उदाहरण हैं, नाम काल्पनिक हैं।",
    "উদাহরণ মাত্র, নামগুলি কাল্পনিক।",
  ),
  reportToTeam: s(
    "Tell our team about a scam",
    "हमारी टीम को ठगी के बारे में बताएँ",
    "প্রতারণার কথা আমাদের দলকে জানান",
  ),
  reportNote: s(
    "This helps us plan workshops. It is not a police complaint.",
    "इससे हमें कार्यशाला की तैयारी में मदद मिलती है। यह पुलिस शिकायत नहीं है।",
    "এতে কর্মশালার প্রস্তুতিতে সুবিধা হয়। এটি পুলিশে অভিযোগ নয়।",
  ),
  cybercrime: s(
    "Report at cybercrime.gov.in",
    "cybercrime.gov.in पर रिपोर्ट करें",
    "cybercrime.gov.in-এ অভিযোগ জানান",
  ),
  scamType: s("Type of scam", "ठगी का प्रकार", "প্রতারণার ধরন"),
  scamUpi: s("UPI or payment", "UPI या भुगतान", "UPI বা পেমেন্ট"),
  scamBank: s("Bank or KYC", "बैंक या KYC", "ব্যাঙ্ক বা KYC"),
  scamScheme: s("Fake scheme", "नकली योजना", "ভুয়ো প্রকল্প"),
  scamOnline: s("Online shopping", "ऑनलाइन खरीदारी", "অনলাইন কেনাকাটা"),
  whatHappened: s("What happened?", "क्या हुआ?", "কী ঘটেছে?"),
  amountLost: s("Money lost in ₹", "₹ में नुकसान", "কত টাকা গেছে (₹)"),
  suspect: s("Scammer’s phone or website", "ठग का फोन या वेबसाइट", "প্রতারকের ফোন বা ওয়েবসাইট"),
  yourContact: s("Your phone or email", "आपका फोन या ईमेल", "আপনার ফোন বা ইমেল"),
  reportConsent: s(
    "Send these details to the workshop team. They are stored privately online.",
    "यह जानकारी कार्यशाला टीम को भेजें। यह ऑनलाइन निजी रूप से रखी जाएगी।",
    "এই তথ্য কর্মশালার দলকে পাঠান। এগুলি অনলাইনে গোপনে রাখা হবে।",
  ),
  reportInvalid: s(
    "Describe what happened in at least 20 characters, check any phone or email, and tick the box.",
    "कम से कम 20 अक्षरों में बताएँ, फोन या ईमेल जाँचें और बॉक्स पर टिक करें।",
    "অন্তত ২০ অক্ষরে লিখুন, ফোন বা ইমেল দেখে নিন, আর বক্সে টিক দিন।",
  ),
  reportDone: s(
    "Report received. Our team can read it, but we may not be able to reply.",
    "रिपोर्ट मिल गई। टीम इसे पढ़ सकती है, पर जवाब देना संभव न भी हो।",
    "রিপোর্ট পেয়েছি। দল এটি পড়তে পারবে, তবে উত্তর দেওয়া সম্ভব না-ও হতে পারে।",
  ),

  // Workshops
  upcoming: s("Upcoming workshops", "आने वाली कार्यशालाएँ", "আসন্ন কর্মশালা"),
  noDates: s(
    "No dates are announced yet. The lessons cover the same topics.",
    "अभी कोई तारीख घोषित नहीं हुई। पाठों में यही विषय हैं।",
    "এখনও কোনও তারিখ জানানো হয়নি। একই বিষয় পাঠে পাবেন।",
  ),
  datesError: s(
    "Workshop dates did not load.",
    "कार्यशाला की तारीखें लोड नहीं हुईं।",
    "কর্মশালার তারিখ লোড হয়নি।",
  ),
  register: s("Register", "नाम लिखाएँ", "নাম লেখান"),
  email: s("Email", "ईमेल", "ইমেল"),
  registerConsent: s(
    "Send my details to the workshop team for this registration.",
    "इस पंजीकरण के लिए मेरी जानकारी कार्यशाला टीम को भेजें।",
    "নাম লেখানোর জন্য আমার তথ্য কর্মশালার দলকে পাঠান।",
  ),
  registerInvalid: s(
    "Check your name and email, and tick the box.",
    "नाम और ईमेल जाँचें, और बॉक्स पर टिक करें।",
    "নাম ও ইমেল দেখে নিন, আর বক্সে টিক দিন।",
  ),
  registerDone: s("You are registered", "आपका नाम लिख लिया गया", "আপনার নাম লেখা হয়েছে"),
  registerNoEmail: s(
    "Please note the date. We do not send a confirmation email yet.",
    "तारीख लिख लें। अभी पुष्टि का ईमेल नहीं भेजते।",
    "তারিখটি লিখে রাখুন। আমরা এখনও নিশ্চিত করার ইমেল পাঠাই না।",
  ),
  reference: s("Reference", "संदर्भ", "রেফারেন্স"),
  instagram: s(
    "See photos from a recent workshop on Instagram",
    "हाल की कार्यशाला की तस्वीरें Instagram पर देखें",
    "সাম্প্রতিক কর্মশালার ছবি Instagram-এ দেখুন",
  ),

  // Optional help
  helpIntro: s(
    "Answers here are written by a computer (AI) and can be wrong. Check important details with a bank or office.",
    "यहाँ जवाब कंप्यूटर (AI) लिखता है और गलत हो सकता है। ज़रूरी बातें बैंक या दफ्तर से जाँचें।",
    "এখানে উত্তর লেখে কম্পিউটার (AI), ভুল হতে পারে। জরুরি তথ্য ব্যাঙ্ক বা অফিসে দেখে নিন।",
  ),
  helpPlaceholder: s("Write your question", "अपना सवाल लिखें", "আপনার প্রশ্ন লিখুন"),
  helpError: s(
    "No answer came. Check your internet and try again.",
    "जवाब नहीं आया। इंटरनेट देखें और फिर कोशिश करें।",
    "উত্তর আসেনি। ইন্টারনেট দেখে আবার চেষ্টা করুন।",
  ),
  helpWaiting: s("Writing an answer…", "जवाब लिखा जा रहा है…", "উত্তর লেখা হচ্ছে…"),
  newQuestion: s("New question", "नया सवाल", "নতুন প্রশ্ন"),
  you: s("You", "आप", "আপনি"),
  computerAnswer: s("Computer answer", "कंप्यूटर का जवाब", "কম্পিউটারের উত্তর"),
  earlierQuestions: s("Earlier questions", "पिछले सवाल", "আগের প্রশ্ন"),
  commonQuestions: s("Common questions", "आम सवाल", "সাধারণ প্রশ্ন"),

  // Onboarding and settings
  clearData: s(
    "Delete everything saved on this phone",
    "इस फोन पर सहेजा सब हटाएँ",
    "এই ফোনে রাখা সব মুছুন",
  ),
  clearConfirm: s(
    "This deletes your lessons, saved schemes, papers list and questions from this phone.",
    "इससे इस फोन से पाठ, सहेजी योजनाएँ, कागज सूची और सवाल हट जाएँगे।",
    "এতে এই ফোন থেকে পাঠ, রাখা প্রকল্প, কাগজের তালিকা ও প্রশ্ন মুছে যাবে।",
  ),
  delete: s("Delete", "हटाएँ", "মুছুন"),
  teamSignIn: s("Workshop team sign-in", "कार्यशाला टीम लॉगिन", "কর্মশালার দলের লগইন"),
} satisfies Record<string, Tri>;

export type CopyKey = keyof typeof COPY;

const LOCAL_DIGITS: Record<Lang, string | null> = { en: null, hi: null, bn: "০১২৩৪৫৬৭৮৯" };
/** Bengali screens use Bengali digits; Hindi screens in this project use 0-9. */
export function localNumber(value: number | string, lang: Lang): string {
  const digits = LOCAL_DIGITS[lang];
  return digits ? String(value).replace(/\d/g, (d) => digits[Number(d)] ?? d) : String(value);
}

export function copy(
  key: CopyKey,
  lang: Lang,
  values: Record<string, string | number> = {},
): string {
  return COPY[key][lang].replace(/\{(\w+)\}/g, (whole, name: string) => {
    const v = values[name];
    return v === undefined ? whole : typeof v === "number" ? localNumber(v, lang) : v;
  });
}

export const CATEGORY_LABEL: Record<string, Tri> = {
  Camps: s("Camps", "शिविर", "শিবির"),
  Skills: s("Skills and work", "हुनर और काम", "দক্ষতা ও কাজ"),
  Women: s("Women", "महिलाएँ", "মহিলা"),
  "Students and young people": s("Students", "छात्र", "ছাত্রছাত্রী"),
  "Senior citizens": s("Senior citizens", "बुज़ुर्ग", "প্রবীণ"),
  Health: s("Health", "स्वास्थ्य", "স্বাস্থ্য"),
  Insurance: s("Insurance", "बीमा", "বিমা"),
  Pension: s("Pension", "पेंशन", "ভাতা"),
  Banking: s("Banking and savings", "बैंक और बचत", "ব্যাঙ্ক ও সঞ্চয়"),
};
export const categoryLabel = (category: string, lang: Lang) =>
  CATEGORY_LABEL[category]?.[lang] ?? category;

export function formatDay(date: string, lang: Lang): string {
  const value = new Date(date.length === 10 ? `${date}T12:00:00Z` : date);
  if (Number.isNaN(value.getTime())) return "";
  return value.toLocaleDateString(lang === "bn" ? "bn-IN" : lang === "hi" ? "hi-IN" : "en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Asia/Kolkata",
  });
}
