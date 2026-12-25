import type { Lang } from "./i18n";
import { SCHEMES, matchSchemes, type QuizAnswers, type Scheme } from "./schemes";

// Operational districts, not proposed subdivisions: wb.gov.in/government-district-and-localgovt.aspx.
export const WB_DISTRICTS = [
  { id: "alipurduar", en: "Alipurduar", hi: "अलीपुरद्वार", bn: "আলিপুরদুয়ার" },
  { id: "bankura", en: "Bankura", hi: "बांकुड़ा", bn: "বাঁকুড়া" },
  { id: "birbhum", en: "Birbhum", hi: "बीरभूम", bn: "বীরভূম" },
  { id: "cooch-behar", en: "Cooch Behar", hi: "कूच बिहार", bn: "কোচবিহার" },
  { id: "dakshin-dinajpur", en: "Dakshin Dinajpur", hi: "दक्षिण दिनाजपुर", bn: "দক্ষিণ দিনাজপুর" },
  { id: "darjeeling", en: "Darjeeling", hi: "दार्जिलिंग", bn: "দার্জিলিং" },
  { id: "hooghly", en: "Hooghly", hi: "हुगली", bn: "হুগলি" },
  { id: "howrah", en: "Howrah", hi: "हावड़ा", bn: "হাওড়া" },
  { id: "jalpaiguri", en: "Jalpaiguri", hi: "जलपाईगुड़ी", bn: "জলপাইগুড়ি" },
  { id: "jhargram", en: "Jhargram", hi: "झाड़ग्राम", bn: "ঝাড়গ্রাম" },
  { id: "kalimpong", en: "Kalimpong", hi: "कालिम्पोंग", bn: "কালিম্পং" },
  { id: "kolkata", en: "Kolkata", hi: "कोलकाता", bn: "কলকাতা" },
  { id: "malda", en: "Malda", hi: "मालदा", bn: "মালদা" },
  { id: "murshidabad", en: "Murshidabad", hi: "मुर्शिदाबाद", bn: "মুর্শিদাবাদ" },
  { id: "nadia", en: "Nadia", hi: "नदिया", bn: "নদিয়া" },
  { id: "north-24-parganas", en: "North 24 Parganas", hi: "उत्तर 24 परगना", bn: "উত্তর ২৪ পরগনা" },
  { id: "paschim-bardhaman", en: "Paschim Bardhaman", hi: "पश्चिम बर्धमान", bn: "পশ্চিম বর্ধমান" },
  {
    id: "paschim-medinipur",
    en: "Paschim Medinipur",
    hi: "पश्चिम मेदिनीपुर",
    bn: "পশ্চিম মেদিনীপুর",
  },
  { id: "purba-bardhaman", en: "Purba Bardhaman", hi: "पूर्व बर्धमान", bn: "পূর্ব বর্ধমান" },
  { id: "purba-medinipur", en: "Purba Medinipur", hi: "पूर्व मेदिनीपुर", bn: "পূর্ব মেদিনীপুর" },
  { id: "purulia", en: "Purulia", hi: "पुरुलिया", bn: "পুরুলিয়া" },
  {
    id: "south-24-parganas",
    en: "South 24 Parganas",
    hi: "दक्षिण 24 परगना",
    bn: "দক্ষিণ ২৪ পরগনা",
  },
  { id: "uttar-dinajpur", en: "Uttar Dinajpur", hi: "उत्तर दिनाजपुर", bn: "উত্তর দিনাজপুর" },
] as const;

export type DistrictId = (typeof WB_DISTRICTS)[number]["id"];
export const DISTRICT_STORAGE_KEY = "artha.scheme-district";
export function isDistrictId(value: unknown): value is DistrictId {
  return WB_DISTRICTS.some((district) => district.id === value);
}
export function districtName(id: DistrictId, lang: Lang): string {
  return WB_DISTRICTS.find((district) => district.id === id)?.[lang] ?? "";
}

// These eight WB schemes are statewide, not district-exclusive. Do not invent local restrictions.
// An explicit coverage map lets future verified district-only entries use narrower district IDs.
export const SCHEME_DISTRICT_COVERAGE: Record<string, readonly DistrictId[]> = Object.fromEntries(
  [
    "widow-pension-wb",
    "old-age-pension",
    "lakshmir-bhandar",
    "kanyashree",
    "swasthya-sathi",
    "utkarsh-skill",
    "rupashree",
    "aikyashree",
  ].map((id) => [id, WB_DISTRICTS.map((district) => district.id)]),
);
export function schemesForDistrict(
  district: string,
  schemes: readonly Scheme[] = SCHEMES,
): Scheme[] {
  if (!isDistrictId(district)) return [];
  return schemes.filter((scheme) => SCHEME_DISTRICT_COVERAGE[scheme.id]?.includes(district));
}
export function matchDistrictSchemes(answers: QuizAnswers, district: string): Scheme[] {
  return schemesForDistrict(district, matchSchemes(answers));
}
