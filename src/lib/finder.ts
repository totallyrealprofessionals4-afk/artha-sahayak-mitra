import type { FinderAnswers } from "./apply";
import type { CopyKey } from "./copy";

/** The scheme finder's question order and answers, shared by both apps. */
export type FinderStep = "age" | "gender" | "place" | "student" | "widow" | "income" | "bank";
export const FINDER_DEFAULTS: FinderAnswers = {
  age: 40,
  gender: "female",
  inWestBengal: true,
  student: false,
  widow: false,
  income: "under10k",
  bank: true,
};

export const finderSteps = (a: Pick<FinderAnswers, "gender">): FinderStep[] =>
  a.gender === "female"
    ? ["age", "gender", "place", "student", "widow", "income", "bank"]
    : ["age", "gender", "place", "student", "income", "bank"];

export const FINDER_QUESTION: Record<FinderStep, CopyKey> = {
  age: "qAge",
  gender: "qGender",
  place: "qPlace",
  student: "qStudent",
  widow: "qWidow",
  income: "qIncome",
  bank: "qBank",
};
type Option = { label: CopyKey; patch: Partial<FinderAnswers> };
const yesNo = (key: "inWestBengal" | "student" | "widow" | "bank"): Option[] => [
  { label: "yes", patch: { [key]: true } },
  { label: "no", patch: { [key]: false } },
];
export const FINDER_OPTIONS: Record<Exclude<FinderStep, "age">, Option[]> = {
  gender: [
    { label: "woman", patch: { gender: "female" } },
    { label: "man", patch: { gender: "male", widow: false } },
    { label: "other", patch: { gender: "other", widow: false } },
  ],
  place: yesNo("inWestBengal"),
  student: yesNo("student"),
  widow: yesNo("widow"),
  income: [
    { label: "incUnder10", patch: { income: "under10k" } },
    { label: "inc10to25", patch: { income: "10to25k" } },
    { label: "inc25to50", patch: { income: "25to50k" } },
    { label: "incOver50", patch: { income: "over50k" } },
  ],
  bank: yesNo("bank"),
};
/** Accepts 0-9 and Bengali or Hindi digits. */
export function parseAge(text: string): number | null {
  const ascii = text
    .replace(/[০-৯]/g, (d) => String("০১২৩৪৫৬৭৮৯".indexOf(d)))
    .replace(/[०-९]/g, (d) => String("०१२३४५६७८९".indexOf(d)))
    .trim();
  if (!/^\d{1,3}$/.test(ascii)) return null;
  const n = Number(ascii);
  return n >= 1 && n <= 119 ? n : null;
}
