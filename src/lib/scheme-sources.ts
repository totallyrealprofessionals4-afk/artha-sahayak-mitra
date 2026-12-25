export type OfficialSource = {
  label: string;
  url: string;
  purpose: "information" | "service" | "camp";
};
const camp: OfficialSource = {
  label: "Jan Kalyan Shivir",
  url: "https://jks.wb.gov.in/",
  purpose: "camp",
};
const pensions: OfficialSource = {
  label: "West Bengal social security",
  url: "https://socialsecurity.wb.gov.in/",
  purpose: "service",
};
const myScheme = (slug: string): OfficialSource => ({
  label: "myScheme information",
  url: `https://www.myscheme.gov.in/schemes/${slug}`,
  purpose: "information",
});

// Official information and service entry points, not a promise of online application.
export const SCHEME_SOURCES: Record<string, OfficialSource[]> = {
  "widow-pension-wb": [pensions, camp],
  "old-age-pension": [pensions, camp],
  "lakshmir-bhandar": [
    {
      label: "West Bengal Social Registry",
      url: "https://socialregistry.wb.gov.in/",
      purpose: "information",
    },
    pensions,
    camp,
  ],
  kanyashree: [
    { label: "Kanyashree", url: "https://kanyashree.wb.gov.in/", purpose: "service" },
    camp,
  ],
  sukanya: [myScheme("ssy")],
  "swasthya-sathi": [
    { label: "Swasthya Sathi", url: "https://swasthyasathi.gov.in/", purpose: "service" },
    camp,
  ],
  "jan-dhan": [
    {
      label: "Jan Dhan scheme details",
      url: "https://pmjdy.gov.in/scheme",
      purpose: "information",
    },
    myScheme("pmjdy"),
  ],
  "utkarsh-skill": [{ label: "Utkarsh Bangla", url: "https://pbssd.gov.in/", purpose: "service" }],
  rupashree: [
    { label: "Rupashree", url: "https://rupashree.wb.gov.in/", purpose: "service" },
    camp,
  ],
  ujjwala: [
    { label: "Ujjwala", url: "https://www.pmuy.gov.in/", purpose: "service" },
    myScheme("pmuy"),
  ],
  "atal-pension": [myScheme("apy")],
  "jeevan-jyoti-suraksha": [myScheme("pmjjby"), myScheme("pmsby")],
  "ayushman-bharat": [
    { label: "Ayushman Bharat PM-JAY", url: "https://pmjay.gov.in/", purpose: "information" },
  ],
  aikyashree: [
    { label: "Aikyashree scholarships", url: "https://wbmdfcscholarship.in/", purpose: "service" },
  ],
};
