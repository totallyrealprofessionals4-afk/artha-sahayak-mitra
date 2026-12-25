import type { Tri } from "./i18n";

export const PRIVACY_SECTIONS: Array<{ id?: string; h: Tri; b: Tri }> = [
  {
    h: { en: "On your phone only", hi: "केवल आपके फोन पर", bn: "শুধু আপনার ফোনে" },
    b: {
      en: "Language, age group, lessons, saved schemes, chats, document checklists and the details you prepare for an Apply Pack stay in this phone's browser. We never see them.",
      hi: "भाषा, आयु समूह, पाठ, सहेजी योजनाएँ, चैट, दस्तावेज़ सूची और आवेदन पैक का विवरण इसी फोन के ब्राउज़र में रहता है। हम इन्हें नहीं देखते।",
      bn: "ভাষা, বয়সের দল, পাঠ, রাখা প্রকল্প, চ্যাট, কাগজের তালিকা ও আবেদন প্যাকের তথ্য এই ফোনের ব্রাউজারেই থাকে। আমরা দেখি না।",
    },
  },
  {
    h: {
      en: "Saved only when you choose",
      hi: "केवल आपके चुनने पर सहेजा जाता है",
      bn: "শুধু আপনি চাইলে রাখা হয়",
    },
    b: {
      en: "If you sign in and tap “Save to my account”, we store the scheme, your reference number, status and reminder date. If you ask the team to call you, we store your first name, phone, language, time and scheme. Scam reports and workshop sign-ups are stored the same way.",
      hi: "साइन इन करके “मेरे खाते में सहेजें” दबाने पर हम योजना, संदर्भ नंबर, स्थिति और तारीख रखते हैं। टीम से कॉल माँगने पर नाम, फोन, भाषा, समय और योजना रखते हैं।",
      bn: "সাইন ইন করে “আমার অ্যাকাউন্টে রাখুন” চাপলে আমরা প্রকল্প, রেফারেন্স নম্বর, অবস্থা ও তারিখ রাখি। দলের ফোন চাইলে নাম, ফোন, ভাষা, সময় ও প্রকল্প রাখি।",
    },
  },
  {
    h: { en: "Never collected", hi: "कभी नहीं लिया जाता", bn: "কখনও নেওয়া হয় না" },
    b: {
      en: "We never ask for Aadhaar numbers, bank account numbers, OTPs, PINs, passwords or card details. Your voice is not saved.",
      hi: "हम कभी आधार नंबर, बैंक खाता नंबर, OTP, PIN, पासवर्ड या कार्ड विवरण नहीं माँगते। आपकी आवाज़ सहेजी नहीं जाती।",
      bn: "আমরা কখনও আধার নম্বর, ব্যাংক অ্যাকাউন্ট নম্বর, OTP, PIN, পাসওয়ার্ড বা কার্ডের তথ্য চাই না। আপনার কণ্ঠস্বর রাখা হয় না।",
    },
  },
  {
    h: { en: "Delete it", hi: "हटाएँ", bn: "মুছে ফেলুন" },
    b: {
      en: "Use “Delete all my data” in My applications, or clear this browser's site data to remove everything on the phone. Only the Artha Sahayak team can see help requests.",
      hi: "मेरे आवेदन में “मेरा सारा डेटा हटाएँ” दबाएँ, या फोन से सब हटाने के लिए ब्राउज़र का साइट डेटा साफ़ करें।",
      bn: "আমার আবেদনে “আমার সব তথ্য মুছুন” চাপুন, অথবা ফোন থেকে সব মুছতে ব্রাউজারের সাইট ডেটা মুছুন।",
    },
  },
  {
    id: "delete-account",
    h: {
      en: "Delete your Artha Sahayak account",
      hi: "अपना Artha Sahayak खाता हटाएँ",
      bn: "আপনার Artha Sahayak অ্যাকাউন্ট মুছুন",
    },
    b: {
      en: "1. Email arthasahayak@gmail.com from the email you signed in with. 2. Write “Delete my Artha Sahayak account” as the subject. 3. We delete your account and everything linked to it — saved applications, help requests, scam reports and workshop sign-ups — within 30 days, and reply to confirm. Nothing is kept after that.",
      hi: "1. जिस ईमेल से साइन इन किया, उससे arthasahayak@gmail.com पर ईमेल करें। 2. विषय में लिखें “Delete my Artha Sahayak account”। 3. हम 30 दिनों में आपका खाता और उससे जुड़ा सारा डेटा — सहेजे आवेदन, मदद अनुरोध, ठगी रिपोर्ट और कार्यशाला पंजीकरण — हटा देंगे और पुष्टि करेंगे। उसके बाद कुछ नहीं रखा जाता।",
      bn: "1. যে ইমেল দিয়ে সাইন ইন করেছেন, সেখান থেকে arthasahayak@gmail.com-এ ইমেল করুন। 2. বিষয়ে লিখুন “Delete my Artha Sahayak account”। 3. আমরা ৩০ দিনের মধ্যে আপনার অ্যাকাউন্ট ও তার সব তথ্য — রাখা আবেদন, সাহায্যের অনুরোধ, প্রতারণার রিপোর্ট ও কর্মশালার নাম লেখানো — মুছে দেব এবং জানিযে দেব। তারপর কিছুই রাখা হয় না।",
    },
  },
];

