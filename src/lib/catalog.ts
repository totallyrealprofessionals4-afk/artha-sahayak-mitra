import snapshot from "../data/scheme-snapshot.json";
import type { ApplyPlace, DbScheme } from "./apply";
import type { Lang } from "./i18n";
import { SCHEME_SOURCES } from "./scheme-sources";
import { EXTRA_SCHEMES, withUpdate } from "./scheme-updates";
import { SCHEMES, type Scheme } from "./schemes";

/**
 * One scheme list for the website and the native app.
 *
 * - Guides from the admin-managed `schemes` table (bundled snapshot, refreshed from the server when online).
 * - Workshop summaries from schemes.ts for schemes the table does not cover yet.
 */
export const BUNDLED_GUIDES = snapshot as unknown as DbScheme[];

const LEGACY_CATEGORY: Record<string, string> = {
  sukanya: "Banking",
  "utkarsh-skill": "Skills",
  rupashree: "Women",
  ujjwala: "Women",
  "ayushman-bharat": "Health",
  aikyashree: "Students and young people",
};
const STATE_SCHEMES = new Set(["utkarsh-skill", "rupashree", "aikyashree"]);
/** The table lists these two insurance schemes separately. */
const REPLACED = new Set(["jeevan-jyoti-suraksha"]);
const NO_TEXT = { en: "", hi: "", bn: "" };

export function fromWorkshopSummary(s: Scheme, order: number): DbScheme {
  const places: ApplyPlace[] = (SCHEME_SOURCES[s.id] ?? []).map((source) => ({
    type: source.purpose === "camp" ? "camp" : "portal",
    label: source.label,
    url: source.url,
  }));
  return {
    id: s.id,
    emoji: "",
    name: s.name,
    short_description: s.what,
    eligibility: s.who,
    age_min: s.rules.minAge ?? null,
    age_max: s.rules.maxAge ?? null,
    gender: s.rules.gender ?? "any",
    residence: STATE_SCHEMES.has(s.id) ? "wb" : "india",
    income_criteria: NO_TEXT,
    max_monthly_income: s.rules.maxMonthlyIncome ?? null,
    category: LEGACY_CATEGORY[s.id] ?? "Women",
    needs_student: s.rules.occupations?.length === 1 && s.rules.occupations[0] === "student",
    needs_widow: false,
    needs_bank: false,
    documents: s.documents,
    where_to_apply: places,
    steps: s.steps,
    cost: "",
    official_url: places[0]?.url ?? "",
    last_verified: "",
    active: true,
    sort_order: 500 + order,
  };
}

const SUMMARIES = SCHEMES.filter((s) => !REPLACED.has(s.id)).map(fromWorkshopSummary);

/** Server rows win; summaries only fill the gaps. */
export function buildCatalog(guides: DbScheme[] = BUNDLED_GUIDES): DbScheme[] {
  const rows = guides.length ? guides : BUNDLED_GUIDES;
  const ids = new Set(rows.map((s) => s.id));
  return [...rows, ...[...SUMMARIES, ...EXTRA_SCHEMES].filter((s) => !ids.has(s.id))]
    .map(withUpdate)
    .filter((s) => s.active)
    .sort((a, b) => a.sort_order - b.sort_order);
}

export type Area = "all" | "wb" | "india";

/** Plain text search over names and descriptions in every language. */
export function filterCatalog(list: DbScheme[], query: string, area: Area = "all"): DbScheme[] {
  const words = query.toLocaleLowerCase().split(/\s+/).filter(Boolean);
  return list.filter((s) => {
    if (area !== "all" && s.residence !== area) return false;
    if (!words.length) return true;
    const hay = [s.name, s.short_description, s.eligibility]
      .flatMap((t) => [t.en, t.hi, t.bn])
      .join(" ")
      .toLocaleLowerCase();
    return words.every((w) => hay.includes(w));
  });
}

/** True while the organisers still have facts to confirm for this scheme. */
export function hasOpenChecks(s: DbScheme): boolean {
  return (
    !s.last_verified ||
    JSON.stringify([s.short_description, s.eligibility, s.income_criteria]).includes("[VERIFY]")
  );
}

const ASK_AMOUNT = {
  en: "Amount not confirmed here; ask at the official source.",
  hi: "राशि यहाँ पक्की नहीं है; सरकारी स्रोत से पूछें।",
  bn: "টাকার পরিমাণ এখানে যাচাই হয়নি; সরকারি সূত্রে জেনে নিন।",
} as const;

/**
 * Public wording for organiser notes marked [VERIFY]. A stub such as "Amount [VERIFY]." becomes a full
 * sentence; elsewhere only the marker is removed and the page shows the "not confirmed" notice.
 */
export function stripVerify(text: string, lang: Lang = "en"): string {
  return text
    .replace(
      /(^|[.।]\s*)[^.।\s]+(?:\s[^.।\s]+)?\s\[VERIFY\][.।]/g,
      (_, before: string) => `${before}${ASK_AMOUNT[lang]}`,
    )
    .replace(
      /(^|[.।]\s*)[^.।]*(?:premium|प्रीमियम|প্রিমিয়াম)[^.।]*\[VERIFY\][.।]/gi,
      (_, before: string) => `${before}${ASK_AMOUNT[lang]}`,
    )
    .replace(/\s*\[VERIFY\]/g, "")
    .trim();
}
