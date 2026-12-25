import { Link } from "@tanstack/react-router";
import { ArrowRight, Check, Phone, PhoneCall, Square, Volume2, X } from "lucide-react";
import { ListenButton } from "@/components/ListenButton";
import { useEffect, useRef, useState } from "react";
import { LAYOUTS } from "./draw";
import { StitchArt } from "./StitchArt";
import type { DbScheme } from "@/lib/apply";
import { copy } from "@/lib/copy";
import type { Lang } from "@/lib/i18n";
import { usePrefs } from "@/lib/prefs";
import { THEMES } from "@/lib/themes";
import { DOORS, QUILT, type DoorId } from "@/lib/quilt";

type Pick = (id: DoorId) => void;
/** Read aloud in the order the pictures are seen. Same order as `doors` in tools/quilt/make_quilt.py. */
const ORDER: DoorId[] = ["family", "pension", "health", "study", "saving", "scam"];

/** Six patches. Each one is a button with a large picture and a few everyday words. */
function Doors({
  name,
  lang,
  onPick,
  reading,
  className,
}: {
  name: "wide" | "tall";
  lang: Lang;
  onPick: Pick;
  /** The picture being read aloud. */
  reading: DoorId | null;
  className: string;
}) {
  const art = `${name}${THEMES[usePrefs().theme].art}` as const;
  const info = LAYOUTS[art];
  const [lit, setLit] = useState<string | null>(null);
  const pct = (v: number, of: number) => `${(v / of) * 100}%`;
  return (
    <div className={`relative ${className}`}>
      {info.groups.map((g) => {
        if (!g.door || !g.box) return null;
        const id = g.door as DoorId;
        const [x0 = 0, y0 = 0, x1 = 0, y1 = 0] = g.box;
        return (
          <button
            key={id}
            type="button"
            onMouseEnter={() => setLit(id)}
            onMouseLeave={() => setLit(null)}
            onFocus={() => setLit(id)}
            onBlur={() => setLit(null)}
            onClick={() => onPick(id)}
            data-reading={reading === id || undefined}
            className="quilt-patch"
            style={{
              left: pct(x0, info.w),
              top: pct(y0, info.h),
              width: pct(x1 - x0, info.w),
              height: pct(y1 - y0, info.h),
            }}
          >
            <span className="quilt-label">{DOORS[id].label[lang]}</span>
          </button>
        );
      })}
      {/* The thread lies over the patches; taps go through it. */}
      <StitchArt
        key={art}
        name={art}
        sew
        lit={reading ?? lit}
        className="pointer-events-none relative"
      />
    </div>
  );
}

/** What people who have been cheated or turned away want to know first, and a person to talk to. */
function Reassure({ lang, className }: { lang: Lang; className: string }) {
  return (
    <div className={className}>
      <ul className="quilt-promises">
        {[QUILT.free, QUILT.noAgent, QUILT.noName].map((t) => (
          <li key={t.en}>
            <Check className="size-5 shrink-0 text-marigold" strokeWidth={3} aria-hidden />
            {t[lang]}
          </li>
        ))}
      </ul>
      <Link to="/apply" hash="call" className="quilt-call">
        <PhoneCall className="size-6 shrink-0" aria-hidden />
        {QUILT.callMe[lang]}
      </Link>
      <p className="quilt-note">{copy("independent", lang)}</p>
    </div>
  );
}

