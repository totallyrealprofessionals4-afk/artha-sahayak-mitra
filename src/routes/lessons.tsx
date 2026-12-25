import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { AppShell } from "@/components/AppShell";
import { ListenButton } from "@/components/ListenButton";
import { PathSteps } from "@/components/home/LessonPath";
import { Row, RowList, SectionTitle } from "@/components/list";
import { Thread } from "@/components/quilt/Thread";
import { Button } from "@/components/ui/button";
import { copy } from "@/lib/copy";
import type { Lang } from "@/lib/i18n";
import {
  formatTurnoverDate,
  getActiveLesson,
  getNextTurnoverDate,
  LAST_SEEN_CYCLE_KEY,
  localizedScreens,
  localizedText,
  type Lesson,
} from "@/lib/lessons";
import { GLOSSARY, LEARN, LESSON_CHECKS, PLAN } from "@/lib/learn-content";
import { pageHead } from "@/lib/page-head";
import { suggestLesson } from "@/lib/preparation";
import { usePrefs } from "@/lib/prefs";
import { useLessons } from "@/lib/use-lessons";
import { finishLesson, useLessonProgress } from "@/lib/use-local-list";

export const Route = createFileRoute("/lessons")({
  head: () =>
    pageHead(
      "Money lessons",
      "Short lessons on saving, UPI safety, scams, protecting money and government schemes in Bengali, Hindi and English.",
    ),
  validateSearch: (search: Record<string, unknown>): { lesson?: string } => {
    const lesson = search["lesson"];
    return typeof lesson === "string" ? { lesson } : {};
  },
  component: LessonsPage,
});

function LessonsPage() {
  const { lang, age, interests } = usePrefs();
  const lessons = useLessons();
  const { lesson: id } = Route.useSearch();
  const completed = useLessonProgress();
  const current = getActiveLesson(undefined, lessons);
  useEffect(() => {
    if (current) {
      try {
        localStorage.setItem(LAST_SEEN_CYCLE_KEY, current.id);
      } catch {
        /* optional */
      }
    }
  }, [current]);

  if (id) {
    const lesson = lessons.find((l) => l.id === id);
    const back = { to: "/lessons", label: copy("lessonsTitle", lang) };
    return lesson ? (
      <AppShell title={localizedText(lesson.title, lang)} back={back} wide>
        <div className="lg:grid lg:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)] lg:gap-20">
          <div>
            <LessonView key={id} lesson={lesson} lang={lang} />
          </div>
          <aside className="hidden lg:block">
            <SectionTitle>{copy("allLessons", lang)}</SectionTitle>
            <RowList>
              {lessons.map((l) => (
                <Row
                  key={l.id}
                  to="/lessons"
                  search={{ lesson: l.id }}
                  title={localizedText(l.title, lang)}
                  meta={
                    completed.includes(l.id) ? (
                      <span className="font-semibold text-success">{copy("read", lang)}</span>
                    ) : undefined
                  }
                />
              ))}
            </RowList>
          </aside>
        </div>
      </AppShell>
    ) : (
      <AppShell title={copy("lessonsTitle", lang)} back={back}>
        <p>{copy("lessonMissing", lang)}</p>
      </AppShell>
    );
  }
  const next = suggestLesson(age, lessons, completed, current, interests);
  return (
    <AppShell
      title={copy("lessonsTitle", lang)}
      lead={copy("learnRow", lang, {
        done: completed.filter((x) => lessons.some((l) => l.id === x)).length,
        total: lessons.length,
      })}
      bleed
    >
      <div className="bg-[#1f2f56] text-structure-foreground">
        <div className="mx-auto max-w-6xl px-4 pb-10 pt-4 lg:pb-16 lg:pt-10">
          <PathSteps lang={lang} lessons={lessons} completed={completed} next={next?.id} />
        </div>
      </div>
      <div className="mx-auto max-w-6xl px-4 pb-14 pt-10 lg:grid lg:grid-cols-2 lg:gap-16 lg:pb-20 lg:pt-16">
        <div>
          <SectionTitle>{copy("allLessons", lang)}</SectionTitle>
          <RowList>
            {lessons.map((l) => (
              <Row
                key={l.id}
                to="/lessons"
                search={{ lesson: l.id }}
                title={localizedText(l.title, lang)}
                note={
                  <>
                    {localizedText(l.summary, lang)}
                    {l.id === current?.id && (
                      <span className="block font-semibold text-terracotta">
                        {copy("currentTopic", lang, {
                          date: formatTurnoverDate(getNextTurnoverDate(), lang),
                        })}
                      </span>
                    )}
                  </>
                }
                meta={
                  completed.includes(l.id) ? (
                    <span className="font-semibold text-success">{copy("read", lang)}</span>
                  ) : undefined
                }
              />
            ))}
          </RowList>
        </div>
        <div className="mt-12 lg:mt-0">
          <SectionTitle>{LEARN.glossary[lang]}</SectionTitle>
          <p className="text-lg">{LEARN.glossaryLead[lang]}</p>
          <ul className="mt-4 flex flex-wrap gap-2.5">
            {GLOSSARY.filter((_, i) => i % 2 === 0).map((t) => (
              <li key={t.id}>
                <Link
                  to="/glossary"
                  hash={t.id}
                  className="inline-flex min-h-11 items-center rounded-lg bg-accent px-3.5 font-semibold text-accent-foreground hover:underline"
                >
                  {t.word[lang]}
                </Link>
              </li>
            ))}
          </ul>
          <RowList className="mt-8">
            <Row to="/glossary" title={LEARN.glossary[lang]} />
            <Row to="/planner" title={PLAN.title[lang]} note={PLAN.lead[lang]} />
            <Row to="/library" title={copy("library", lang)} />
          </RowList>
        </div>
      </div>
    </AppShell>
  );
}

