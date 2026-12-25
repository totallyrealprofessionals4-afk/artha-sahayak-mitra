import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { HOME } from "@/lib/home-content";
import type { Lang } from "@/lib/i18n";
import { PLAN, rupees as format } from "@/lib/learn-content";

const MAX = 200;

/** Plain arithmetic: weekly amount × 52. No interest is assumed. */
export function SavingsJar({ lang }: { lang: Lang }) {
  const [weekly, setWeekly] = useState(50);
  const rupees = (n: number) => format(n, lang);
  return (
    <section
      aria-labelledby="save-title"
      className="mx-auto max-w-6xl px-4 py-10 lg:grid lg:grid-cols-2 lg:items-end lg:gap-14 lg:py-20"
    >
      <div>
        <h2
          id="save-title"
          className="text-[1.9rem] leading-[1.2] lg:text-[3rem] lg:leading-[1.12]"
        >
          {HOME.saveTitle[lang]}
        </h2>
        <label className="mt-6 block">
          <span className="flex items-baseline justify-between">
            <span className="text-lg">{HOME.perWeek[lang]}</span>
            <span className="font-display text-2xl font-bold tabular-nums">{rupees(weekly)}</span>
          </span>
          <input
            type="range"
            min={10}
            max={MAX}
            step={10}
            value={weekly}
            onChange={(e) => setWeekly(Number(e.target.value))}
            aria-valuetext={rupees(weekly)}
            className="mt-2 h-11 w-full accent-primary"
          />
        </label>
        <p className="mt-2 text-muted-foreground">{HOME.noInterest[lang]}</p>
        <Link
          to="/lessons"
          search={{ lesson: "saving" }}
          className="mt-2 inline-flex min-h-11 items-center font-semibold text-primary underline underline-offset-4"
        >
          {HOME.saveLesson[lang]}
        </Link>
      </div>
      <div className="mt-6 lg:mt-0">
        <p className="text-lg">{HOME.inYear[lang]}</p>
        <output className="block font-display text-[3.5rem] font-bold leading-none text-terracotta tabular-nums lg:text-[5rem]">
          {rupees(weekly * 52)}
        </output>
        {/* The patch fills as the weekly amount grows. */}
        <div aria-hidden className="mt-5 grid gap-[7px]">
          {Array.from({ length: 6 }, (_, row) => (
            <div key={row} className="flex gap-1.5">
              {Array.from({ length: 26 }, (_, i) => (
                <span
                  key={i}
                  className={`h-[5px] flex-1 rounded-full transition-colors duration-200 ${(row * 26 + i) / 156 < weekly / MAX ? (row % 2 ? "bg-marigold" : "bg-terracotta") : "bg-foreground/10"}`}
                />
              ))}
            </div>
          ))}
        </div>
        <Link
          to="/planner"
          className="mt-6 inline-flex min-h-13 items-center rounded-lg bg-primary px-5 text-lg font-semibold text-primary-foreground"
        >
          {PLAN.open[lang]}
        </Link>
      </div>
    </section>
  );
}
