import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { AppShell, LanguageSelect } from "@/components/AppShell";
import { Interests } from "@/components/home/ForYou";
import { openLanguageCloths } from "@/components/intro/LanguageCloths";
import { armIntro, INTRO_SEEN } from "@/components/intro/Intro";
import { InstallButton } from "@/components/InstallButton";
import { Row, RowList, SectionTitle } from "@/components/list";
import { Switch } from "@/components/ui/switch";
import { Button } from "@/components/ui/button";
import { copy } from "@/lib/copy";
import { HOME } from "@/lib/home-content";
import { LEARN, PLAN } from "@/lib/learn-content";
import { QUILT } from "@/lib/quilt";
import { AGE_GROUPS, FOR_YOU, GROUPS, PREFS_TEXT } from "@/lib/age-groups";
import { INTRO } from "@/lib/intro-content";
import { pageHead } from "@/lib/page-head";
import { resetPreferences, usePrefs, type TextSize } from "@/lib/prefs";
import { LOOK, THEME_IDS, THEMES, type Theme } from "@/lib/themes";
import { Check } from "lucide-react";

export const Route = createFileRoute("/more")({
  head: () => pageHead("More", "Money safety, workshops, questions and settings."),
  component: MorePage,
});

const READ_ALOUD = {
  en: "Read computer answers aloud",
  hi: "कंप्यूटर के जवाब पढ़कर सुनाएँ",
  bn: "কম্পিউটারের উত্তর পড়ে শোনান",
};

/** A scrap of each cloth with its own threads. */
function Swatches({ ids }: { ids: Theme[] }) {
  return (
    <span aria-hidden className="flex h-12 w-16 shrink-0 overflow-hidden rounded-md">
      {ids.map((id) => (
        <span
          key={id}
          className="grid flex-1 content-center gap-1.5 px-1"
          style={{ background: THEMES[id].base }}
        >
          {[1, 0, 2].map((t) => (
            <span key={t} className="stitch" style={{ color: THEMES[id].threads[t] }} />
          ))}
        </span>
      ))}
    </span>
  );
}