/** One question from the lesson's own text. Wrong answers can be tried again. */
function SelfCheck({ id, lang }: { id: string; lang: Lang }) {
  const check = LESSON_CHECKS[id];
  const [picked, setPicked] = useState<number | null>(null);
  if (!check) return null;
  const right = picked === check.answer;
  return (
    <section className="mt-10 rounded-2xl bg-accent p-5 lg:p-7" aria-labelledby="check-title">
      <h2 id="check-title" className="text-2xl">
        {LEARN.check[lang]}
      </h2>
      <p className="mt-2 text-lg">{check.q[lang]}</p>
      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        {check.options.map((o, i) => (
          <button
            key={i}
            type="button"
            aria-pressed={picked === i}
            onClick={() => setPicked(i)}
            className={`min-h-14 rounded-lg border-2 bg-card px-4 py-2 text-left font-semibold ${picked === i ? (right ? "border-success" : "border-destructive") : "border-transparent hover:border-primary"}`}
          >
            {o[lang]}
          </button>
        ))}
      </div>
      {picked !== null && (
        <p role="status" className="mt-4 text-lg">
          <strong className={right ? "text-success" : "text-destructive"}>
            {LEARN[right ? "yesRight" : "notThat"][lang]}
          </strong>{" "}
          {check.why[lang]}
        </p>
      )}
    </section>
  );
}

function LessonView({ lesson, lang }: { lesson: Lesson; lang: Lang }) {
  const points = localizedScreens(lesson.body, lang);
  const [step, setStep] = useState(0);
  const navigate = useNavigate();
  const text = useRef<HTMLParagraphElement>(null);
  const last = step >= points.length - 1;
  const go = (n: number) => {
    setStep(n);
    text.current?.focus();
  };
  return (
    <>
      <Thread
        done={step + 1}
        total={points.length}
        label={copy("stepOf", lang, { n: step + 1, total: points.length })}
      />
      <p className="mt-3 text-base text-muted-foreground">
        {copy("stepOf", lang, { n: step + 1, total: points.length })}
      </p>
      {/* What was read stays on the page, so nobody has to go back to remember it. */}
      <ol className="mt-4 grid gap-4">
        {points.slice(0, step).map((t, i) => (
          <li key={i} className="border-l-4 border-marigold pl-4 text-lg text-muted-foreground">
            {t}
          </li>
        ))}
      </ol>
      <p
        ref={text}
        tabIndex={-1}
        aria-live="polite"
        className="mb-6 mt-5 min-h-28 font-display text-[1.6rem] font-bold leading-[1.45] text-primary outline-none lg:text-[2.1rem]"
      >
        {points[step]}
      </p>
      <ListenButton text={points[step] ?? ""} lang={lang} />
      {last && <SelfCheck id={lesson.id} lang={lang} />}
      <div className="mt-8 grid grid-cols-2 gap-3 sm:flex">
        <Button
          variant="outline"
          className="sm:px-8"
          disabled={step === 0}
          onClick={() => go(step - 1)}
        >
          {copy("back", lang)}
        </Button>
        {last ? (
          <Button
            className="sm:px-8"
            onClick={() => {
              finishLesson(lesson.id);
              void navigate({ to: "/lessons", search: {} });
            }}
          >
            {copy("finish", lang)}
          </Button>
        ) : (
          <Button className="sm:px-8" onClick={() => go(step + 1)}>
            {copy("next", lang)}
          </Button>
        )}
      </div>
      {lesson.id === "fraud" && (
        <p className="mt-8">
          <Link to="/scams" className="text-primary underline underline-offset-4">
            {copy("examples", lang)}
          </Link>
        </p>
      )}
      {lesson.id === "saving" && (
        <p className="mt-8">
          <Link to="/planner" className="text-primary underline underline-offset-4">
            {PLAN.open[lang]}
          </Link>
        </p>
      )}
      {lesson.id === "schemes" && (
        <p className="mt-8">
          <Link to="/schemes" className="text-primary underline underline-offset-4">
            {copy("schemes", lang)}
          </Link>
        </p>
      )}
    </>
  );
}
