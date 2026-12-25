import { Link } from "@tanstack/react-router";
import { ChevronRight, Minus, Plus } from "lucide-react";
import { useMemo, useState, type CSSProperties } from "react";
import { FamilyFigure } from "./FamilyFigure";
import type { DbScheme } from "@/lib/apply";
import { categoryLabel, copy, localNumber } from "@/lib/copy";
import { FINDER_OPTIONS } from "@/lib/finder";
import { HOME, matchFamily, MEMBERS, type Family, type MemberId } from "@/lib/home-content";
import type { Lang } from "@/lib/i18n";

const SHOWN = 5;

/** Tap the family, see schemes at once. Runs on the phone; nothing is sent or stored. */
export function FamilyFinder({ catalog, lang }: { catalog: DbScheme[]; lang: Lang }) {
  const [family, setFamily] = useState<Family>({
    ages: { mother: 42, daughter: 15 },
    income: "under10k",
    widow: false,
  });
  const matches = useMemo(() => matchFamily(catalog, family), [catalog, family]);
  const setAge = (id: MemberId, age: number | undefined) =>
    setFamily((f) => {
      const ages = { ...f.ages };
      if (age === undefined) delete ages[id];
      else ages[id] = age;
      return { ...f, ages };
    });
  const adultWoman = family.ages.grandmother !== undefined || family.ages.mother !== undefined;
  const who = (ids: MemberId[]) =>
    ids.map((id) => MEMBERS.find((m) => m.id === id)?.label[lang]).join(", ");

  return (
    <section id="family" aria-labelledby="family-title" className="scroll-mt-16 bg-accent">
      <div className="mx-auto max-w-6xl px-4 pb-10 pt-10 lg:grid lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] lg:gap-12 lg:pb-20 lg:pt-18">
        <div>
          <h2
            id="family-title"
            className="max-w-2xl text-[1.9rem] leading-[1.2] lg:text-[3rem] lg:leading-[1.12]"
          >
            {HOME.title[lang]}
          </h2>
          <p className="mt-3 max-w-xl text-lg opacity-90">{HOME.tap[lang]}</p>
          <ul className="mt-6 grid grid-cols-3 gap-x-2 gap-y-5 sm:grid-cols-6 lg:mt-10">
            {MEMBERS.map((m, i) => {
              const age = family.ages[m.id];
              const on = age !== undefined;
              const step =
                "grid size-11 hover:bg-card place-items-center rounded-full disabled:opacity-40";
              return (
                <li
                  key={m.id}
                  className="intro-rise text-center"
                  style={{ "--i": i } as CSSProperties}
                >
                  <button
                    type="button"
                    aria-pressed={on}
                    onClick={() => setAge(m.id, on ? undefined : m.age)}
                    className="block w-full rounded-lg pt-2"
                  >
                    <span
                      className={`block transition-[opacity,transform,filter] duration-200 ${on ? "" : "translate-y-1.5 opacity-40 grayscale"}`}
                    >
                      <FamilyFigure id={m.id} />
                    </span>
                    <span
                      className={`block h-1.5 rounded-full ${on ? "bg-terracotta" : "bg-foreground/15"}`}
                    />
                    <span className="mt-1.5 block font-semibold">{m.label[lang]}</span>
                  </button>
                  {on ? (
                    <span className="flex items-center justify-center">
                      <button
                        type="button"
                        className={step}
                        disabled={age <= m.min}
                        aria-label={`${m.label[lang]}: ${HOME.younger[lang]}`}
                        onClick={() => setAge(m.id, age - 1)}
                      >
                        <Minus className="size-4" aria-hidden />
                      </button>
                      <span aria-live="polite" className="w-8 text-lg font-bold tabular-nums">
                        {localNumber(age, lang)}
                      </span>
                      <button
                        type="button"
                        className={step}
                        disabled={age >= m.max}
                        aria-label={`${m.label[lang]}: ${HOME.older[lang]}`}
                        onClick={() => setAge(m.id, age + 1)}
                      >
                        <Plus className="size-4" aria-hidden />
                      </button>
                    </span>
                  ) : (
                    <span className="block h-11" />
                  )}
                </li>
              );
            })}
          </ul>
          <div className="mt-4 flex flex-wrap items-end gap-x-8 gap-y-3">
            <label className="grid gap-1">
              <span>{HOME.income[lang]}</span>
              <select
                value={family.income}
                onChange={(e) =>
                  setFamily({ ...family, income: e.target.value as Family["income"] })
                }
                className="h-12 rounded-md border border-input bg-card px-3 text-lg"
              >
                {FINDER_OPTIONS.income.map((o) => (
                  <option key={o.label} value={o.patch.income}>
                    {copy(o.label, lang)}
                  </option>
                ))}
              </select>
            </label>
            {adultWoman && (
              <label className="flex min-h-12 items-center gap-2.5">
                <input
                  type="checkbox"
                  checked={family.widow}
                  onChange={(e) => setFamily({ ...family, widow: e.target.checked })}
                  className="size-6 accent-primary"
                />
                {HOME.widow[lang]}
              </label>
            )}
          </div>
        </div>

        <div className="mt-8 self-start rounded-2xl bg-card p-5 lg:mt-0 lg:p-7">
          <h3 aria-live="polite" className="text-2xl lg:text-3xl">
            {matches.length
              ? HOME.worth[lang].replace("{n}", localNumber(matches.length, lang))
              : HOME.nobody[lang]}
          </h3>
          <ul className="mt-3">
            {matches.slice(0, SHOWN).map((m) => (
              <li key={m.scheme.id} className="stitch-top">
                <Link
                  to="/apply/$schemeId"
                  params={{ schemeId: m.scheme.id }}
                  className="group flex min-h-14 items-center gap-3 py-3"
                >
                  <span className="min-w-0 flex-1">
                    <span className="block text-lg font-semibold group-hover:underline">
                      {m.scheme.name[lang]}
                    </span>
                    {m.scheme.amount && (
                      <span className="block font-display text-lg font-bold text-terracotta">
                        {m.scheme.amount[lang]}
                      </span>
                    )}
                    <span className="block text-base text-muted-foreground">
                      {categoryLabel(m.scheme.category, lang)}, {who(m.members)}
                    </span>
                  </span>
                  <ChevronRight className="size-5 shrink-0 text-terracotta" aria-hidden />
                </Link>
              </li>
            ))}
          </ul>
          <Link
            to="/schemes"
            className="mt-3 flex min-h-12 items-center justify-center rounded-md bg-primary px-4 font-semibold text-primary-foreground"
          >
            {HOME.seeAll[lang]}
          </Link>
          <p className="mt-3 text-base text-muted-foreground">{copy("resultsNote", lang)}</p>
        </div>
      </div>
    </section>
  );
}
