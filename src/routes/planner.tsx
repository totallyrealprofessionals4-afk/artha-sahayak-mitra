import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { AppShell } from "@/components/AppShell";
import { Button } from "@/components/ui/button";
import { localNumber } from "@/lib/copy";
import type { Lang } from "@/lib/i18n";
import { monthsToGoal, parseRupees, PLAN, rupees } from "@/lib/learn-content";
import { pageHead } from "@/lib/page-head";
import { usePrefs } from "@/lib/prefs";

export const Route = createFileRoute("/planner")({
  head: () =>
    pageHead(
      "Plan the month",
      "A simple monthly money plan and a savings goal counter. Nothing you type is saved or sent.",
    ),
  component: PlannerPage,
});

const KINDS = [
  { key: "food", example: 5500, colour: "#d9694a" },
  { key: "home", example: 2800, colour: "#e8ab3d" },
  { key: "health", example: 600, colour: "#45a69d" },
  { key: "school", example: 1200, colour: "#3a4c7c" },
  { key: "loan", example: 900, colour: "#8c2d2c" },
  { key: "other", example: 1000, colour: "#8fc49f" },
] as const;
type Kind = (typeof KINDS)[number]["key"];

function Money({
  label,
  value,
  onChange,
  lang,
  big = false,
}: {
  label: string;
  value: number;
  onChange: (n: number) => void;
  lang: Lang;
  big?: boolean;
}) {
  return (
    <label className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
      <span className={big ? "text-lg font-bold" : ""}>{label}</span>
      <span
        className={`flex shrink-0 items-center rounded-lg border border-input bg-card px-3 focus-within:border-primary focus-within:ring-2 focus-within:ring-ring ${big ? "h-15 w-44" : "h-12 w-36"}`}
      >
        <span className="font-display text-xl font-bold text-muted-foreground">₹</span>
        <input
          inputMode="numeric"
          value={value ? rupees(value, lang).slice(1) : ""}
          placeholder={localNumber(0, lang)}
          onChange={(e) => onChange(parseRupees(e.target.value))}
          className={`w-full bg-transparent text-right font-display font-bold tabular-nums outline-none ${big ? "text-3xl" : "text-xl"}`}
        />
      </span>
    </label>
  );
}

function PlannerPage() {
  const { lang } = usePrefs();
  const [income, setIncome] = useState(14000);
  const [spend, setSpend] = useState<Record<Kind, number>>(
    () => Object.fromEntries(KINDS.map((k) => [k.key, k.example])) as Record<Kind, number>,
  );
  const [touched, setTouched] = useState(false);
  const total = KINDS.reduce((n, k) => n + spend[k.key], 0);
  const left = income - total;
  const widest = Math.max(income, total, 1);
  return (
    <AppShell title={PLAN.title[lang]} lead={PLAN.lead[lang]} wide>
      <div className="lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)] lg:gap-16">
        <div className="grid grid-cols-[minmax(0,1fr)] content-start gap-3">
          {!touched && <p className="font-semibold text-terracotta">{PLAN.example[lang]}</p>}
          <Money
            big
            label={PLAN.income[lang]}
            value={income}
            lang={lang}
            onChange={(n) => {
              setTouched(true);
              setIncome(n);
            }}
          />
          <div aria-hidden className="stitch my-1 text-terracotta" />
          {KINDS.map((k) => (
            <Money
              key={k.key}
              label={PLAN[k.key][lang]}
              value={spend[k.key]}
              lang={lang}
              onChange={(n) => {
                setTouched(true);
                setSpend({ ...spend, [k.key]: n });
              }}
            />
          ))}
          <Button
            variant="outline"
            className="mt-2 justify-self-start"
            onClick={() => {
              setTouched(true);
              setIncome(0);
              setSpend(Object.fromEntries(KINDS.map((k) => [k.key, 0])) as Record<Kind, number>);
            }}
          >
            {PLAN.clear[lang]}
          </Button>
        </div>
        <div className="mt-10 lg:mt-0">
          <div aria-live="polite">
            <p className="text-lg">{PLAN[left < 0 ? "short" : "left"][lang]}</p>
            <output
              className={`block font-display text-[3.75rem] font-bold leading-none tabular-nums lg:text-[5.5rem] ${left < 0 ? "text-destructive" : "text-primary"}`}
            >
              {rupees(Math.abs(left), lang)}
            </output>
            <p className="mt-3">{PLAN[left < 0 ? "shortTip" : "leftTip"][lang]}</p>
          </div>
          {/* Ribbons: the length of each one is its share of the month. */}
          <ul className="mt-7 grid gap-4">
            <Ribbon
              label={PLAN.income[lang]}
              value={income}
              of={widest}
              colour="#0d5954"
              lang={lang}
            />
            {KINDS.map((k) => (
              <Ribbon
                key={k.key}
                label={PLAN[k.key][lang]}
                value={spend[k.key]}
                of={widest}
                colour={k.colour}
                lang={lang}
              />
            ))}
          </ul>
        </div>
      </div>
      <Goal lang={lang} />
    </AppShell>
  );
}

