import { Link } from "@tanstack/react-router";
import { ArrowRight, Check, Plus } from "lucide-react";
import { openAgeStep } from "@/components/intro/LanguageCloths";
import { StitchArt } from "@/components/quilt/StitchArt";
import {
  FOR_YOU,
  getRecommendedTopics,
  INTEREST,
  INTERESTS,
  TOPICS,
  type Interest,
} from "@/lib/age-groups";
import type { Lang } from "@/lib/i18n";
import { usePrefs } from "@/lib/prefs";
import { clothColour } from "@/lib/quilt";

/** Six things a person may want. Also used in Settings. */
export function Interests({ lang, labelledBy }: { lang: Lang; labelledBy: string }) {
  const { interests, toggleInterest } = usePrefs();
  return (
    <div role="group" aria-labelledby={labelledBy} className="mt-3 flex flex-wrap gap-2.5">
      {INTERESTS.map((id: Interest) => {
        const on = interests.includes(id),
          Icon = on ? Check : Plus;
        return (
          <button
            key={id}
            type="button"
            aria-pressed={on}
            onClick={() => toggleInterest(id)}
            className={`inline-flex min-h-12 items-center gap-2 rounded-md border-2 px-3.5 text-left font-semibold leading-snug ${on ? "border-primary bg-primary text-primary-foreground" : "border-dashed border-input bg-card hover:border-solid hover:border-primary"}`}
          >
            <Icon className="size-5 shrink-0" aria-hidden />
            {INTEREST[id].label[lang]}
          </button>
        );
      })}
    </div>
  );
}

/** Four patches in the order that suits this visitor, and the reason for it. */
export function ForYou({ lang, completed }: { lang: Lang; completed: string[] }) {
  const { age, interests, size, setSize } = usePrefs();
  const top = getRecommendedTopics(age, interests, completed).slice(0, 4);
  const link =
    "min-h-11 shrink-0 font-semibold text-primary underline underline-offset-4 hover:decoration-2";
  return (
    <section
      id="for-you"
      aria-labelledby="for-you-title"
      className="mx-auto max-w-6xl scroll-mt-16 px-4 py-10 lg:py-18"
    >
      <h2
        id="for-you-title"
        className="text-[1.9rem] leading-[1.2] lg:text-[3rem] lg:leading-[1.12]"
      >
        {FOR_YOU.title[lang]}
      </h2>
      <div className="mt-2 flex flex-wrap items-center gap-x-5 text-lg">
        <p className="max-w-3xl">{FOR_YOU.because[age ?? "unspecified"][lang]}</p>
        <button type="button" onClick={openAgeStep} className={link}>
          {FOR_YOU.change[lang]}
        </button>
      </div>
      {age === "60-plus" && size === 0 && (
        <p className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 rounded-lg bg-warning px-4 py-3 text-lg text-warning-foreground">
          {FOR_YOU.biggerAsk[lang]}
          <button
            type="button"
            onClick={() => setSize(1)}
            className="min-h-12 rounded-md bg-warning-foreground px-5 text-xl font-bold text-warning"
          >
            {FOR_YOU.biggerYes[lang]}
          </button>
        </p>
      )}
      <ul className="for-you mt-6 lg:mt-9">
        {top.map(({ id, because }, i) => {
          const topic = TOPICS[id];
          // The first patch wears the visitor's own cloth. The others differ from their neighbours.
          const cloth = i === 0 ? "theme" : (["indigo", "maroon", "forest"] as const)[i - 1]!;
          return (
            <li key={id}>
              <Link
                to={topic.to}
                {...(topic.search ? { search: topic.search as never } : {})}
                {...(topic.hash ? { hash: topic.hash } : {})}
                className="for-you-patch group"
                style={{ background: clothColour(cloth) }}
              >
                <StitchArt
                  key={`${topic.art}-${cloth}`}
                  name={topic.art}
                  cloth={cloth}
                  sew
                  className="for-you-art"
                />
                <span className="for-you-words">
                  {because !== "age" && because !== "general" && (
                    <span className="block font-semibold text-marigold">{FOR_YOU.asked[lang]}</span>
                  )}
                  <span className="for-you-name">{topic.title[lang]}</span>
                  <span className="for-you-line">{topic.line[lang]}</span>
                </span>
                <ArrowRight
                  className="size-6 shrink-0 self-end text-marigold transition-transform duration-150 group-hover:translate-x-1"
                  aria-hidden
                />
              </Link>
            </li>
          );
        })}
      </ul>
      <h3 id="want-title" className="mt-9 text-2xl lg:mt-12">
        {FOR_YOU.want[lang]}
      </h3>
      <p className="text-muted-foreground">{FOR_YOU.wantNote[lang]}</p>
      <Interests lang={lang} labelledBy="want-title" />
    </section>
  );
}
