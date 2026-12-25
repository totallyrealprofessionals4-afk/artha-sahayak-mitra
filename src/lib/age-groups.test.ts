import assert from "node:assert/strict";
import { describe, test } from "node:test";
import {
  AGE_GROUPS,
  AGE_TEXT,
  FOR_YOU,
  getRecommendedTopics,
  GROUPS,
  homeParts,
  INTEREST,
  INTERESTS,
  isAgeGroup,
  lessonOrder,
  say,
  TOPICS,
  type AgeGroup,
} from "./age-groups";
import { buildCatalog } from "./catalog";
import { CATEGORY_LABEL } from "./copy";
import { SCAM_STORIES } from "./experience";
import { LESSONS } from "./lessons";

const ALL: AgeGroup[] = [...AGE_GROUPS, "unspecified"];
const ids = (...a: Parameters<typeof getRecommendedTopics>) =>
  getRecommendedTopics(...a).map((x) => x.id);

describe("age groups", () => {
  test("only known groups are accepted from storage", () => {
    for (const a of ALL) assert.ok(isAgeGroup(a));
    for (const a of [null, "", "teen", "60", 13]) assert.ok(!isAgeGroup(a));
  });
  test("every suggestion leads to something that exists", () => {
    const catalog = buildCatalog();
    for (const [id, topic] of Object.entries(TOPICS)) {
      if (topic.lesson)
        assert.ok(
          LESSONS.some((l) => l.id === topic.lesson),
          id,
        );
      if (topic.to === "/scams")
        assert.ok(
          SCAM_STORIES.some((s) => s.id === topic.hash),
          id,
        );
      const kind = topic.search?.["kind"];
      if (kind) {
        assert.ok(String(kind) in CATEGORY_LABEL, id);
        assert.ok(
          catalog.some((s) => s.category === kind),
          id + " has schemes",
        );
      }
    }
  });
  test("each group gets at least five different topics", () => {
    for (const a of [...ALL, null]) {
      const list = ids(a);
      assert.ok(list.length >= 5);
      assert.equal(new Set(list).size, list.length);
    }
  });
  test("groups lead with different things and an unknown age is balanced", () => {
    assert.equal(ids("60-plus")[0], "pension");
    assert.equal(ids("13-17")[0], "saving");
    assert.deepEqual(ids(null), ids("unspecified"));
    assert.ok(getRecommendedTopics(null).every((x) => x.because === "general"));
  });
  test("what someone asks for comes before what their age suggests", () => {
    const list = getRecommendedTopics("60-plus", ["workshops", "savings"]);
    assert.deepEqual(
      list.slice(0, 2).map((x) => x.id),
      ["workshops", "planner"],
    );
    assert.equal(list[0]?.because, "workshops");
    assert.ok(list.some((x) => x.id === "pension"));
  });
  test("finished lessons move to the end and are not lost", () => {
    const list = ids("13-17", [], ["saving"]);
    assert.notEqual(list[0], "saving");
    assert.ok(list.includes("saving"));
  });
  test("lesson order is empty until something is chosen", () => {
    assert.deepEqual(lessonOrder(null), []);
    assert.equal(lessonOrder("13-17")[0], "saving");
    assert.equal(lessonOrder("unspecified", ["scams"])[0], "fraud");
  });
  test("every part of Home is there for everyone", () => {
    for (const a of ALL)
      assert.deepEqual([...homeParts(a)].sort(), ["changes", "family", "jar", "lessons", "scam"]);
  });
  test("teenagers are not pointed at loans, jobs or pensions first", () => {
    for (const id of ids("13-17").slice(0, 5))
      assert.ok(!["pension", "job-scam", "protection"].includes(id));
  });
  test("all words are written in every language", () => {
    const walk = (v: unknown, path: string): void => {
      if (typeof v === "string") assert.ok(v.trim() || path.includes("unspecified.range"), path);
      else if (v && typeof v === "object")
        for (const [k, x] of Object.entries(v)) walk(x, `${path}.${k}`);
    };
    walk({ AGE_TEXT, GROUPS, TOPICS, INTEREST, FOR_YOU }, "");
    assert.equal(INTERESTS.length, 6);
    assert.equal(say(AGE_TEXT.go, "ks"), AGE_TEXT.go.hi);
    assert.equal(say(AGE_TEXT.go, "mr"), AGE_TEXT.go.mr);
  });
});
