import { createFileRoute, Link } from "@tanstack/react-router";
import { AppShell } from "@/components/AppShell";
import { HelpRequestForm } from "@/components/apply/HelpRequestForm";
import { Row, RowList } from "@/components/list";
import { Button } from "@/components/ui/button";
import { copy, formatDay } from "@/lib/copy";
import { pageHead } from "@/lib/page-head";
import { docProgress } from "@/lib/preparation";
import { usePrefs } from "@/lib/prefs";
import { useCatalog } from "@/lib/use-catalog";
import { usePreparations } from "@/lib/use-preparation";

export const Route = createFileRoute("/apply/")({
  head: () =>
    pageHead(
      "Prepare an application",
      "Tick off the papers you need, see where to submit and keep your receipt number. Applying is done at the official office, camp or website.",
    ),
  component: ApplyPage,
});

function ApplyPage() {
  const { lang } = usePrefs();
  const { list } = useCatalog();
  const preparations = usePreparations();
  const rows = Object.entries(preparations)
    .flatMap(([id, prep]) => {
      const scheme = list.find((s) => s.id === id);
      return scheme ? [{ scheme, prep }] : [];
    })
    .sort((a, b) => (b.prep.updatedAt ?? 0) - (a.prep.updatedAt ?? 0));
  return (
    <AppShell title={copy("applications", lang)} notice>
      {rows.length ? (
        <RowList>
          {rows.map(({ scheme, prep }) => {
            const p = docProgress(scheme, prep);
            return (
              <Row
                key={scheme.id}
                to="/apply/$schemeId"
                params={{ schemeId: scheme.id }}
                title={scheme.name[lang]}
                note={
                  prep.submitted
                    ? copy("submittedOn", lang, { date: formatDay(prep.submitted.date, lang) })
                    : copy("papersReady", lang, { ready: p.ready, total: p.total })
                }
              />
            );
          })}
        </RowList>
      ) : (
        <p>{copy("noPrep", lang)}</p>
      )}
      <Button asChild className="mt-5 w-full sm:w-auto sm:px-6">
        <Link to="/schemes">{copy("chooseScheme", lang)}</Link>
      </Button>
      <p className="mt-8">{copy("limits", lang)}</p>
      <p className="mt-2 font-semibold">{copy("noAgent", lang)}</p>
      <div id="call" className="mt-8 scroll-mt-24">
        <HelpRequestForm lang={lang} />
      </div>
      <RowList className="mt-8">
        <Row to="/my-applications" title={copy("accountApps", lang)} />
      </RowList>
    </AppShell>
  );
}
