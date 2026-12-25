import { Link } from "@tanstack/react-router";
import { Check } from "lucide-react";
import { copy, localNumber } from "@/lib/copy";
import { HOME } from "@/lib/home-content";
import type { Lang } from "@/lib/i18n";
import { localizedText, type Lesson } from "@/lib/lessons";

type Props = { lessons: Lesson[]; completed: string[]; next: string | undefined; lang: Lang };

/** Lessons sewn onto one thread. A finished lesson fills in; the next one is marked. */
export function PathSteps({ lessons, completed, next, lang }: Props) {
  return (
    <div className="relative">
      <svg
        aria-hidden
        viewBox="0 0 1000 200"
        preserveAspectRatio="none"
        className="absolute inset-x-0 top-0 hidden h-50 w-full lg:block"
      >
        <path
          d="M0 120 C50 60 60 50 100 50 C200 50 200 150 300 150 C400 150 400 50 500 50 C600 50 600 150 700 150 C800 150 800 50 900 50 C940 50 950 60 1000 120"
          className="path-line stroke-marigold"
        />
      </svg>
      <span
        aria-hidden
        className="absolute bottom-8 left-[1.85rem] top-8 border-l-4 border-dotted border-marigold lg:hidden"
      />
      <ol className="relative lg:grid lg:grid-cols-5">
        {lessons.map((l, i) => {
          const done = completed.includes(l.id);
          return (
            <li key={l.id} className={i % 2 ? "lg:pt-25" : ""}>
              <Link
                to="/lessons"
                search={{ lesson: l.id }}
                className="group flex items-center gap-4 py-3 lg:flex-col lg:gap-3 lg:px-3 lg:py-0 lg:text-center"
              >
                <span
                  className={`grid size-16 shrink-0 place-items-center rounded-full border-4 font-display text-3xl font-bold transition-transform duration-150 group-hover:scale-105 lg:size-25 lg:text-5xl ${done ? "border-marigold bg-marigold text-[#1f2f56]" : l.id === next ? "border-marigold bg-[#fffefa] text-[#1f2f56]" : "border-marigold bg-[#1f2f56]"}`}
                >
                  {done ? (
                    <Check className="size-8 lg:size-12" strokeWidth={3} aria-hidden />
                  ) : (
                    localNumber(i + 1, lang)
                  )}
                </span>
                <span>
                  <span className="block text-lg font-bold leading-snug group-hover:underline lg:text-xl">
                    {localizedText(l.title, lang)}
                  </span>
                  {(done || l.id === next) && (
                    <span className="block text-base text-marigold">
                      {done ? copy("read", lang) : copy("nextStep", lang)}
                    </span>
                  )}
                </span>
              </Link>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

export function LessonPath(props: Props) {
  const { lang, lessons, completed } = props;
  return (
    <section aria-labelledby="lessons-title" className="bg-[#1f2f56] text-structure-foreground">
      <div className="mx-auto max-w-6xl px-4 py-12 lg:py-20">
        <h2
          id="lessons-title"
          className="text-[1.9rem] leading-[1.2] lg:text-[3rem] lg:leading-[1.12]"
        >
          {HOME.lessonsTitle[lang]}
        </h2>
        <p className="mb-6 mt-2 text-lg lg:mb-12">
          {copy("learnRow", lang, {
            done: completed.filter((id) => lessons.some((l) => l.id === id)).length,
            total: lessons.length,
          })}
        </p>
        <PathSteps {...props} />
      </div>
    </section>
  );
}
