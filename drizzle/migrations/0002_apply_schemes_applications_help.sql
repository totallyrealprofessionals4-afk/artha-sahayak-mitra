CREATE TABLE public.schemes (
  id text PRIMARY KEY,
  emoji text NOT NULL DEFAULT '📄',
  name jsonb NOT NULL,
  short_description jsonb NOT NULL,
  eligibility jsonb NOT NULL,
  age_min integer,
  age_max integer,
  gender text NOT NULL DEFAULT 'any' CHECK (gender IN ('any','female','male')),
  residence text NOT NULL DEFAULT 'india' CHECK (residence IN ('wb','india')),
  income_criteria jsonb NOT NULL DEFAULT '{"en":"","hi":"","bn":""}',
  max_monthly_income integer,
  category text NOT NULL,
  needs_student boolean NOT NULL DEFAULT false,
  needs_widow boolean NOT NULL DEFAULT false,
  needs_bank boolean NOT NULL DEFAULT false,
  documents jsonb NOT NULL DEFAULT '{"en":[],"hi":[],"bn":[]}',
  where_to_apply jsonb NOT NULL DEFAULT '[]',
  steps jsonb NOT NULL DEFAULT '{"en":[],"hi":[],"bn":[]}',
  cost text NOT NULL DEFAULT 'Free',
  official_url text NOT NULL DEFAULT '',
  last_verified date NOT NULL DEFAULT current_date,
  active boolean NOT NULL DEFAULT true,
  sort_order integer NOT NULL DEFAULT 100,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT ON public.schemes TO anon, authenticated;
GRANT INSERT, UPDATE, DELETE ON public.schemes TO authenticated;
GRANT ALL ON public.schemes TO service_role;
ALTER TABLE public.schemes ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Active schemes are public" ON public.schemes FOR SELECT TO anon, authenticated USING (active);
CREATE POLICY "Administrator schemes" ON public.schemes FOR ALL TO authenticated USING (public.has_role(auth.uid(),'admin')) WITH CHECK (public.has_role(auth.uid(),'admin'));
CREATE TRIGGER schemes_touch BEFORE UPDATE ON public.schemes FOR EACH ROW EXECUTE FUNCTION public.touch_updated_at();

CREATE TABLE public.applications (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL,
  scheme_id text NOT NULL,
  reference text NOT NULL DEFAULT '' CHECK (char_length(reference) <= 60),
  status text NOT NULL DEFAULT 'not_started' CHECK (status IN ('not_started','documents_ready','applied','approved','need_help')),
  reminder_date date,
  note text NOT NULL DEFAULT '' CHECK (char_length(note) <= 500),
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.applications TO authenticated;
GRANT ALL ON public.applications TO service_role;
ALTER TABLE public.applications ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Own applications" ON public.applications FOR ALL TO authenticated USING (user_id = auth.uid()) WITH CHECK (user_id = auth.uid());
CREATE TRIGGER applications_touch BEFORE UPDATE ON public.applications FOR EACH ROW EXECUTE FUNCTION public.touch_updated_at();

CREATE TABLE public.help_requests (
  id uuid PRIMARY KEY,
  first_name text NOT NULL,
  phone text NOT NULL,
  language text NOT NULL,
  preferred_time text NOT NULL DEFAULT '',
  scheme_id text NOT NULL DEFAULT '',
  consent boolean NOT NULL,
  status text NOT NULL DEFAULT 'new' CHECK (status IN ('new','contacted','done')),
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT, UPDATE ON public.help_requests TO authenticated;
GRANT ALL ON public.help_requests TO service_role;
ALTER TABLE public.help_requests ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Administrator help requests read" ON public.help_requests FOR SELECT TO authenticated USING (public.has_role(auth.uid(),'admin'));
CREATE POLICY "Administrator help requests update" ON public.help_requests FOR UPDATE TO authenticated USING (public.has_role(auth.uid(),'admin')) WITH CHECK (public.has_role(auth.uid(),'admin'));

CREATE TABLE public.help_request_limits (fingerprint text PRIMARY KEY, window_start timestamptz NOT NULL, attempts integer NOT NULL);
GRANT ALL ON public.help_request_limits TO service_role;
ALTER TABLE public.help_request_limits ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Service help limiter" ON public.help_request_limits FOR ALL TO service_role USING (true) WITH CHECK (true);

CREATE OR REPLACE FUNCTION public.submit_help_request(p_id uuid, p_fingerprint text, p_first_name text, p_phone text, p_language text, p_time text, p_scheme text)
RETURNS uuid LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE l public.help_request_limits%ROWTYPE;
BEGIN
  IF EXISTS (SELECT 1 FROM help_requests WHERE id = p_id) THEN RETURN p_id; END IF;
  IF char_length(p_first_name) NOT BETWEEN 1 AND 60 OR p_phone !~ '^\+?[0-9 ()-]{7,20}$' OR p_language NOT IN ('en','hi','bn') OR char_length(p_time) > 60 OR char_length(p_scheme) > 60 THEN
    RAISE EXCEPTION 'invalid request';
  END IF;
  SELECT * INTO l FROM help_request_limits WHERE fingerprint = p_fingerprint FOR UPDATE;
  IF FOUND AND l.window_start > now() - interval '1 hour' THEN
    IF l.attempts >= 3 THEN RAISE EXCEPTION 'rate limited'; END IF;
    UPDATE help_request_limits SET attempts = attempts + 1 WHERE fingerprint = p_fingerprint;
  ELSE
    INSERT INTO help_request_limits VALUES (p_fingerprint, now(), 1) ON CONFLICT (fingerprint) DO UPDATE SET window_start = now(), attempts = 1;
  END IF;
  INSERT INTO help_requests (id, first_name, phone, language, preferred_time, scheme_id, consent) VALUES (p_id, p_first_name, p_phone, p_language, p_time, p_scheme, true);
  RETURN p_id;
END $$;
REVOKE ALL ON FUNCTION public.submit_help_request(uuid,text,text,text,text,text,text) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.submit_help_request(uuid,text,text,text,text,text,text) TO service_role;

INSERT INTO public.schemes (id, emoji, name, short_description, eligibility, age_min, age_max, gender, residence, income_criteria, category, needs_student, needs_widow, needs_bank, documents, where_to_apply, steps, official_url, sort_order) VALUES
('lakshmir-bhandar','🌸',
 '{"en":"Lakshmir Bhandar","hi":"लक्ष्मीर भंडार","bn":"লক্ষ্মীর ভান্ডার"}',
 '{"en":"Monthly support from West Bengal for women heads of family. Amount [VERIFY].","hi":"परिवार की महिला मुखिया के लिए पश्चिम बंगाल की मासिक सहायता। राशि [VERIFY]।","bn":"পরিবারের মহিলা প্রধানদের জন্য পশ্চিমবঙ্গের মাসিক সহায়তা। পরিমাণ [VERIFY]।"}',
 '{"en":"Women aged about 25 to 60 living in West Bengal, with Swasthya Sathi enrolment, and not in permanent government jobs [VERIFY].","hi":"पश्चिम बंगाल में रहने वाली लगभग 25 से 60 वर्ष की महिलाएँ, स्वास्थ्य साथी में नाम, सरकारी स्थायी नौकरी नहीं [VERIFY]।","bn":"পশ্চিমবঙ্গে বসবাসকারী প্রায় ২৫ থেকে ৬০ বছরের মহিলা, স্বাস্থ্য সাথীতে নাম আছে, স্থায়ী সরকারি চাকরি নেই [VERIFY]।"}',
 25,60,'female','wb','{"en":"No permanent government salary or pension [VERIFY]","hi":"स्थायी सरकारी वेतन या पेंशन नहीं [VERIFY]","bn":"স্থায়ী সরকারি বেতন বা পেনশন নেই [VERIFY]"}',
 'Women',false,false,true,
 '{"en":["Swasthya Sathi card","Aadhaar card (show at camp only)","Bank passbook copy","Caste certificate if SC/ST"],"hi":["स्वास्थ्य साथी कार्ड","आधार कार्ड (केवल शिविर में दिखाएँ)","बैंक पासबुक की कॉपी","SC/ST हो तो जाति प्रमाणपत्र"],"bn":["স্বাস্থ্য সাথী কার্ড","আধার কার্ড (শুধু শিবিরে দেখান)","ব্যাংক পাসবইয়ের কপি","SC/ST হলে জাতিগত শংসাপত্র"]}',
 '[{"type":"camp","label":"Duare Sarkar camp","url":"https://ds.wb.gov.in/"},{"type":"portal","label":"West Bengal social security","url":"https://socialsecurity.wb.gov.in/"}]',
 '{"en":["Collect the free form at a Duare Sarkar camp.","Fill it and attach copies.","Submit at the camp and keep the acknowledgement slip."],"hi":["दुआरे सरकार शिविर से मुफ्त फॉर्म लें।","भरें और कॉपियाँ लगाएँ।","शिविर में जमा करें और रसीद रखें।"],"bn":["দুয়ারে সরকার শিবির থেকে বিনামূল্যে ফর্ম নিন।","পূরণ করে কপি যুক্ত করুন।","শিবিরে জমা দিয়ে প্রাপ্তিস্বীকার রাখুন।"]}',
 'https://socialsecurity.wb.gov.in/',10),
('kanyashree','🎓',
 '{"en":"Kanyashree Prakalpa","hi":"कन्याश्री प्रकल्प","bn":"কন্যাশ্রী প্রকল্প"}',
 '{"en":"Yearly and one-time grants for girls who stay in education and stay unmarried until 18. Amounts [VERIFY].","hi":"पढ़ाई जारी रखने और 18 तक अविवाहित रहने वाली लड़कियों के लिए अनुदान। राशि [VERIFY]।","bn":"পড়াশোনা চালিয়ে যাওয়া ও ১৮ পর্যন্ত অবিবাহিত মেয়েদের জন্য অনুদান। পরিমাণ [VERIFY]।"}',
 '{"en":"Unmarried girls aged 13 to 19 studying in West Bengal [VERIFY].","hi":"पश्चिम बंगाल में पढ़ने वाली 13 से 19 वर्ष की अविवाहित लड़कियाँ [VERIFY]।","bn":"পশ্চিমবঙ্গে পড়াশোনা করা ১৩ থেকে ১৯ বছরের অবিবাহিত মেয়েরা [VERIFY]।"}',
 13,19,'female','wb','{"en":"Family income limit may apply [VERIFY]","hi":"पारिवारिक आय सीमा लागू हो सकती है [VERIFY]","bn":"পারিবারিক আয়ের সীমা থাকতে পারে [VERIFY]"}',
 'Students and young people',true,false,true,
 '{"en":["School or college ID","Birth certificate","Bank passbook in the girl''s name"],"hi":["स्कूल या कॉलेज पहचान पत्र","जन्म प्रमाणपत्र","लड़की के नाम बैंक पासबुक"],"bn":["স্কুল বা কলেজের পরিচয়পত্র","জন্ম শংসাপত্র","মেয়ের নামে ব্যাংক পাসবই"]}',
 '[{"type":"office","label":"Your school or college","url":""},{"type":"portal","label":"Kanyashree","url":"https://www.wbkanyashree.gov.in/"}]',
 '{"en":["Ask your school for the Kanyashree form.","Attach documents.","The school submits it; keep the reference."],"hi":["स्कूल से कन्याश्री फॉर्म माँगें।","दस्तावेज़ लगाएँ।","स्कूल जमा करेगा; संदर्भ संख्या रखें।"],"bn":["স্কুলে কন্যাশ্রী ফর্ম চান।","কাগজপত্র যুক্ত করুন।","স্কুল জমা দেবে; রেফারেন্স রাখুন।"]}',
 'https://www.wbkanyashree.gov.in/',20),
('swasthya-sathi','🏥',
 '{"en":"Swasthya Sathi","hi":"स्वास्थ्य साथी","bn":"স্বাস্থ্য সাথী"}',
 '{"en":"Free family health cover in listed hospitals, in the woman''s name. Cover amount [VERIFY].","hi":"सूचीबद्ध अस्पतालों में परिवार का मुफ्त स्वास्थ्य कवर, महिला के नाम। राशि [VERIFY]।","bn":"তালিকাভুক্ত হাসপাতালে পরিবারের বিনামূল্যে স্বাস্থ্য সুরক্ষা, মহিলার নামে। পরিমাণ [VERIFY]।"}',
 '{"en":"Families living in West Bengal not covered by another government health scheme [VERIFY].","hi":"पश्चिम बंगाल के परिवार जो किसी और सरकारी स्वास्थ्य योजना में नहीं हैं [VERIFY]।","bn":"পশ্চিমবঙ্গের পরিবার যারা অন্য সরকারি স্বাস্থ্য প্রকল্পে নেই [VERIFY]।"}',
 NULL,NULL,'any','wb','{"en":"No income limit stated [VERIFY]","hi":"आय सीमा नहीं बताई गई [VERIFY]","bn":"আয়ের সীমা উল্লেখ নেই [VERIFY]"}',
 'Health',false,false,false,
 '{"en":["Ration card","Proof of residence","Family photo"],"hi":["राशन कार्ड","निवास प्रमाण","परिवार की फोटो"],"bn":["রেশন কার্ড","বাসস্থানের প্রমাণ","পরিবারের ছবি"]}',
 '[{"type":"camp","label":"Duare Sarkar camp","url":"https://ds.wb.gov.in/"},{"type":"portal","label":"Swasthya Sathi","url":"https://swasthyasathi.gov.in/"}]',
 '{"en":["Take documents to a Duare Sarkar camp.","Enrol the family with the woman as card holder.","Collect the card."],"hi":["दस्तावेज़ लेकर दुआरे सरकार शिविर जाएँ।","महिला को कार्डधारक बनाकर नाम लिखाएँ।","कार्ड लें।"],"bn":["কাগজ নিয়ে দুয়ারে সরকার শিবিরে যান।","মহিলাকে কার্ডধারী করে নাম লেখান।","কার্ড সংগ্রহ করুন।"]}',
 'https://swasthyasathi.gov.in/',30),
('old-age-pension','👵',
 '{"en":"Old Age Pension","hi":"वृद्धावस्था पेंशन","bn":"বার্ধক্য ভাতা"}',
 '{"en":"Monthly pension for older people with little income. Amount [VERIFY].","hi":"कम आय वाले बुज़ुर्गों के लिए मासिक पेंशन। राशि [VERIFY]।","bn":"কম আয়ের বয়স্কদের জন্য মাসিক ভাতা। পরিমাণ [VERIFY]।"}',
 '{"en":"People aged 60 or more living in West Bengal with low income [VERIFY].","hi":"पश्चिम बंगाल में 60 वर्ष या अधिक, कम आय [VERIFY]।","bn":"পশ্চিমবঙ্গে ৬০ বছর বা তার বেশি, কম আয় [VERIFY]।"}',
 60,NULL,'any','wb','{"en":"Low household income [VERIFY]","hi":"कम पारिवारिक आय [VERIFY]","bn":"কম পারিবারিক আয় [VERIFY]"}',
 'Senior citizens',false,false,true,
 '{"en":["Age proof","Proof of residence","Bank passbook copy","Income certificate"],"hi":["उम्र का प्रमाण","निवास प्रमाण","बैंक पासबुक कॉपी","आय प्रमाणपत्र"],"bn":["বয়সের প্রমাণ","বাসস্থানের প্রমাণ","ব্যাংক পাসবই কপি","আয়ের শংসাপত্র"]}',
 '[{"type":"camp","label":"Duare Sarkar camp","url":"https://ds.wb.gov.in/"},{"type":"portal","label":"West Bengal social security","url":"https://socialsecurity.wb.gov.in/"}]',
 '{"en":["Get the form at a camp or block office.","Attach copies.","Submit and keep the slip."],"hi":["शिविर या ब्लॉक कार्यालय से फॉर्म लें।","कॉपियाँ लगाएँ।","जमा करें और रसीद रखें।"],"bn":["শিবির বা ব্লক অফিস থেকে ফর্ম নিন।","কপি যুক্ত করুন।","জমা দিয়ে রসিদ রাখুন।"]}',
 'https://socialsecurity.wb.gov.in/',40),
('widow-pension-wb','🤍',
 '{"en":"Widow Pension","hi":"विधवा पेंशन","bn":"বিধবা ভাতা"}',
 '{"en":"Monthly pension for widows in West Bengal. Amount [VERIFY].","hi":"पश्चिम बंगाल की विधवाओं के लिए मासिक पेंशन। राशि [VERIFY]।","bn":"পশ্চিমবঙ্গের বিধবাদের জন্য মাসিক ভাতা। পরিমাণ [VERIFY]।"}',
 '{"en":"Widowed women aged 18 or more living in West Bengal [VERIFY].","hi":"पश्चिम बंगाल में 18 वर्ष या अधिक की विधवा महिलाएँ [VERIFY]।","bn":"পশ্চিমবঙ্গে ১৮ বছর বা তার বেশি বিধবা মহিলা [VERIFY]।"}',
 18,NULL,'female','wb','{"en":"Low household income [VERIFY]","hi":"कम पारिवारिक आय [VERIFY]","bn":"কম পারিবারিক আয় [VERIFY]"}',
 'Pension',false,true,true,
 '{"en":["Husband''s death certificate","Proof of residence","Bank passbook copy"],"hi":["पति का मृत्यु प्रमाणपत्र","निवास प्रमाण","बैंक पासबुक कॉपी"],"bn":["স্বামীর মৃত্যু শংসাপত্র","বাসস্থানের প্রমাণ","ব্যাংক পাসবই কপি"]}',
 '[{"type":"camp","label":"Duare Sarkar camp","url":"https://ds.wb.gov.in/"},{"type":"portal","label":"West Bengal social security","url":"https://socialsecurity.wb.gov.in/"}]',
 '{"en":["Get the form at a camp or block office.","Attach copies.","Submit and keep the slip."],"hi":["शिविर या ब्लॉक कार्यालय से फॉर्म लें।","कॉपियाँ लगाएँ।","जमा करें और रसीद रखें।"],"bn":["শিবির বা ব্লক অফিস থেকে ফর্ম নিন।","কপি যুক্ত করুন।","জমা দিয়ে রসিদ রাখুন।"]}',
 'https://socialsecurity.wb.gov.in/',50),
('duare-sarkar','🏕️',
 '{"en":"Duare Sarkar camps","hi":"दुआरे सरकार शिविर","bn":"দুয়ারে সরকার শিবির"}',
 '{"en":"Free government camps near you where many West Bengal schemes can be applied for in one place.","hi":"आपके पास मुफ्त सरकारी शिविर जहाँ कई योजनाओं के लिए एक जगह आवेदन होता है।","bn":"আপনার কাছে বিনামূল্যে সরকারি শিবির, যেখানে এক জায়গায় অনেক প্রকল্পে আবেদন করা যায়।"}',
 '{"en":"Anyone living in West Bengal. Camp dates are announced locally [VERIFY].","hi":"पश्चिम बंगाल का कोई भी निवासी। तारीखें स्थानीय रूप से घोषित होती हैं [VERIFY]।","bn":"পশ্চিমবঙ্গের যেকোনো বাসিন্দা। তারিখ স্থানীয়ভাবে ঘোষিত হয় [VERIFY]।"}',
 NULL,NULL,'any','wb','{"en":"None","hi":"कोई नहीं","bn":"নেই"}',
 'Women',false,false,false,
 '{"en":["Documents for the scheme you want"],"hi":["जिस योजना के लिए जा रहे हैं उसके दस्तावेज़"],"bn":["যে প্রকল্পের জন্য যাচ্ছেন তার কাগজপত্র"]}',
 '[{"type":"camp","label":"Duare Sarkar","url":"https://ds.wb.gov.in/"}]',
 '{"en":["Check the camp date with your panchayat or ward office.","Bring original documents and copies.","Never pay anyone at the camp."],"hi":["पंचायत या वार्ड कार्यालय से शिविर की तारीख पूछें।","मूल दस्तावेज़ और कॉपी लाएँ।","शिविर में किसी को पैसे न दें।"],"bn":["পঞ্চায়েত বা ওয়ার্ড অফিসে শিবিরের তারিখ জানুন।","আসল কাগজ ও কপি আনুন।","শিবিরে কাউকে টাকা দেবেন না।"]}',
 'https://ds.wb.gov.in/',60),
('jan-dhan','🏦',
 '{"en":"PM Jan Dhan Yojana","hi":"प्रधानमंत्री जन धन योजना","bn":"প্রধানমন্ত্রী জন ধন যোজনা"}',
 '{"en":"A free zero-balance bank account with a RuPay card.","hi":"रुपे कार्ड के साथ मुफ्त ज़ीरो-बैलेंस बैंक खाता।","bn":"রুপে কার্ড সহ বিনামূল্যে জিরো-ব্যালান্স ব্যাংক অ্যাকাউন্ট।"}',
 '{"en":"Any Indian aged 10 or more without a bank account [VERIFY].","hi":"10 वर्ष या अधिक का कोई भी भारतीय जिसका बैंक खाता नहीं है [VERIFY]।","bn":"১০ বছর বা তার বেশি যেকোনো ভারতীয় যার ব্যাংক অ্যাকাউন্ট নেই [VERIFY]।"}',
 10,NULL,'any','india','{"en":"None","hi":"कोई नहीं","bn":"নেই"}',
 'Banking',false,false,false,
 '{"en":["Aadhaar or another ID (show at the bank only)","Photo"],"hi":["आधार या अन्य पहचान (केवल बैंक में दिखाएँ)","फोटो"],"bn":["আধার বা অন্য পরিচয়পত্র (শুধু ব্যাংকে দেখান)","ছবি"]}',
 '[{"type":"bank","label":"Any bank branch or bank mitra","url":""},{"type":"portal","label":"Jan Dhan","url":"https://pmjdy.gov.in/"}]',
 '{"en":["Visit a bank branch.","Ask for a Jan Dhan account form.","Submit with ID. Opening is free."],"hi":["बैंक शाखा जाएँ।","जन धन खाता फॉर्म माँगें।","पहचान के साथ जमा करें। खाता मुफ्त है।"],"bn":["ব্যাংকের শাখায় যান।","জন ধন ফর্ম চান।","পরিচয়পত্র সহ জমা দিন। খোলা বিনামূল্যে।"]}',
 'https://pmjdy.gov.in/',70),
('pmsby','🛡️',
 '{"en":"PM Suraksha Bima Yojana","hi":"प्रधानमंत्री सुरक्षा बीमा योजना","bn":"প্রধানমন্ত্রী সুরক্ষা বিমা যোজনা"}',
 '{"en":"Low-cost accident insurance through your bank. Yearly premium and cover [VERIFY].","hi":"बैंक के ज़रिए सस्ता दुर्घटना बीमा। वार्षिक प्रीमियम और कवर [VERIFY]।","bn":"ব্যাংকের মাধ্যমে কম খরচে দুর্ঘটনা বিমা। বার্ষিক প্রিমিয়াম ও সুরক্ষা [VERIFY]।"}',
 '{"en":"Bank account holders aged 18 to 70 [VERIFY].","hi":"18 से 70 वर्ष के बैंक खाताधारक [VERIFY]।","bn":"১৮ থেকে ৭০ বছরের ব্যাংক অ্যাকাউন্টধারী [VERIFY]।"}',
 18,70,'any','india','{"en":"None","hi":"कोई नहीं","bn":"নেই"}',
 'Insurance',false,false,true,
 '{"en":["Bank account","Consent form from the bank"],"hi":["बैंक खाता","बैंक का सहमति फॉर्म"],"bn":["ব্যাংক অ্যাকাউন্ট","ব্যাংকের সম্মতিপত্র"]}',
 '[{"type":"bank","label":"Your bank branch","url":""},{"type":"portal","label":"myScheme","url":"https://www.myscheme.gov.in/schemes/pmsby"}]',
 '{"en":["Ask your bank for the PMSBY form.","Sign the auto-debit consent.","Keep the acknowledgement."],"hi":["बैंक से PMSBY फॉर्म माँगें।","ऑटो-डेबिट सहमति पर हस्ताक्षर करें।","रसीद रखें।"],"bn":["ব্যাংকে PMSBY ফর্ম চান।","অটো-ডেবিট সম্মতিতে সই করুন।","প্রাপ্তিস্বীকার রাখুন।"]}',
 'https://www.myscheme.gov.in/schemes/pmsby',80),
('pmjjby','🕊️',
 '{"en":"PM Jeevan Jyoti Bima Yojana","hi":"प्रधानमंत्री जीवन ज्योति बीमा योजना","bn":"প্রধানমন্ত্রী জীবন জ্যোতি বিমা যোজনা"}',
 '{"en":"Low-cost life insurance through your bank. Yearly premium and cover [VERIFY].","hi":"बैंक के ज़रिए सस्ता जीवन बीमा। वार्षिक प्रीमियम और कवर [VERIFY]।","bn":"ব্যাংকের মাধ্যমে কম খরচে জীবন বিমা। বার্ষিক প্রিমিয়াম ও সুরক্ষা [VERIFY]।"}',
 '{"en":"Bank account holders aged 18 to 50 [VERIFY].","hi":"18 से 50 वर्ष के बैंक खाताधारक [VERIFY]।","bn":"১৮ থেকে ৫০ বছরের ব্যাংক অ্যাকাউন্টধারী [VERIFY]।"}',
 18,50,'any','india','{"en":"None","hi":"कोई नहीं","bn":"নেই"}',
 'Insurance',false,false,true,
 '{"en":["Bank account","Nominee details","Consent form from the bank"],"hi":["बैंक खाता","नामांकित व्यक्ति का विवरण","बैंक का सहमति फॉर्म"],"bn":["ব্যাংক অ্যাকাউন্ট","নমিনির বিবরণ","ব্যাংকের সম্মতিপত্র"]}',
 '[{"type":"bank","label":"Your bank branch","url":""},{"type":"portal","label":"myScheme","url":"https://www.myscheme.gov.in/schemes/pmjjby"}]',
 '{"en":["Ask your bank for the PMJJBY form.","Add a nominee and sign the consent.","Keep the acknowledgement."],"hi":["बैंक से PMJJBY फॉर्म माँगें।","नामांकित जोड़ें और सहमति पर हस्ताक्षर करें।","रसीद रखें।"],"bn":["ব্যাংকে PMJJBY ফর্ম চান।","নমিনি যোগ করে সম্মতিতে সই করুন।","প্রাপ্তিস্বীকার রাখুন।"]}',
 'https://www.myscheme.gov.in/schemes/pmjjby',90),
('atal-pension','🪙',
 '{"en":"Atal Pension Yojana","hi":"अटल पेंशन योजना","bn":"অটল পেনশন যোজনা"}',
 '{"en":"Save a small amount monthly for a fixed pension after 60. Pension slabs [VERIFY].","hi":"हर महीने थोड़ी बचत, 60 के बाद तय पेंशन। पेंशन राशि [VERIFY]।","bn":"প্রতি মাসে অল্প সঞ্চয়, ৬০-এর পর নির্দিষ্ট পেনশন। পরিমাণ [VERIFY]।"}',
 '{"en":"Bank account holders aged 18 to 40 who do not pay income tax [VERIFY].","hi":"18 से 40 वर्ष के बैंक खाताधारक जो आयकर नहीं देते [VERIFY]।","bn":"১৮ থেকে ৪০ বছরের ব্যাংক অ্যাকাউন্টধারী যারা আয়কর দেন না [VERIFY]।"}',
 18,40,'any','india','{"en":"Not an income-tax payer [VERIFY]","hi":"आयकरदाता नहीं [VERIFY]","bn":"আয়করদাতা নন [VERIFY]"}',
 'Pension',false,false,true,
 '{"en":["Bank account","Mobile number","Nominee details"],"hi":["बैंक खाता","मोबाइल नंबर","नामांकित का विवरण"],"bn":["ব্যাংক অ্যাকাউন্ট","মোবাইল নম্বর","নমিনির বিবরণ"]}',
 '[{"type":"bank","label":"Your bank branch","url":""},{"type":"portal","label":"myScheme","url":"https://www.myscheme.gov.in/schemes/apy"}]',
 '{"en":["Ask your bank for the APY form.","Choose a pension amount.","Sign the auto-debit consent."],"hi":["बैंक से APY फॉर्म माँगें।","पेंशन राशि चुनें।","ऑटो-डेबिट सहमति पर हस्ताक्षर करें।"],"bn":["ব্যাংকে APY ফর্ম চান।","পেনশনের পরিমাণ বেছে নিন।","অটো-ডেবিট সম্মতিতে সই করুন।"]}',
 'https://www.myscheme.gov.in/schemes/apy',100),
('nsp','📚',
 '{"en":"National Scholarship Portal","hi":"राष्ट्रीय छात्रवृत्ति पोर्टल","bn":"জাতীয় বৃত্তি পোর্টাল"}',
 '{"en":"One place to apply for many central and state scholarships. Deadlines change every year [VERIFY].","hi":"कई केंद्रीय और राज्य छात्रवृत्तियों के लिए एक जगह। अंतिम तिथि हर साल बदलती है [VERIFY]।","bn":"অনেক কেন্দ্রীয় ও রাজ্য বৃত্তির জন্য এক জায়গা। শেষ তারিখ প্রতি বছর বদলায় [VERIFY]।"}',
 '{"en":"Students in school, college or university; each scholarship has its own rules [VERIFY].","hi":"स्कूल, कॉलेज या विश्वविद्यालय के छात्र; हर छात्रवृत्ति के नियम अलग [VERIFY]।","bn":"স্কুল, কলেজ বা বিশ্ববিদ্যালয়ের ছাত্রছাত্রী; প্রতিটি বৃত্তির নিয়ম আলাদা [VERIFY]।"}',
 NULL,NULL,'any','india','{"en":"Depends on the scholarship [VERIFY]","hi":"छात्रवृत्ति पर निर्भर [VERIFY]","bn":"বৃত্তির উপর নির্ভর [VERIFY]"}',
 'Students and young people',true,false,true,
 '{"en":["Marksheet","Institution details","Bank passbook","Income certificate if asked"],"hi":["अंकपत्र","संस्थान का विवरण","बैंक पासबुक","माँगने पर आय प्रमाणपत्र"],"bn":["মার্কশিট","প্রতিষ্ঠানের বিবরণ","ব্যাংক পাসবই","চাইলে আয়ের শংসাপত্র"]}',
 '[{"type":"portal","label":"National Scholarship Portal","url":"https://scholarships.gov.in/"}]',
 '{"en":["Register on the portal yourself.","Choose the scholarship that fits.","Upload documents and note your application ID."],"hi":["पोर्टल पर खुद पंजीकरण करें।","उपयुक्त छात्रवृत्ति चुनें।","दस्तावेज़ अपलोड करें और आवेदन संख्या नोट करें।"],"bn":["পোর্টালে নিজে নিবন্ধন করুন।","উপযুক্ত বৃত্তি বেছে নিন।","কাগজ আপলোড করে আবেদন নম্বর লিখে রাখুন।"]}',
 'https://scholarships.gov.in/',110);