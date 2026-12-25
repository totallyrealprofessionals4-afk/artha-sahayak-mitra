import { ArrowRight, Check } from "lucide-react";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { StitchArt } from "@/components/quilt/StitchArt";
import {
  AGE_GROUPS,
  AGE_TEXT as T,
  getRecommendedTopics,
  GROUPS,
  say,
  TOPICS,
  type AgeGroup,
} from "@/lib/age-groups";
import { localNumber } from "@/lib/copy";
import { contentLang } from "@/lib/i18n";
import { usePrefs } from "@/lib/prefs";
import { AgeArt } from "./AgeArt";

/** Loose stitches lying on rings: each ring is one dashed circle, so the whole scatter is a few lines of markup. */
const RINGS = Array.from({ length: 13 }, (_, i) => ({
  r: 190 + i * 66,
  gap: 150 + ((i * 83) % 190),
  shift: (i * 137) % 400,
  tone: i % 3,
}));

/**
 * The step after the language: five age groups and "Prefer not to say". It is a plain radio group inside a form,
 * so arrow keys, Enter and screen readers work as people expect. It wears the cloth of the language just chosen.
 */
export function AgeStep({
  first,
  onBack,
  onDone,
  onSkip,
}: {
  /** Part of the first visit, so it shows how far along this is. */
  first: boolean;
  onBack?: (() => void) | undefined;
  onDone: (age: AgeGroup) => void;
  onSkip?: (() => void) | undefined;
}) {
  const { appLang, age, size, setSize, interests } = usePrefs();
  const [picked, setPicked] = useState<AgeGroup | null>(age);
  const [missing, setMissing] = useState(false);
  const title = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    if (document.documentElement.dataset["intro"] !== "on")
      title.current?.focus({ preventScroll: true });
  }, []);
  const lang = contentLang(appLang);
  const top = picked ? getRecommendedTopics(picked, interests).slice(0, 3) : [];
  const lead = top[0] ? TOPICS[top[0].id] : null;
  const bigger = picked === "60-plus" && (
    <button
      type="button"
      aria-pressed={size > 0}
      onClick={() => setSize(size ? 0 : 1)}
      className="age-bigger"
    >
      <span aria-hidden className="age-tick" data-on={size > 0 || undefined}>
        {size > 0 && <Check strokeWidth={3.5} />}
      </span>
      {say(T.bigger, appLang)}
    </button>
  );

  return (
    <form
      className="age"
      lang={appLang === "ks" ? "hi" : appLang}
      noValidate
      onSubmit={(e) => {
        e.preventDefault();
        if (picked) onDone(picked);
        else setMissing(true);
      }}
    >
      <svg
        className="age-rings"
        viewBox="0 0 1400 1000"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden
      >
        {RINGS.map((o) => (
          <circle
            key={o.r}
            cx="760"
            cy="560"
            r={o.r}
            data-tone={o.tone}
            strokeDasharray={`9 ${o.gap} 9 ${o.gap * 1.7} 8 26 9 ${o.gap * 1.2}`}
            strokeDashoffset={o.shift}
          />
        ))}
      </svg>
      <div className="age-scroll">
        <div className="age-page">
          <header className="age-head">
            <div className="age-top">
              {first && (
                <p className="age-steps">
                  <span aria-hidden className="stitch" />
                  {say(T.step, appLang)}
                </p>
              )}
              {onSkip && (
                <button type="button" onClick={onSkip} className="age-skip">
                  {say(T.skip, appLang)}
                </button>
              )}
            </div>
            <h2 id="age-title" ref={title} tabIndex={-1}>
              {say(T.title, appLang)}
            </h2>
            <p id="age-lead">{say(T.lead, appLang)}</p>
          </header>

          <div
            role="radiogroup"
            aria-labelledby="age-title"
            aria-describedby="age-lead"
            className="age-cards"
          >
            {[...AGE_GROUPS, "unspecified" as const].map((id, i) => {
              const g = GROUPS[id],
                on = picked === id,
                known = id !== "unspecified";
              return (
                <div key={id} className="age-item" style={{ "--i": i } as CSSProperties}>
                  <label
                    className="age-card"
                    data-on={on || undefined}
                    data-plain={!known || undefined}
                    style={{ "--c": g.colour, "--t": g.tint } as CSSProperties}
                  >
                    <input
                      type="radio"
                      name="age-group"
                      value={id}
                      checked={on}
                      onChange={() => {
                        setPicked(id);
                        setMissing(false);
                      }}
                      className="sr-only"
                    />
                    {known && (
                      <span aria-hidden className="age-mark">
                        {localNumber(`0${i + 1}`, lang)}
                      </span>
                    )}
                    <span className="age-words">
                      <span className="age-name">
                        <strong>{say(g.name, appLang)}</strong>{" "}
                        {known && <span className="age-range">{say(g.range, appLang)}</span>}
                      </span>
                      <span className="age-line">{say(g.line, appLang)}</span>
                    </span>
                    <AgeArt id={id} className="age-art" />
                    <span aria-hidden className="age-go">
                      {on ? <Check strokeWidth={3.2} /> : <ArrowRight strokeWidth={2.4} />}
                    </span>
                  </label>
                  {on && lead && (
                    // Phones have no room for the panel, so the card itself says what will change.
                    <div className="age-note">
                      <p>
                        {say(T.first, appLang)}: <strong>{say(lead.title, appLang)}</strong>
                      </p>
                      {bigger}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <aside className="age-peek" aria-live="polite">
            <div className="age-cloth" data-empty={!lead || undefined}>
              <StitchArt
                key={lead?.art ?? "lotus"}
                name={lead?.art ?? "lotus"}
                front
                sew
                className="age-scene"
              />
              {lead ? (
                <>
                  <p className="age-first">{say(T.first, appLang)}</p>
                  <p className="age-lead-topic">{say(lead.title, appLang)}</p>
                  <ol>
                    {top.slice(1).map(({ id }) => (
                      <li key={id}>{say(TOPICS[id].title, appLang)}</li>
                    ))}
                  </ol>
                  {bigger}
                  <p className="age-all">{say(T.all, appLang)}</p>
                </>
              ) : (
                <p className="age-lead-topic">{say(T.preview, appLang)}</p>
              )}
            </div>
          </aside>
          <p className="age-privacy">{say(T.privacy, appLang)}</p>
        </div>
      </div>
      <footer className="age-foot">
        {missing && (
          <p role="alert" className="age-missing">
            {say(T.choose, appLang)}
          </p>
        )}
        <div>
          {onBack && (
            <button type="button" onClick={onBack} className="age-back">
              {say(T.back, appLang)}
            </button>
          )}
          <button type="submit" className="btn-saffron">
            {say(T.go, appLang)}
          </button>
        </div>
      </footer>
    </form>
  );
}
