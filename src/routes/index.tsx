import { createFileRoute, Link } from "@tanstack/react-router";
import { ChevronRight } from "lucide-react";
import { Fragment, useMemo, type ReactNode } from "react";
import { AppShell } from "@/components/AppShell";
import { Intro } from "@/components/intro/Intro";
import { FamilyFinder } from "@/components/home/FamilyFinder";
import { ForYou } from "@/components/home/ForYou";
import { SavingsJar } from "@/components/home/SavingsJar";
import { ScamGame } from "@/components/home/ScamGame";
import { Changes } from "@/components/home/Changes";
import { LessonPath } from "@/components/home/LessonPath";
import { StitchArt } from "@/components/quilt/StitchArt";
import { QuiltHero } from "@/components/quilt/Quilt";
import { homeParts, type HomePart } from "@/lib/age-groups";
import { copy } from "@/lib/copy";
import { HOME } from "@/lib/home-content";
import { getActiveLesson } from "@/lib/lessons";
import { nextAction, suggestLesson } from "@/lib/preparation";
import { usePrefs } from "@/lib/prefs";
import { CLOTH } from "@/lib/quilt";
import { useCatalog } from "@/lib/use-catalog";
import { useLessons } from "@/lib/use-lessons";
import { useLessonProgress } from "@/lib/use-local-list";
import { usePreparations } from "@/lib/use-preparation";

const TITLE = "Artha Sahayak — money lessons and scheme help for West Bengal";
const DESCRIPTION =
  "See which government schemes could help your family, spot scams and learn everyday money skills in Bengali, Hindi and English. An independent educational project in West Bengal.";
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: HomePage,
});

function HomePage() {
  const { lang, age, interests } = usePrefs();
  const { list } = useCatalog();
  const lessons = useLessons();
  const completed = useLessonProgress();
  const preparations = usePreparations();
  const current = suggestLesson(
    age,
    lessons,
    completed,
    getActiveLesson(undefined, lessons),
    interests,
  );
  const action = useMemo(
    () =>
      nextAction({
        started: Object.entries(preparations).flatMap(([id, prep]) => {
          const scheme = list.find((s) => s.id === id);
          return scheme ? [{ scheme, prep }] : [];
        }),
        lesson: undefined,
        completed,
      }),
    [preparations, list, completed],
  );

  // Every part is on the page for everyone. An age group only changes the order.
  const parts: Record<HomePart, ReactNode> = {
    family: <FamilyFinder catalog={list} lang={lang} />,
    changes: <Changes lang={lang} catalog={list} />,
    scam: <ScamGame lang={lang} />,
    jar: <SavingsJar lang={lang} />,
    lessons: <LessonPath lang={lang} lessons={lessons} completed={completed} next={current?.id} />,
  };
  return (
    <>
      <Intro />
      <AppShell bleed>
        {(action.kind === "collect" || action.kind === "submit") && (
          // People who already started come back to their own papers first.
          <Link
            to="/apply/$schemeId"
            params={{ schemeId: action.scheme.id }}
            {...(action.kind === "submit" ? { hash: "submit" } : {})}
            className="block bg-marigold text-foreground"
          >
            <span className="mx-auto flex min-h-14 max-w-6xl items-center gap-3 px-4 py-2">
              <span className="flex-1">
                <strong>
                  {action.kind === "submit"
                    ? copy("submitReady", lang, { name: action.scheme.name[lang] })
                    : copy("collectPapers", lang, { name: action.scheme.name[lang] })}
                </strong>{" "}
                <span className="block sm:inline">
                  {action.kind === "submit"
                    ? copy("submitWhere", lang)
                    : copy("papersReady", lang, { ready: action.ready, total: action.total })}
                </span>
              </span>
              <ChevronRight className="size-5 shrink-0" aria-hidden />
            </span>
          </Link>
        )}
        <QuiltHero lang={lang} catalog={list} />
        <ForYou lang={lang} completed={completed} />
        {homeParts(age).map((id) => (
          <Fragment key={id}>{parts[id]}</Fragment>
        ))}

        <section
          aria-labelledby="people-title"
          className="text-structure-foreground"
          style={{ background: CLOTH.brick.base }}
        >
          <div className="mx-auto max-w-6xl px-4 py-10 lg:grid lg:grid-cols-[1.2fr_1fr] lg:items-center lg:gap-16 lg:py-14">
            <StitchArt
              name="boat"
              cloth="brick"
              sew
              className="band-art mx-auto max-w-72 lg:order-2 lg:max-w-none"
            />
            <div>
              <h2
                id="people-title"
                className="text-[1.9rem] leading-[1.2] lg:text-[3rem] lg:leading-[1.12]"
              >
                {HOME.peopleTitle[lang]}
              </h2>
              <p className="mt-2 max-w-xl text-lg lg:text-xl">{HOME.peopleBody[lang]}</p>
              <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2">
                <Link to="/workshops" className="btn-saffron">
                  {HOME.joinWorkshop[lang]}
                </Link>
                <Link to="/about" className="quilt-second">
                  {HOME.meetTeam[lang]}
                </Link>
                <Link to="/help" className="quilt-second">
                  {copy("help", lang)}
                </Link>
              </div>
            </div>
          </div>
        </section>
      </AppShell>
    </>
  );
}
