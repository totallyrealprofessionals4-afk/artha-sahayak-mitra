import { useRouter } from "expo-router";
import { copy, formatDay } from "@shared/copy";
import { docProgress } from "@shared/preparation";
import { useCatalog, useLang, useStore } from "~/lib/store";
import { Btn, Independent, Page, Row, Rows, T } from "~/ui/kit";
import { OfflineBar } from "~/ui/OfflineBar";

export default function Applications() {
  const lang = useLang();
  const router = useRouter();
  const catalog = useCatalog();
  const preparations = useStore((s) => s.preparations);
  const rows = Object.entries(preparations)
    .flatMap(([id, prep]) => {
      const scheme = catalog.find((s) => s.id === id);
      return scheme ? [{ scheme, prep }] : [];
    })
    .sort((a, b) => (b.prep.updatedAt ?? 0) - (a.prep.updatedAt ?? 0));
  return (
    <>
      <OfflineBar />
      <Page bottomInset={false}>
        <Independent />
        {rows.length ? (
          <Rows>
            {rows.map(({ scheme, prep }) => {
              const p = docProgress(scheme, prep);
              return (
                <Row
                  key={scheme.id}
                  href={{ pathname: "/scheme/[id]", params: { id: scheme.id } }}
                  title={scheme.name[lang]}
                  note={
                    prep.submitted
                      ? copy("submittedOn", lang, { date: formatDay(prep.submitted.date, lang) })
                      : copy("papersReady", lang, { ready: p.ready, total: p.total })
                  }
                />
              );
            })}
          </Rows>
        ) : (
          <T>{copy("noPrep", lang)}</T>
        )}
        <Btn label={copy("chooseScheme", lang)} onPress={() => router.navigate("/schemes")} />
        <T style={{ marginTop: 12 }}>{copy("limits", lang)}</T>
        <T style={{ fontWeight: "600" }}>{copy("noAgent", lang)}</T>
        <Btn kind="line" label={copy("askTeam", lang)} onPress={() => router.push("/call-me")} />
      </Page>
    </>
  );
}
