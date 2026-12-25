import { Volume2, VolumeX } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { runIntro, type IntroControl } from "./engine";
import { NAMES } from "@/components/AppShell";
import { INTRO } from "@/lib/intro-content";
import { usePrefs } from "@/lib/prefs";

export const INTRO_SEEN = "artha.intro-seen";
const root = () => document.documentElement;
/** Starts the opening again; call before going to Home. */
export const armIntro = () => {
  root().dataset["intro"] = "on";
};

/**
 * First visit only. A script in the page head switches it on before anything is painted, so the
 * page never flashes. It is hidden without JavaScript, with reduced motion, and on every later visit.
 */
export function Intro() {
  const { lang } = usePrefs();
  const [state, setState] = useState<"wait" | "play" | "smashed" | "done">("wait");
  const [sound, setSound] = useState(false);
  const canvas = useRef<HTMLCanvasElement>(null),
    button = useRef<HTMLButtonElement>(null),
    control = useRef<IntroControl | null>(null);
  const quit = useRef(() => {});
  const skip = () => (control.current ? control.current.skip() : quit.current());
  const language = useRef(lang);
  language.current = lang;

  useEffect(() => {
    if (root().dataset["intro"] !== "on") return;
    let gone = false;
    const page = document.getElementById("page");
    page?.setAttribute("inert", "");
    const release = () => {
      // The language cloths may be waiting underneath; they free the page themselves.
      if (!root().dataset["pick"]) page?.removeAttribute("inert");
    };
    const end = () => {
      try {
        localStorage.setItem(INTRO_SEEN, "1");
      } catch {
        /* it may play again */
      }
      release();
      setState("done");
      window.setTimeout(() => {
        delete root().dataset["intro"];
      }, 900);
    };
    const reveal = () => {
      root().dataset["intro"] = "out";
      release();
    };
    // Slow connection: show the site instead of making people wait for a show.
    const late = window.setTimeout(() => {
      gone = true;
      reveal();
      end();
    }, 4000);
    quit.current = () => {
      gone = true;
      window.clearTimeout(late);
      reveal();
      end();
    };
    if (canvas.current && button.current) {
      void runIntro({
        canvas: canvas.current,
        button: button.current,
        lang: language.current,
        onSmash: () => setState("smashed"),
        onReveal: reveal,
        onDone: end,
      })
        .then((running) => {
          window.clearTimeout(late);
          if (gone) {
            running.skip();
            return;
          }
          control.current = running;
          setState("play");
          button.current?.focus({ preventScroll: true });
        })
        .catch(() => quit.current());
    }
    return () => {
      gone = true;
      window.clearTimeout(late);
      control.current?.skip();
      release();
    };
  }, []);

  if (state === "done") return null;
  const quiet = "min-h-11 rounded-md bg-black/45 px-4 text-base font-semibold text-white";
  return (
    <div
      id="intro"
      role="dialog"
      aria-modal="true"
      aria-label={INTRO.press[lang]}
      onKeyDown={(e) => {
        if (e.key === "Escape") skip();
      }}
    >
      {state === "wait" && <p className="intro-name">{NAMES[lang]}</p>}
      <canvas ref={canvas} aria-hidden className="absolute inset-0 size-full touch-none" />
      <div className={`intro-stop ${state === "play" ? "is-on" : ""}`}>
        <button ref={button} type="button" onClick={() => control.current?.stop()}>
          {INTRO.stop[lang]}
        </button>
        <p>{INTRO.press[lang]}</p>
      </div>
      {state !== "smashed" && (
        <div className="absolute right-4 top-[calc(1rem+env(safe-area-inset-top))] flex gap-2">
          <button
            type="button"
            aria-pressed={sound}
            aria-label={INTRO.sound[lang]}
            className={quiet}
            onClick={() => {
              control.current?.sound(!sound);
              setSound(!sound);
            }}
          >
            {sound ? (
              <Volume2 className="size-5" aria-hidden />
            ) : (
              <VolumeX className="size-5" aria-hidden />
            )}
          </button>
          <button type="button" className={quiet} onClick={skip}>
            {INTRO.skip[lang]}
          </button>
        </div>
      )}
    </div>
  );
}
