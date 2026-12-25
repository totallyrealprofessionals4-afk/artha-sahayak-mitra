import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { ListenButton } from "@/components/ListenButton";
import { inputClass } from "@/components/list";
import { Button } from "@/components/ui/button";
import { parseSpokenNumber, parseSpokenYesNo, type FinderAnswers } from "@/lib/apply";
import { copy } from "@/lib/copy";
import {
  FINDER_DEFAULTS,
  FINDER_OPTIONS,
  FINDER_QUESTION,
  finderSteps,
  parseAge,
} from "@/lib/finder";
import type { Lang } from "@/lib/i18n";

const VoiceAnswer = lazy(() => import("./VoiceAnswer"));

/** One question at a time. Answers stay in memory and are never sent. */
export function Finder({ lang, onDone }: { lang: Lang; onDone: (a: FinderAnswers) => void }) {
  const [answers, setAnswers] = useState<FinderAnswers>(FINDER_DEFAULTS);
  const [index, setIndex] = useState(0);
  const [age, setAge] = useState("");
  const [error, setError] = useState(false);
  const heading = useRef<HTMLHeadingElement>(null);
  const steps = finderSteps(answers);
  const step = steps[index] ?? "age";
  useEffect(() => {
    if (index) heading.current?.focus();
  }, [index]);

  const answer = (patch: Partial<FinderAnswers>) => {
    const next = { ...answers, ...patch };
    setAnswers(next);
    if (index + 1 >= finderSteps(next).length) onDone(next);
    else setIndex(index + 1);
  };
  const submitAge = () => {
    const n = parseAge(age);
    setError(n === null);
    if (n !== null) answer({ age: n });
  };
  const onVoice = (text: string) => {
    if (step === "age") {
      const n = parseSpokenNumber(text);
      if (n === null || n < 1 || n > 119) return false;
      setAge(String(n));
      answer({ age: n });
      return true;
    }
    if (step === "gender" || step === "income") return false;
    const said = parseSpokenYesNo(text);
    if (said === null) return false;
    answer(FINDER_OPTIONS[step][said ? 0 : 1]?.patch ?? {});
    return true;
  };
  return (
    <section>
      <p className="text-base text-muted-foreground">
        {copy("stepOf", lang, { n: index + 1, total: steps.length })}
      </p>
      <h2 ref={heading} tabIndex={-1} className="mt-1 text-xl font-bold outline-none">
        {copy(FINDER_QUESTION[step], lang)}
      </h2>
      <div className="mt-3 flex flex-wrap gap-2">
        <ListenButton text={copy(FINDER_QUESTION[step], lang)} lang={lang} />
        {step !== "gender" && step !== "income" && (
          <Suspense fallback={null}>
            <VoiceAnswer key={step} lang={lang} onText={onVoice} />
          </Suspense>
        )}
      </div>
      {step === "age" ? (
        <form
          className="mt-4 grid max-w-xs gap-3"
          onSubmit={(e) => {
            e.preventDefault();
            submitAge();
          }}
        >
          <input
            inputMode="numeric"
            maxLength={3}
            value={age}
            onChange={(e) => setAge(e.target.value)}
            aria-label={copy("ageHint", lang)}
            placeholder={copy("ageHint", lang)}
            aria-invalid={error}
            className={inputClass}
          />
          {error && (
            <p role="alert" className="text-destructive">
              {copy("ageError", lang)}
            </p>
          )}
          <Button type="submit">{copy("next", lang)}</Button>
        </form>
      ) : (
        <div className="mt-4 grid max-w-md gap-2.5">
          {FINDER_OPTIONS[step].map((o) => (
            <Button
              key={o.label}
              variant="outline"
              className="min-h-14 justify-start text-lg font-medium"
              onClick={() => answer(o.patch)}
            >
              {copy(o.label, lang)}
            </Button>
          ))}
        </div>
      )}
      <div className="mt-6 flex items-center gap-4">
        {index > 0 && (
          <Button variant="ghost" onClick={() => setIndex(index - 1)}>
            {copy("back", lang)}
          </Button>
        )}
        <p className="text-base text-muted-foreground">{copy("answersPrivate", lang)}</p>
      </div>
    </section>
  );
}
