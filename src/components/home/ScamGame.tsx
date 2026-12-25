import { Link } from "@tanstack/react-router";
import { Phone } from "lucide-react";
import { useState } from "react";
import { copy, localNumber } from "@/lib/copy";
import { HOME, MESSAGES } from "@/lib/home-content";
import { StitchArt } from "@/components/quilt/StitchArt";
import type { Lang } from "@/lib/i18n";

/** Five example messages, one decision each. */
export function ScamGame({ lang }: { lang: Lang }) {
  const [at, setAt] = useState(0);
  const [answer, setAnswer] = useState<boolean | null>(null);
  const [right, setRight] = useState(0);
  const m = MESSAGES[at];
  const decide = (scam: boolean) => {
    if (!m || answer !== null) return;
    setAnswer(scam);
    if (scam === m.scam) setRight(right + 1);
  };
  const button = "min-h-14 rounded-md px-5 text-lg font-semibold";
  return (
    <section aria-labelledby="scam-title" className="bg-[#561b23] text-structure-foreground">
      <div className="mx-auto max-w-6xl gap-14 px-4 py-10 lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:items-center lg:py-12">
        <div>
          <StitchArt
            name="phone"
            cloth="maroon"
            sew
            className="band-art mb-2 hidden max-w-80 lg:block"
          />
          <h2 id="scam-title" className="text-[1.9rem] leading-[1.2] lg:text-[3rem]">
            {HOME.scamTitle[lang]}
          </h2>
          <p className="mt-2 text-lg">{HOME.scamLead[lang]}</p>
          <p className="mt-6 hidden text-lg lg:block">{copy("lostMoney", lang)}</p>
          <a
            href="tel:1930"
            className="mt-3 hidden min-h-12 items-center gap-2 rounded-md border border-structure-foreground/60 px-4 text-lg font-semibold lg:inline-flex"
          >
            <Phone className="size-5" aria-hidden />
            {copy("call1930", lang)}
          </a>
        </div>
        <div className="mt-6 lg:mt-0">
          {m ? (
            <>
              <div
                className="flex gap-1.5"
                role="img"
                aria-label={copy("stepOf", lang, { n: at + 1, total: MESSAGES.length })}
              >
                {MESSAGES.map((x, i) => (
                  <span
                    key={x.id}
                    className={`h-1.5 flex-1 rounded-full ${i <= at ? "bg-marigold" : "bg-structure-foreground/30"}`}
                  />
                ))}
              </div>
              <div className="mt-4 min-h-44 rounded-3xl rounded-bl-sm bg-card p-5 text-card-foreground lg:p-7">
                <p className="text-base text-muted-foreground">{m.from[lang]}</p>
                <p className="mt-1.5 text-xl leading-relaxed lg:text-2xl lg:leading-relaxed">
                  {m.text[lang]}
                </p>
              </div>
              {answer === null ? (
                <div className="mt-4 grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => decide(false)}
                    className={`${button} bg-card text-card-foreground`}
                  >
                    {HOME.safe[lang]}
                  </button>
                  <button
                    type="button"
                    onClick={() => decide(true)}
                    className={`${button} bg-marigold text-foreground`}
                  >
                    {HOME.scam[lang]}
                  </button>
                </div>
              ) : (
                <div className="mt-4" role="status">
                  <p className="text-xl font-bold">
                    {(answer === m.scam ? HOME.right : HOME.wrong)[lang]}
                  </p>
                  <p className="mt-1 text-lg">{m.why[lang]}</p>
                  <button
                    type="button"
                    onClick={() => {
                      setAnswer(null);
                      setAt(at + 1);
                    }}
                    className={`${button} mt-4 bg-marigold text-foreground`}
                  >
                    {HOME.nextOne[lang]}
                  </button>
                </div>
              )}
            </>
          ) : (
            <div role="status" className="rounded-2xl bg-card p-6 text-card-foreground">
              <p className="font-display text-2xl font-bold">
                {HOME.score[lang]
                  .replace("{n}", localNumber(right, lang))
                  .replace("{total}", localNumber(MESSAGES.length, lang))}
              </p>
              <div className="mt-4 flex flex-wrap gap-3">
                <Link
                  to="/scams"
                  className={`${button} inline-flex items-center bg-primary text-primary-foreground`}
                >
                  {HOME.learnMore[lang]}
                </Link>
                <button
                  type="button"
                  onClick={() => {
                    setAt(0);
                    setRight(0);
                  }}
                  className={`${button} border border-input`}
                >
                  {HOME.playAgain[lang]}
                </button>
              </div>
            </div>
          )}
          <p className="mt-6 text-lg lg:hidden">
            {copy("lostMoney", lang)}{" "}
            <a
              href="tel:1930"
              className="inline-flex min-h-11 items-center font-bold underline underline-offset-4"
            >
              {copy("call1930", lang)}
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
