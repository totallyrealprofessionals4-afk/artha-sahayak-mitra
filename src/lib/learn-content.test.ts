import assert from "node:assert/strict";
import { describe, test } from "node:test";
import { buildCatalog, BUNDLED_GUIDES, hasOpenChecks } from "./catalog";
import { DOORS, QUILT } from "./quilt";
import { SCAM_STORIES } from "./experience";
import { GLOSSARY, LEARN, LESSON_CHECKS, monthsToGoal, parseRupees, PLAN } from "./learn-content";
import { LESSONS } from "./lessons";
import { CLOTHS, LOOK, THEME_FOR, THEMES } from "./themes";
import { APP_LANGS } from "./i18n";
import { CHANGES, EXTRA_SCHEMES, UPDATED_ON, UPDATES } from "./scheme-updates";

const triples: Array<{ en: string; hi: string; bn: string }> = [];
const collect = (v: unknown) => {
  if (!v || typeof v !== "object") return;
  const o = v as Record<string, unknown>;
  if (typeof o["en"] === "string" && typeof o["bn"] === "string") triples.push(o as never);
  else Object.values(o).forEach(collect);
};
collect([
  GLOSSARY,
  LEARN,
  LESSON_CHECKS,
  PLAN,
  CHANGES,
  UPDATES,
  EXTRA_SCHEMES,
  QUILT,
  DOORS,
  SCAM_STORIES,
  THEMES,
  LOOK,
]);

describe("new content", () => {
  test("Hindi and Bengali are never mixed up", () => {
    assert.ok(triples.length > 150);
    for (const t of triples) {
      assert.ok(t.hi.trim() && t.bn.trim(), t.en);
      assert.ok(!/[\u0980-\u09FF]/.test(t.hi) && !/[\u0904-\u0963]/.test(t.bn), t.en);
    }
  });
  test("every lesson has a check with a valid answer", () => {
    for (const l of LESSONS) {
      const c = LESSON_CHECKS[l.id];
      assert.ok(c && c.options[c.answer], l.id);
    }
  });
  test("goal months", () => {
    assert.equal(monthsToGoal(12000, 0, 1000), 12);
    assert.equal(monthsToGoal(1001, 0, 1000), 2);
    assert.equal(monthsToGoal(500, 900, 0), 0);
    assert.equal(monthsToGoal(500, 0, 0), null);
  });
  test("amounts typed in any script are read", () => {
    assert.equal(parseRupees("১২,৫০০"), 12500);
    assert.equal(parseRupees("₹ १,२००"), 1200);
    assert.equal(parseRupees("abc"), 0);
  });
});
describe("2026 scheme updates", () => {
  const get = (id: string) => buildCatalog().find((s) => s.id === id)!;
  test("old rows are corrected and still ask people to confirm", () => {
    assert.match(get("lakshmir-bhandar").name.en, /Annapurna/);
    assert.ok(hasOpenChecks(get("lakshmir-bhandar")));
    assert.ok(!JSON.stringify(buildCatalog()).includes("ds.wb.gov.in"));
  });
  test("a later correction by the organisers wins", () => {
    const rows = BUNDLED_GUIDES.map((s) =>
      s.id === "pmsby" ? { ...s, last_verified: "2027-02-01", cost: "Changed" } : s,
    );
    const row = buildCatalog(rows).find((s) => s.id === "pmsby")!;
    assert.equal(row.cost, "Changed");
    assert.equal(row.amount, undefined);
    assert.ok("2027-02-01" > UPDATED_ON);
  });
  test("every door on the quilt opens something real", () => {
    const ids = new Set(buildCatalog().map((s) => s.id));
    for (const d of Object.values(DOORS)) {
      assert.ok(d.schemes.length + d.links.length > 0);
      for (const id of d.schemes) assert.ok(ids.has(id), id);
    }
    for (const c of CHANGES) assert.ok(ids.has(c.id));
  });
});
describe("language cloths", () => {
  test("every language has its own cloth, words and full set of threads", () => {
    assert.equal(new Set(APP_LANGS.map((l) => THEME_FOR[l.code])).size, APP_LANGS.length);
    for (const l of APP_LANGS) {
      const c = CLOTHS[l.code];
      assert.ok(c.welcome && c.line && c.go);
      assert.equal(THEMES[THEME_FOR[l.code]].threads.length, 12);
    }
  });
  test("languages without a translation say so before anyone chooses them", () => {
    for (const l of APP_LANGS)
      assert.equal(Boolean(CLOTHS[l.code].pending), ["mr", "ks"].includes(l.code));
  });
});
