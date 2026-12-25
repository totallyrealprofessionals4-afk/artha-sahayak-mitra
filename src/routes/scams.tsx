import { createFileRoute } from "@tanstack/react-router";
import { Phone } from "lucide-react";
import { ListenButton } from "@/components/ListenButton";
import { AppShell } from "@/components/AppShell";
import { ExternalRow, Row, RowList, SectionTitle } from "@/components/list";
import { copy } from "@/lib/copy";
import { SCAM_STORIES } from "@/lib/experience";
import { pageHead } from "@/lib/page-head";
import { QUILT } from "@/lib/quilt";
import { usePrefs } from "@/lib/prefs";

export const Route = createFileRoute("/scams")({
  head: () =>
    pageHead(
      "Money safety",
      "How common bank, UPI and fake scheme scams work, and who to call if you have lost money.",
    ),
  component: ScamsPage,
});

function ScamsPage() {
  const { lang } = usePrefs();
  return (
    <AppShell
      title={copy("safetyTitle", lang)}
      wide
      band={
        <>
          <p className="mt-3 text-lg">{copy("lostMoney", lang)}</p>
          <a href="tel:1930" className="btn-saffron mt-4 gap-2">
            <Phone className="size-5" aria-hidden />
            {copy("call1930", lang)}
          </a>
        </>
      }
    >
      <SectionTitle>{copy("examples", lang)}</SectionTitle>
      <p className="text-muted-foreground">{copy("examplesNote", lang)}</p>
      <div className="mt-4">
        {SCAM_STORIES.map((s) => (
          <article
            key={s.id}
            id={s.id}
            className="scroll-mt-2 stitch-top py-8 lg:grid lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] lg:gap-16 lg:py-12"
          >
            <div>
              <h3 className="text-[1.7rem] leading-snug lg:text-[2.25rem]">{s.title[lang]}</h3>
              <p className="mt-3 text-lg leading-relaxed">{s.story[lang]}</p>
              <p className="mb-4 mt-4 border-l-4 border-marigold pl-4 font-display text-xl font-bold text-primary">
                {s.lesson[lang]}
              </p>
              <ListenButton
                text={`${s.title[lang]}. ${s.story[lang]} ${s.lesson[lang]}`}
                lang={lang}
              />
            </div>
            {s.signs && s.steps && (
              <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:mt-1 lg:grid-cols-1">
                <div>
                  <h4 className="font-bold text-destructive">{QUILT.signs[lang]}</h4>
                  <ul className="mt-1.5 grid gap-1.5">
                    {s.signs.map((x) => (
                      <li key={x.en} className="flex gap-2">
                        <span aria-hidden className="font-bold text-destructive">
                          !
                        </span>
                        {x[lang]}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4 className="font-bold text-success">{QUILT.doThis[lang]}</h4>
                  <ul className="mt-1.5 grid gap-1.5">
                    {s.steps.map((x) => (
                      <li key={x.en} className="flex gap-2">
                        <span aria-hidden className="font-bold text-success">
                          ✓
                        </span>
                        {x[lang]}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}
          </article>
        ))}
      </div>
      <SectionTitle>{QUILT.helpTitle[lang]}</SectionTitle>
      <RowList className="lg:grid lg:grid-cols-2 lg:gap-x-16">
        <ExternalRow
          href="https://cybercrime.gov.in/"
          title={QUILT.h1930[lang]}
          note="1930, cybercrime.gov.in"
        />
        <ExternalRow
          href="https://sancharsaathi.gov.in/sfc/"
          title={QUILT.chakshu[lang]}
          note="Chakshu, sancharsaathi.gov.in"
        />
        <ExternalRow href="https://cms.rbi.org.in/" title={QUILT.rbi[lang]} note="cms.rbi.org.in" />
        <ExternalRow
          href="https://sachet.rbi.org.in/"
          title={QUILT.sachet[lang]}
          note="sachet.rbi.org.in"
        />
        <Row to="/report-scam" title={copy("reportToTeam", lang)} note={copy("reportNote", lang)} />
        <Row to="/lessons" search={{ lesson: "fraud" }} title={copy("readLesson", lang)} />
      </RowList>
    </AppShell>
  );
}