function Ribbon({
  label,
  value,
  of,
  colour,
  lang,
}: {
  label: string;
  value: number;
  of: number;
  colour: string;
  lang: Lang;
}) {
  return (
    <li>
      <span className="flex justify-between gap-4 text-base">
        <span>{label}</span>
        <span className="font-semibold tabular-nums">{rupees(value, lang)}</span>
      </span>
      <span
        aria-hidden
        className="mt-1 grid h-6 items-center overflow-hidden rounded-[3px] px-1 transition-[width] duration-300"
        style={{ width: `${Math.max(value ? 1.5 : 0, (value / of) * 100)}%`, background: colour }}
      >
        <span className="stitch text-white/70" />
      </span>
    </li>
  );
}

function Goal({ lang }: { lang: Lang }) {
  const [goal, setGoal] = useState(12000);
  const [have, setHave] = useState(1500);
  const [monthly, setMonthly] = useState(700);
  const months = monthsToGoal(goal, have, monthly);
  const share = goal ? Math.min(1, have / goal) : 1;
  return (
    <section
      aria-labelledby="goal-title"
      className="mt-14 rounded-2xl bg-accent p-5 lg:mt-24 lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)] lg:items-center lg:gap-16 lg:p-12"
    >
      <div>
        <h2 id="goal-title" className="text-[1.9rem] lg:text-[2.5rem]">
          {PLAN.goalTitle[lang]}
        </h2>
        <div className="mt-5 grid gap-3">
          <Money label={PLAN.goal[lang]} value={goal} onChange={setGoal} lang={lang} />
          <Money label={PLAN.have[lang]} value={have} onChange={setHave} lang={lang} />
          <Money label={PLAN.monthly[lang]} value={monthly} onChange={setMonthly} lang={lang} />
        </div>
      </div>
      <div className="mt-8 lg:mt-0" aria-live="polite">
        <output className="block font-display text-[2.6rem] font-bold leading-tight text-terracotta lg:text-[4.5rem]">
          {months === null
            ? PLAN.noMonthly[lang]
            : months === 0
              ? PLAN.already[lang]
              : PLAN.months[lang].replace("{n}", localNumber(months, lang))}
        </output>
        <div aria-hidden className="mt-4 flex gap-1.5">
          {Array.from({ length: 24 }, (_, i) => (
            <span
              key={i}
              className={`h-2 flex-1 rounded-full ${(i + 1) / 24 <= share ? "bg-terracotta" : "bg-foreground/15"}`}
            />
          ))}
        </div>
        <p className="mt-3 text-base text-muted-foreground">{PLAN.goalNote[lang]}</p>
      </div>
    </section>
  );
}
