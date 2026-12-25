import assert from "node:assert/strict";
import { describe, test } from "node:test";
import { buildCatalog } from "./catalog";
import { HOME, matchFamily, MESSAGES, type Family } from "./home-content";

const catalog = buildCatalog();
const run = (ages: Family["ages"], more: Partial<Family> = {}) =>
  matchFamily(catalog, { ages, income: "under10k", widow: false, ...more });
const has = (r: ReturnType<typeof run>, id: string, member: string) =>
  r.some((m) => m.scheme.id === id && m.members.includes(member as never));

describe("family finder on Home", () => {
  test("nobody selected shows nothing", () => assert.deepEqual(run({}), []));
  test("each person brings their own schemes", () => {
    const r = run({ mother: 42, daughter: 15, grandfather: 70 });
    assert.ok(
      has(r, "lakshmir-bhandar", "mother") &&
        has(r, "kanyashree", "daughter") &&
        has(r, "old-age-pension", "grandfather"),
    );
    assert.ok(!has(r, "lakshmir-bhandar", "daughter") && !has(r, "kanyashree", "mother"));
  });
  test("changing an age changes the answer", () => {
    assert.ok(!has(run({ grandfather: 59 }), "old-age-pension", "grandfather"));
    assert.ok(has(run({ grandfather: 60 }), "old-age-pension", "grandfather"));
  });
  test("the marriage grant is only for a grown daughter", () => {
    assert.ok(!has(run({ mother: 42 }), "rupashree", "mother"));
    assert.ok(!has(run({ daughter: 17 }), "rupashree", "daughter"));
    assert.ok(has(run({ daughter: 20 }), "rupashree", "daughter"));
  });
  test("widow pension appears only when ticked", () => {
    assert.ok(!has(run({ mother: 42 }), "widow-pension-wb", "mother"));
    assert.ok(has(run({ mother: 42 }, { widow: true }), "widow-pension-wb", "mother"));
  });
  test("a scheme is listed once, however many people it suits", () => {
    const ids = run({ mother: 42, father: 46, son: 12 }).map((m) => m.scheme.id);
    assert.equal(new Set(ids).size, ids.length);
  });
});
describe("home text", () => {
  test("three languages in the right script", () => {
    for (const t of [...Object.values(HOME), ...MESSAGES.flatMap((m) => [m.from, m.text, m.why])]) {
      assert.match(t.hi, /[\u0904-\u097F]/);
      assert.match(t.bn, /[\u0980-\u09FF]/);
      assert.ok(!/[\u0980-\u09FF]/.test(t.hi) && !/[\u0904-\u0963]/.test(t.bn), t.en);
    }
  });
  test("the game has both real messages and scams, and no live links", () => {
    assert.ok(MESSAGES.some((m) => m.scam) && MESSAGES.some((m) => !m.scam));
    assert.ok(!MESSAGES.some((m) => /https?:/.test(JSON.stringify(m))));
  });
});