/** The native app has no account, so it says exactly what the app itself keeps and sends. */
export const APP_PRIVACY: Array<{ h: Tri; b: Tri }> = [
  {
    h: { en: "On this phone only", hi: "केवल इस फोन पर", bn: "শুধু এই ফোনে" },
    b: {
      en: "Your language, age group, lessons, saved schemes, papers list, form details, receipt numbers and questions are kept on this phone. We cannot see them.",
      hi: "आपकी भाषा, आयु समूह, पाठ, सहेजी योजनाएँ, कागज सूची, फॉर्म की जानकारी, रसीद नंबर और सवाल इसी फोन पर रहते हैं। हम इन्हें नहीं देख सकते।",
      bn: "আপনার ভাষা, বয়সের দল, পাঠ, রাখা প্রকল্প, কাগজের তালিকা, ফর্মের তথ্য, রসিদ নম্বর ও প্রশ্ন এই ফোনেই থাকে। আমরা দেখতে পাই না।",
    },
  },
  {
    h: {
      en: "Sent only when you press Send",
      hi: "केवल भेजें दबाने पर जाता है",
      bn: "শুধু পাঠান চাপলে যায়",
    },
    b: {
      en: "Workshop registration, a call request or a scam report goes to our team and is stored privately. A question you ask is sent to an AI service to write the answer. Do not include private numbers in a question.",
      hi: "कार्यशाला पंजीकरण, फोन का अनुरोध या ठगी की रिपोर्ट हमारी टीम को जाती है और निजी रखी जाती है। आपका सवाल जवाब लिखने के लिए AI सेवा को भेजा जाता है। सवाल में निजी नंबर न लिखें।",
      bn: "কর্মশালায় নাম লেখানো, ফোনের অনুরোধ বা প্রতারণার রিপোর্ট আমাদের দলের কাছে যায় ও গোপনে রাখা হয়। আপনার প্রশ্ন উত্তর লেখার জন্য একটি AI পরিষেবায় পাঠানো হয়। প্রশ্নে ব্যক্তিগত নম্বর লিখবেন না।",
    },
  },
  {
    h: { en: "Never asked for", hi: "कभी नहीं माँगते", bn: "কখনও চাই না" },
    b: {
      en: "We never ask for Aadhaar numbers, bank account numbers, OTPs, PINs, passwords or card details. The app does not use your microphone, location or contacts.",
      hi: "हम कभी आधार नंबर, बैंक खाता नंबर, OTP, PIN, पासवर्ड या कार्ड विवरण नहीं माँगते। ऐप माइक्रोफ़ोन, लोकेशन या संपर्क सूची का उपयोग नहीं करता।",
      bn: "আমরা কখনও আধার নম্বর, ব্যাঙ্ক অ্যাকাউন্ট নম্বর, OTP, PIN, পাসওয়ার্ড বা কার্ডের তথ্য চাই না। অ্যাপটি মাইক্রোফোন, লোকেশন বা কনট্যাক্ট ব্যবহার করে না।",
    },
  },
  {
    h: { en: "Delete it", hi: "हटाएँ", bn: "মুছে ফেলুন" },
    b: {
      en: "Settings has a button that deletes everything saved on this phone. To delete a registration or report, email arthasahayak@gmail.com.",
      hi: "सेटिंग में एक बटन है जो इस फोन पर सहेजा सब कुछ हटा देता है। पंजीकरण या रिपोर्ट हटाने के लिए arthasahayak@gmail.com पर ईमेल करें।",
      bn: "সেটিংসে একটি বোতাম আছে যা এই ফোনে রাখা সব মুছে দেয়। নাম লেখানো বা রিপোর্ট মুছতে arthasahayak@gmail.com-এ ইমেল করুন।",
    },
  },
];
