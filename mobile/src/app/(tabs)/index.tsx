import { useRouter, type Href } from "expo-router";
import { useMemo } from "react";
import { View } from "react-native";
import { copy } from "@shared/copy";
import type { Lang } from "@shared/i18n";
import { getActiveLesson, LESSONS, localizedScreens, localizedText } from "@shared/lessons";
import { nextAction, suggestLesson, type NextAction } from "@shared/preparation";
import { useCatalog, useLang, useStore } from "~/lib/store";
import { Btn, Page, Row, Rows, Soft, st, T, Title, H, openUrl } from "~/ui/kit";
import { OfflineBar } from "~/ui/OfflineBar";

export default function Home() {
  const lang = useLang();
  const catalog = useCatalog();
  const lessons = useStore((s) => s.lessons);
  const age = useStore((s) => s.age);
  const preparations = useStore((s) => s.preparations);
  const action = useMemo(
    () =>
      nextAction({
        started: Object.entries(preparations).flatMap(([id, prep]) => {
          const scheme = catalog.find((s) => s.id === id);
          return scheme ? [{ scheme, prep }] : [];
        }),
        lesson: suggestLesson(age, LESSONS, lessons, getActiveLesson(new Date(), LESSONS)),
        completed: lessons,
      }),
    [preparations, catalog, age, lessons],
  );
  return (
    <>
      <OfflineBar />
      <Page bottomInset={false}>
        <Title>{copy("homeTitle", lang)}</Title>
        <NextStep action={action} lang={lang} />
        <Rows>
          <Row href="/schemes" title={copy("schemes", lang)} note={copy("schemesRow", lang)} />
          <Row
            href="/applications"
            title={copy("applications", lang)}
            note={copy("applicationsRow", lang)}
          />
          <Row
            href="/learn"
            title={copy("lessonsTitle", lang)}
            note={copy("learnRow", lang, {
              done: LESSONS.filter((l) => lessons.includes(l.id)).length,
              total: LESSONS.length,
            })}
          />
          <Row href="/safety" title={copy("safety", lang)} note={copy("safetyRow", lang)} />
          <Row
            href="/workshops"
            title={copy("workshops", lang)}
            note={copy("workshopsRow", lang)}
          />
          <Row href="/help" title={copy("help", lang)} note={copy("helpRow", lang)} />
        </Rows>
        <T>{copy("lostMoney", lang)}</T>
        <Btn kind="line" label={copy("call1930", lang)} onPress={() => openUrl("tel:1930")} />
      </Page>
    </>
  );
}

function NextStep({ action, lang }: { action: NextAction; lang: Lang }) {
  const router = useRouter();
  const view: { title: string; note: string; button: string; href: Href } =
    action.kind === "collect"
      ? {
          title: copy("collectPapers", lang, { name: action.scheme.name[lang] }),
          note: copy("papersReady", lang, { ready: action.ready, total: action.total }),
          button: copy("continueLabel", lang),
          href: { pathname: "/scheme/[id]", params: { id: action.scheme.id } },
        }
      : action.kind === "submit"
        ? {
            title: copy("submitReady", lang, { name: action.scheme.name[lang] }),
            note: "",
            button: copy("submitWhere", lang),
            href: { pathname: "/scheme/[id]", params: { id: action.scheme.id } },
          }
        : action.kind === "lesson"
          ? {
              title: localizedText(action.lesson.title, lang),
              note: `${localizedText(action.lesson.summary, lang)} ${copy("minutes", lang, { n: localizedScreens(action.lesson.body, lang).length })}${lang === "en" ? "." : "।"}`,
              button: copy("readLesson", lang),
              href: { pathname: "/lesson/[id]", params: { id: action.lesson.id } },
            }
          : {
              title: copy("findTitle", lang),
              note: copy("findBody", lang),
              button: copy("findSchemes", lang),
              href: "/finder",
            };
  return (
    <View style={st.next}>
      <Soft>{copy("nextStep", lang)}</Soft>
      <H style={{ marginTop: 0 }}>{view.title}</H>
      {view.note ? <T>{view.note}</T> : null}
      <Btn testID="next-step" label={view.button} onPress={() => router.push(view.href)} />
    </View>
  );
}