function MorePage() {
  const { lang, age, setAge, size, setSize, calm, setCalm, autoplay, setAutoplay, look, setTheme } =
    usePrefs();
  const navigate = useNavigate();
  const clear = () => {
    if (!window.confirm(copy("clearConfirm", lang))) return;
    try {
      Object.keys(localStorage)
        .filter((k) => k.startsWith("artha.") || k === "last_seen_cycle_id")
        .forEach((k) => localStorage.removeItem(k));
    } catch {
      /* nothing stored */
    }
    window.location.assign("/");
  };
  const reset = () => {
    resetPreferences();
    try {
      localStorage.removeItem(INTRO_SEEN);
    } catch {
      /* nothing stored */
    }
    window.location.assign("/");
  };
  const choice = (name: string, label: string, on: boolean, pickIt: () => void) => (
    <label key={label} className="flex min-h-12 cursor-pointer items-center gap-3">
      <input
        type="radio"
        name={name}
        checked={on}
        onChange={pickIt}
        className="size-5 accent-primary"
      />
      {label}
    </label>
  );
  const toggle = (label: string, on: boolean, set: (v: boolean) => void) => (
    <label className="stitch-top flex min-h-14 cursor-pointer items-center justify-between gap-4">
      {label}
      <Switch checked={on} onCheckedChange={set} />
    </label>
  );
  return (
    <AppShell title={copy("more", lang)} wide>
      <div className="lg:grid lg:grid-cols-2 lg:gap-16">
        <RowList>
          <Row to="/planner" title={PLAN.title[lang]} note={PLAN.lead[lang]} />
          <Row to="/glossary" title={LEARN.glossary[lang]} note={LEARN.glossaryLead[lang]} />
          <Row to="/scams" title={copy("safety", lang)} note={copy("safetyRow", lang)} />
          <Row to="/workshops" title={copy("workshops", lang)} note={copy("workshopsRow", lang)} />
          <Row to="/library" title={copy("library", lang)} />
          <Row to="/help" title={copy("help", lang)} note={copy("helpRow", lang)} />
          <Row to="/about" title={copy("about", lang)} />
          <Row to="/privacy" title={copy("privacy", lang)} />
          <Row to="/auth" title={copy("teamSignIn", lang)} />
        </RowList>
        <div className="mt-12 lg:mt-0">
          <SectionTitle>{QUILT.settings[lang]}</SectionTitle>
          <div className="flex min-h-14 items-center justify-between gap-4">
            <span>{copy("language", lang)}</span>
            <LanguageSelect />
          </div>
          {toggle(QUILT.calm[lang], calm, setCalm)}
          {toggle(READ_ALOUD[lang], autoplay, setAutoplay)}
          <Button
            variant="outline"
            className="mt-3 h-auto min-h-12 whitespace-normal"
            onClick={openLanguageCloths}
          >
            {LOOK.open[lang]}
          </Button>
          <SectionTitle>{LOOK.title[lang]}</SectionTitle>
          <div
            role="radiogroup"
            aria-label={LOOK.title[lang]}
            className="grid gap-2.5 sm:grid-cols-2"
          >
            {[null, ...THEME_IDS].map((id) => (
              <label
                key={id ?? "match"}
                className="flex min-h-16 cursor-pointer items-center gap-3 rounded-lg border-2 border-transparent bg-secondary p-2 pr-3 has-checked:border-primary has-focus-visible:outline-2 has-focus-visible:outline-ring"
              >
                <input
                  type="radio"
                  name="look"
                  className="sr-only"
                  checked={look === id}
                  onChange={() => setTheme(id)}
                />
                <Swatches ids={id ? [id] : THEME_IDS} />
                <span className="font-semibold leading-snug">
                  {id ? THEMES[id].name[lang] : LOOK.match[lang]}
                </span>
                {look === id && <Check className="ml-auto size-5 text-primary" aria-hidden />}
              </label>
            ))}
          </div>
          <SectionTitle>{PREFS_TEXT.size[lang]}</SectionTitle>
          <div role="radiogroup" aria-label={PREFS_TEXT.size[lang]}>
            {PREFS_TEXT.sizes.map((label, i) =>
              choice("size", label[lang], size === i, () => setSize(i as TextSize)),
            )}
          </div>
          <SectionTitle>{PREFS_TEXT.age[lang]}</SectionTitle>
          <p className="text-base text-muted-foreground">{PREFS_TEXT.ageNote[lang]}</p>
          <div role="radiogroup" aria-label={PREFS_TEXT.age[lang]} className="mt-1">
            {[...AGE_GROUPS, "unspecified" as const].map((id) =>
              choice(
                "age",
                [GROUPS[id].name[lang], GROUPS[id].range[lang]].filter(Boolean).join(", "),
                (age ?? "unspecified") === id,
                () => setAge(id),
              ),
            )}
          </div>
          <SectionTitle id="interests-title">{FOR_YOU.want[lang]}</SectionTitle>
          <Interests lang={lang} labelledBy="interests-title" />
          <Button
            variant="outline"
            className="mt-6 block h-auto min-h-12 whitespace-normal"
            onClick={() => {
              openLanguageCloths();
              armIntro();
              void navigate({ to: "/" });
            }}
          >
            {INTRO.again[lang]}
          </Button>
          <InstallButton lang={lang} />
          <Button
            variant="outline"
            className="mt-10 block h-auto min-h-12 whitespace-normal"
            onClick={reset}
          >
            {PREFS_TEXT.reset[lang]}
          </Button>
          <p className="mt-2 text-base text-muted-foreground">{PREFS_TEXT.resetNote[lang]}</p>
          <Button
            variant="outline"
            className="mt-8 h-auto whitespace-normal text-destructive"
            onClick={clear}
          >
            {copy("clearData", lang)}
          </Button>
        </div>
      </div>
    </AppShell>
  );
}
