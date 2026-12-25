import { copy } from "@shared/copy";
import {
  formatTurnoverDate,
  getActiveLesson,
  getNextTurnoverDate,
  LESSONS,
  localizedText,
  type Lesson,
} from "@shared/lessons";
import { useLang, useStore } from "~/lib/store";
import { H, Page, Row, Rows, Soft } from "~/ui/kit";
import { OfflineBar } from "~/ui/OfflineBar";

export default function Learn() {
  const lang = useLang();
  const done = useStore((s) => s.lessons);
  const now = new Date();
  const current = getActiveLesson(now, LESSONS);
  const row = (l: Lesson) => (
    <Row
      key={l.id}
      href={{ pathname: "/lesson/[id]", params: { id: l.id } }}
      title={localizedText(l.title, lang)}
      note={localizedText(l.summary, lang)}
      {...(done.includes(l.id) ? { meta: copy("read", lang) } : {})}
    />
  );
  return (
    <>
      <OfflineBar />
      <Page bottomInset={false}>
        <Soft>
          {copy("learnRow", lang, {
            done: LESSONS.filter((l) => done.includes(l.id)).length,
            total: LESSONS.length,
          })}
        </Soft>
        {current ? (
          <>
            <H style={{ marginTop: 0 }}>
              {copy("currentTopic", lang, {
                date: formatTurnoverDate(getNextTurnoverDate(now), lang),
              })}
            </H>
            <Rows>{row(current)}</Rows>
          </>
        ) : null}
        <H>{copy("allLessons", lang)}</H>
        <Rows>{LESSONS.filter((l) => l.id !== current?.id).map(row)}</Rows>
      </Page>
    </>
  );
}
