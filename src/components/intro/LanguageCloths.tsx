import { X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import logo from "@/assets/logo-112.webp";
import { StitchArt } from "@/components/quilt/StitchArt";
import { APP_LANGS, contentLang, type AppLang } from "@/lib/i18n";
import { usePrefs } from "@/lib/prefs";
import { AGE_TEXT, say, type AgeGroup } from "@/lib/age-groups";
import { CHOOSE, CLOTHS, LOOK, THEME_FOR, THEMES } from "@/lib/themes";

import { AgeStep } from "./AgeStep";

const root = () => document.documentElement;
const OPEN = "artha:language-cloths";
type Stage = "cloths" | "age";
const show = (stage: Stage) => window.dispatchEvent(new CustomEvent(OPEN, { detail: stage }));
/** Opens the cloths again, from Settings. */
export const openLanguageCloths = () => show("cloths");
/** Opens only the age question, from Settings or Home. */
export const openAgeStep = () => show("age");

const htmlLang = (code: AppLang) =>
  code === "ks" ? { lang: "ks", dir: "rtl" as const } : { lang: code };

/**
 * Five cloths sewn together, one for each language. Touching one unfolds it over the whole screen and sews
 * its picture; the button below then opens the site in that language and those colours.
 *
 * A script in the page head decides whether a new visitor sees this (html[data-pick="on"]). It lies under the
 * opening, so the cloths are what the opening breaks through to. The page behind keeps its address.
 * The age question follows in the language just chosen. Someone who chose a language before that question
 * existed is asked it once, on its own (html[data-pick="age"]), and may skip it.
 */
export function LanguageCloths() {
  const { lang, appLang, setLang, setTheme, setAge } = usePrefs();
  const [stage, setStage] = useState<Stage>("cloths");
  /** The cloths came first, so there is somewhere to go back to. */
  const [walked, setWalked] = useState(false);
  const [ready, setReady] = useState(false);
  const [open, setOpen] = useState<"first" | "again" | null>(null);
  const [picked, setPicked] = useState<AppLang | null>(null);
  const go = useRef<HTMLButtonElement>(null),
    sheet = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const asked = root().dataset["pick"];
    if (asked === "on" || asked === "age") {
      setStage(asked === "age" ? "age" : "cloths");
      setOpen("first");
    }
    const again = (e: Event) => {
      const next = (e as CustomEvent<Stage>).detail;
      root().dataset["pick"] = next === "age" ? "age" : "on";
      setPicked(null);
      setWalked(false);
      setReady(false);
      setStage(next);
      setOpen("again");
    };
    window.addEventListener(OPEN, again);
    return () => window.removeEventListener(OPEN, again);
  }, []);
  useEffect(() => {
    if (!open) return;
    const page = document.getElementById("page");
    page?.setAttribute("inert", "");
    if (root().dataset["intro"] !== "on") sheet.current?.focus({ preventScroll: true });
    return () => page?.removeAttribute("inert");
  }, [open]);
  useEffect(() => {
    if (picked) go.current?.focus({ preventScroll: true });
  }, [picked]);

  useEffect(() => {
    if (!ready) return;
    const t = window.setTimeout(() => setReady(false), 3200);
    return () => window.clearTimeout(t);
  }, [ready]);

  if (!open)
    return ready ? (
      <p role="status" className="age-ready">
        {say(AGE_TEXT.ready, appLang)}
      </p>
    ) : null;
  const leave = () => {
    root().dataset["pick"] = "out";
    window.setTimeout(() => {
      delete root().dataset["pick"];
      setOpen(null);
      document.getElementById("content")?.focus({ preventScroll: true });
    }, 420);
  };
  const accept = () => {
    if (!picked) return;
    setTheme(null);
    setLang(picked);
    if (open === "again") return leave();
    root().dataset["pick"] = "age";
    setWalked(true);
    setStage("age");
  };
  const done = (age: AgeGroup) => {
    setAge(age);
    setReady(true);
    leave();
  };
  const close = open === "again" && (
    <button
      type="button"
      onClick={leave}
      aria-label={LOOK.close[lang]}
      data-current={appLang}
      className="absolute right-3 top-[calc(0.75rem+env(safe-area-inset-top))] z-10 grid size-12 place-items-center rounded-full bg-black/45 text-white"
    >
      <X className="size-6" aria-hidden />
    </button>
  );
  const words = picked ? CLOTHS[picked] : null;
  if (stage === "age")
    return (
      <div
        id="cloths"
        data-stage="age"
        ref={sheet}
        tabIndex={-1}
        role="dialog"
        aria-modal="true"
        aria-labelledby="age-title"
        onKeyDown={(e) => {
          if (e.key === "Escape" && open === "again") leave();
        }}
      >
        <AgeStep
          first={walked}
          onBack={
            walked
              ? () => {
                  root().dataset["pick"] = "on";
                  setStage("cloths");
                }
              : undefined
          }
          onDone={done}
          onSkip={open === "first" && !walked ? () => done("unspecified") : undefined}
        />
        {close}
      </div>
    );
  return (
    <div
      id="cloths"
      ref={sheet}
      tabIndex={-1}
      role="dialog"
      aria-modal="true"
      aria-labelledby="cloths-title"
      data-picked={picked ?? undefined}
      onKeyDown={(e) => {
        if (e.key === "Escape" && open === "again") leave();
      }}
    >
      <div className="cloth-tag">
        <img src={logo} alt="" width={44} height={44} className="size-9 lg:size-11" />
        <h2 id="cloths-title">
          <span lang="bn">{CHOOSE.bn}</span>
          <span lang="hi">{CHOOSE.hi}</span>
          <span lang="en">{CHOOSE.en}</span>
        </h2>
      </div>

      <div className="cloth-row" role="group" aria-labelledby="cloths-title">
        {APP_LANGS.map((l) => (
          <button
            key={l.code}
            type="button"
            aria-pressed={picked === l.code}
            aria-label={`${l.label}, ${l.sub}`}
            tabIndex={picked ? -1 : 0}
            onClick={() => setPicked(l.code)}
            className="cloth"
            data-on={picked === l.code || undefined}
            style={{ background: THEMES[THEME_FOR[l.code]].base }}
          >
            <span className="cloth-face">
              <StitchArt name={`name-${l.code}`} theme={THEME_FOR[l.code]} front sew />
              <span className="cloth-sub">{l.sub}</span>
              <span className="cloth-emblem">
                <StitchArt name={`emblem-${l.code}`} theme={THEME_FOR[l.code]} front sew />
              </span>
            </span>
          </button>
        ))}
      </div>

      {picked && words && (
        <div className="cloth-stage" key={picked}>
          <div className="cloth-scene">
            <StitchArt name={`cloth-${picked}`} theme={THEME_FOR[picked]} front sew />
          </div>
          <div aria-live="polite" className="cloth-words">
            <p className="cloth-welcome" {...htmlLang(picked)}>
              {words.welcome}
            </p>
            <p lang={contentLang(picked)}>{words.line}</p>
          </div>
          <button
            ref={go}
            type="button"
            className="btn-saffron"
            onClick={accept}
            style={{ background: THEMES[THEME_FOR[picked]].threads[1] }}
          >
            {words.go}
          </button>
          <div className="cloth-swatches">
            {APP_LANGS.map((l) => (
              <button
                key={l.code}
                type="button"
                aria-pressed={picked === l.code}
                aria-label={`${l.label}, ${l.sub}`}
                onClick={() => setPicked(l.code)}
                style={{ background: THEMES[THEME_FOR[l.code]].base }}
                {...htmlLang(l.code)}
              >
                {l.label}
              </button>
            ))}
          </div>
        </div>
      )}
      {close}
    </div>
  );
}
