import type { DbScheme } from "./apply";
import type { Lang } from "./i18n";
import { lessonOrder, type AgeGroup, type Interest } from "./age-groups";
import type { Lesson } from "./lessons";

/** What a person prepares for one scheme. Stored on the device only. */
export type Details = {
  name: string;
  age: string;
  district: string;
  family: string;
  phone: string;
};
export type Preparation = {
  docs: string[];
  details: Details;
  updatedAt?: number;
  submitted?: { reference: string; date: string } | null;
};

export const EMPTY_DETAILS: Details = { name: "", age: "", district: "", family: "", phone: "" };
export const emptyPreparation = (): Preparation => ({
  docs: [],
  details: { ...EMPTY_DETAILS },
  submitted: null,
});

/** Reads stored data defensively, so an older or damaged record never breaks the screen. */
export function parsePreparation(raw: string | null): Preparation | null {
  if (!raw) return null;
  try {
    const v = JSON.parse(raw) as Partial<Preparation> | null;
    if (!v || !Array.isArray(v.docs)) return null;
    return {
      docs: v.docs.filter((d): d is string => typeof d === "string"),
      details: { ...EMPTY_DETAILS, ...(v.details ?? {}) },
      submitted: v.submitted ?? null,
      ...(typeof v.updatedAt === "number" ? { updatedAt: v.updatedAt } : {}),
    };
  } catch {
    return null;
  }
}

/**
 * Ticks were first stored as the document's text in the language on screen.
 * New ticks use its position; old ones are still recognised in any language.
 */
const docKey = (index: number) => `#${index}`;
export function isDocReady(scheme: DbScheme, prep: Preparation, index: number): boolean {
  if (prep.docs.includes(docKey(index))) return true;
  return (["en", "hi", "bn"] as Lang[]).some((l) => {
    const text = scheme.documents[l][index];
    return text !== undefined && prep.docs.includes(text);
  });
}
export function setDocReady(
  scheme: DbScheme,
  prep: Preparation,
  index: number,
  ready: boolean,
): Preparation {
  const texts = (["en", "hi", "bn"] as Lang[]).map((l) => scheme.documents[l][index]);
  const rest = prep.docs.filter((d) => d !== docKey(index) && !texts.includes(d));
  return { ...prep, docs: ready ? [...rest, docKey(index)] : rest };
}
export function docProgress(scheme: DbScheme, prep: Preparation) {
  const total = scheme.documents.en.length;
  const ready = scheme.documents.en.filter((_, i) => isDocReady(scheme, prep, i)).length;
  return { ready, total };
}

export type NextAction =
  | { kind: "collect"; scheme: DbScheme; ready: number; total: number }
  | { kind: "submit"; scheme: DbScheme }
  | { kind: "lesson"; lesson: Lesson }
  | { kind: "find" };

/** One useful next step for the home screen, in order of what the person already started. */
export function nextAction(input: {
  started: Array<{ scheme: DbScheme; prep: Preparation }>;
  lesson: Lesson | undefined;
  completed: string[];
}): NextAction {
  const open = input.started
    .filter((s) => !s.prep.submitted)
    .sort((a, b) => (b.prep.updatedAt ?? 0) - (a.prep.updatedAt ?? 0))[0];
  if (open) {
    const p = docProgress(open.scheme, open.prep);
    return p.ready < p.total
      ? { kind: "collect", scheme: open.scheme, ...p }
      : { kind: "submit", scheme: open.scheme };
  }
  if (input.lesson && !input.completed.includes(input.lesson.id))
    return { kind: "lesson", lesson: input.lesson };
  return { kind: "find" };
}

/** The lessons that suit a chosen age group or interest come first; otherwise the current workshop topic leads. */
export function suggestLesson(
  age: AgeGroup | null,
  lessons: Lesson[],
  completed: string[],
  current: Lesson | undefined,
  interests: readonly Interest[] = [],
): Lesson | undefined {
  for (const id of lessonOrder(age, interests)) {
    const own = lessons.find((l) => l.id === id);
    if (own && !completed.includes(id)) return own;
  }
  if (current && !completed.includes(current.id)) return current;
  return lessons.find((l) => !completed.includes(l.id));
}
