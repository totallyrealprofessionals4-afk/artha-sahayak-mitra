import assert from "node:assert/strict";
import { describe, test } from "node:test";
import { buildCatalog } from "./catalog";
import { LESSONS } from "./lessons";
import {
  docProgress,
  emptyPreparation,
  isDocReady,
  nextAction,
  parsePreparation,
  setDocReady,
  suggestLesson,
} from "./preparation";

const scheme = buildCatalog().find((s) => s.id === "kanyashree")!;
const lesson = LESSONS[0]!;

describe("papers checklist", () => {
  test("ticks survive a language change", () =>
    assert.equal(isDocReady(scheme, setDocReady(scheme, emptyPreparation(), 1, true), 1), true));
  test("ticks saved by the older website still count, in any language", () => {
    const old = parsePreparation(
      JSON.stringify({ docs: [scheme.documents.bn[0]], details: { name: "A" } }),
    )!;
    assert.equal(isDocReady(scheme, old, 0), true);
    assert.equal(old.details.phone, "");
    assert.equal(docProgress(scheme, setDocReady(scheme, old, 0, false)).ready, 0);
  });
  test("damaged records are ignored", () => {
    for (const v of ["{", "null", "[]", '{"docs":5}']) assert.equal(parsePreparation(v), null);
  });
});

describe("next step on Home", () => {
  const all = (n: number) =>
    scheme.documents.en.reduce(
      (p, _, i) => (i < n ? setDocReady(scheme, p, i, true) : p),
      emptyPreparation(),
    );
  test("an unfinished checklist comes first", () =>
    assert.deepEqual(nextAction({ started: [{ scheme, prep: all(1) }], lesson, completed: [] }), {
      kind: "collect",
      scheme,
      ready: 1,
      total: 3,
    }));
  test("a full checklist points to where to submit", () =>
    assert.equal(
      nextAction({ started: [{ scheme, prep: all(3) }], lesson, completed: [] }).kind,
      "submit",
    ));
  test("a submitted application makes way for a lesson", () =>
    assert.equal(
      nextAction({
        started: [
          { scheme, prep: { ...all(3), submitted: { reference: "", date: "2026-12-01" } } },
        ],
        lesson,
        completed: [],
      }).kind,
      "lesson",
    ));
  test("with every lesson read, it suggests the finder", () => {
    const done = LESSONS.map((l) => l.id);
    assert.equal(
      nextAction({
        started: [],
        lesson: suggestLesson(null, LESSONS, done, lesson),
        completed: done,
      }).kind,
      "find",
    );
  });
  test("an age group brings its own lessons forward", () => {
    assert.equal(suggestLesson("60-plus", LESSONS, [], lesson)?.id, "payments");
    assert.equal(suggestLesson("60-plus", LESSONS, ["payments"], lesson)?.id, "fraud");
    assert.equal(suggestLesson("60-plus", LESSONS, ["payments", "fraud"], lesson)?.id, lesson.id);
    assert.equal(suggestLesson("unspecified", LESSONS, [], lesson)?.id, lesson.id);
    assert.equal(suggestLesson(null, LESSONS, [], lesson)?.id, lesson.id);
  });
});