export function QuiltHero({ lang, catalog }: { lang: Lang; catalog: DbScheme[] }) {
  const [door, setDoor] = useState<DoorId | null>(null);
  const [voice, setVoice] = useState<"off" | "on" | "none">("off");
  const [part, setPart] = useState<number | null>(null);
  const heard = useRef(false);
  /** Goes up whenever reading starts or stops, so late events from the old reading are ignored. */
  const turn = useRef(0);
  const sheet = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    if (door && !sheet.current?.open) sheet.current?.showModal();
  }, [door]);
  const hush = () => {
    turn.current += 1;
    if (typeof window !== "undefined") window.speechSynthesis?.cancel();
    setVoice("off");
    setPart(null);
  };
  // A new language or leaving the page ends the reading.
  useEffect(() => {
    setVoice("off");
    setPart(null);
    return () => window.speechSynthesis?.cancel();
  }, [lang]);
  const listen = async () => {
    if (voice === "on") {
      hush();
      return;
    }
    heard.current = false;
    const mine = ++turn.current;
    const { speakParts } = await import("@/lib/speech");
    const ok = speakParts(
      [
        `${QUILT.title[lang]} ${QUILT.lead[lang]}`,
        ...ORDER.map((id) => `${DOORS[id].label[lang]}. ${DOORS[id].about[lang]}`),
        `${QUILT.free[lang]}. ${QUILT.noAgent[lang]}.`,
      ],
      lang,
      (i) => {
        if (mine !== turn.current) return;
        if (i !== null) heard.current = true;
        setPart(i);
        if (i === null) setVoice(heard.current ? "off" : "none");
      },
    );
    setVoice(ok ? "on" : "none");
    // Some phones accept the text and stay silent. Say so instead of leaving people waiting.
    if (ok)
      window.setTimeout(() => {
        if (heard.current || mine !== turn.current) return;
        hush();
        setVoice("none");
      }, 3500);
  };
  const reading = voice === "on" && part !== null ? (ORDER[part - 1] ?? null) : null;
  const pick = (id: DoorId) => {
    hush();
    setDoor(id);
  };
  const close = () => sheet.current?.close();
  const d = door ? DOORS[door] : null;
  const schemes = d ? d.schemes.flatMap((id) => catalog.filter((s) => s.id === id)) : [];
  return (
    <section
      aria-labelledby="hero-title"
      className="overflow-hidden bg-structure text-structure-foreground"
    >
      <div className="quilt-hero relative mx-auto max-w-[1720px]">
        <div className="quilt-words">
          <h1 id="hero-title">{QUILT.title[lang]}</h1>
          <p className="quilt-lead">{QUILT.lead[lang]}</p>
          <button
            type="button"
            aria-pressed={voice === "on"}
            onClick={() => void listen()}
            className="btn-saffron quilt-hear"
          >
            {voice === "on" ? (
              <Square className="size-6" fill="currentColor" aria-hidden />
            ) : (
              <Volume2 className="size-7" aria-hidden />
            )}
            {QUILT[voice === "on" ? "quiet" : "hear"][lang]}
          </button>
          {voice === "none" && (
            <p role="status" className="mt-3 font-semibold text-marigold">
              {QUILT.noVoice[lang]}
            </p>
          )}
          <Reassure lang={lang} className="hidden xl:block" />
        </div>
        <Doors
          name="wide"
          lang={lang}
          onPick={pick}
          reading={reading}
          className="hidden lg:block"
        />
        <Doors
          name="tall"
          lang={lang}
          onPick={pick}
          reading={reading}
          className="mx-auto max-w-[36rem] lg:hidden"
        />
        <Reassure lang={lang} className="quilt-below px-4 pb-7 pt-4 xl:hidden" />
      </div>
      <a href="tel:1930" className="quilt-1930">
        <Phone className="size-6 shrink-0" aria-hidden />
        {QUILT.cheated[lang]}
      </a>

      <dialog
        ref={sheet}
        aria-labelledby="door-title"
        className="sheet"
        onClose={() => setDoor(null)}
        onClick={(e) => {
          if (e.target === e.currentTarget) close();
        }}
      >
        {d && (
          <div className="p-5 pb-[calc(1.5rem+env(safe-area-inset-bottom))] lg:p-8">
            <div className="flex items-start justify-between gap-4">
              <h2 id="door-title" className="text-3xl">
                {d.label[lang]}
              </h2>
              <button
                type="button"
                onClick={close}
                aria-label={QUILT.close[lang]}
                className="-mr-2 -mt-1 grid size-11 shrink-0 place-items-center rounded-full hover:bg-secondary"
              >
                <X className="size-6" aria-hidden />
              </button>
            </div>
            <p className="mb-3 mt-1 text-lg">{d.about[lang]}</p>
            <ListenButton
              text={[
                d.label[lang],
                d.about[lang],
                ...schemes.map((s) => `${s.name[lang]}. ${s.amount?.[lang] ?? ""}`),
              ].join(". ")}
              lang={lang}
            />
            <ul className="mt-4">
              {schemes.map((s) => (
                <li key={s.id} className="stitch-top">
                  <Link
                    to="/apply/$schemeId"
                    params={{ schemeId: s.id }}
                    className="group flex items-center gap-3 py-3.5"
                  >
                    <span className="min-w-0 flex-1">
                      <span className="block font-semibold group-hover:underline">
                        {s.name[lang]}
                      </span>
                      {s.amount && (
                        <span className="block font-display text-xl font-bold text-terracotta">
                          {s.amount[lang]}
                        </span>
                      )}
                    </span>
                    <ArrowRight className="size-5 shrink-0 text-primary" aria-hidden />
                  </Link>
                </li>
              ))}
              {d.links.map((l) => (
                <li key={l.to} className="stitch-top">
                  <Link to={l.to} className="group flex min-h-14 items-center gap-3 py-3.5">
                    <span className="flex-1 font-semibold group-hover:underline">
                      {l.label[lang]}
                    </span>
                    <ArrowRight className="size-5 shrink-0 text-primary" aria-hidden />
                  </Link>
                </li>
              ))}
            </ul>
            {door === "scam" && (
              <a href="tel:1930" className="btn-saffron mt-4 w-full">
                {copy("call1930", lang)}
              </a>
            )}
            <Link
              to="/apply"
              hash="call"
              className="mt-5 flex min-h-13 items-center justify-center gap-2.5 rounded-lg border-2 border-primary px-4 py-2 text-lg font-bold text-primary"
            >
              <PhoneCall className="size-5 shrink-0" aria-hidden />
              {QUILT.callMe[lang]}
            </Link>
            {schemes.length > 0 && (
              <p className="mt-4 text-base text-muted-foreground">{copy("rulesChange", lang)}</p>
            )}
          </div>
        )}
      </dialog>
    </section>
  );
}
