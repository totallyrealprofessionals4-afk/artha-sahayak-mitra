import assert from "node:assert/strict";
import { describe, test } from "node:test";
import { rankSchemes, type FinderAnswers } from "./apply";
import { BUNDLED_GUIDES, buildCatalog, filterCatalog, hasOpenChecks, stripVerify } from "./catalog";
import { finderSteps, FINDER_OPTIONS, parseAge } from "./finder";

const catalog = buildCatalog();
const person: FinderAnswers = {
  age: 45,
  gender: "female",
  inWestBengal: true,
  student: false,
  widow: false,
  income: "under10k",
  bank: true,
};
const ids = (a: Partial<FinderAnswers>) =>
  rankSchemes(catalog, { ...person, ...a }).map((m) => m.scheme.id);

describe("scheme catalogue", () => {
  test("covers every bundled guide and summary once", () => {
    const all = catalog.map((s) => s.id);
    assert.equal(new Set(all).size, all.length);
    for (const id of [
      ...BUNDLED_GUIDES.map((s) => s.id),
      "sukanya",
      "utkarsh-skill",
      "rupashree",
      "ujjwala",
      "ayushman-bharat",
      "aikyashree",
    ])
      assert.ok(all.includes(id), id);
  });
  test("an empty server answer keeps the bundled list", () =>
    assert.equal(buildCatalog([]).length, catalog.length));
  test("a scheme archived by the organisers disappears", () => {
    const rows = BUNDLED_GUIDES.map((s) => (s.id === "kanyashree" ? { ...s, active: false } : s));
    assert.ok(!buildCatalog(rows).some((s) => s.id === "kanyashree"));
  });
  test("every link to a source is https and every scheme names papers and steps in three languages", () => {
    for (const s of catalog) {
      for (const p of s.where_to_apply) assert.ok(!p.url || p.url.startsWith("https://"), s.id);
      for (const l of ["en", "hi", "bn"] as const) {
        assert.equal(s.documents[l].length, s.documents.en.length, `${s.id} papers ${l}`);
        assert.ok(s.steps[l].length > 0 && s.name[l].trim(), `${s.id} ${l}`);
      }
    }
  });
  test("search works in Bengali, Hindi and English", () => {
    for (const q of ["কন্যাশ্রী", "कन्याश्री", "kanyashree"])
      assert.ok(
        filterCatalog(catalog, q).some((s) => s.id === "kanyashree"),
        q,
      );
    assert.equal(filterCatalog(catalog, "zzzz").length, 0);
    assert.ok(filterCatalog(catalog, "", "wb").every((s) => s.residence === "wb"));
  });
  test("organiser notes never reach the public", () => {
    for (const s of catalog)
      for (const l of ["en", "hi", "bn"] as const)
        for (const t of [s.short_description[l], s.eligibility[l], s.income_criteria[l]])
          assert.ok(!stripVerify(t, l).includes("VERIFY"));
  });
  test("unconfirmed schemes are flagged", () =>
    assert.equal(hasOpenChecks(catalog.find((s) => s.id === "lakshmir-bhandar")!), true));
});

describe("scheme matching", () => {
  test("school-age girl sees Kanyashree", () =>
    assert.ok(ids({ age: 16, student: true }).includes("kanyashree")));
  test("Kanyashree is not offered to an adult", () =>
    assert.ok(!ids({ student: true }).includes("kanyashree")));
  test("widow pension needs widowhood", () => {
    assert.ok(ids({ widow: true }).includes("widow-pension-wb"));
    assert.ok(!ids({}).includes("widow-pension-wb"));
  });
  test("old age pension starts at 60", () => {
    assert.ok(ids({ age: 60 }).includes("old-age-pension"));
    assert.ok(!ids({ age: 59 }).includes("old-age-pension"));
  });
  test("state schemes need West Bengal", () =>
    assert.ok(
      rankSchemes(catalog, { ...person, inWestBengal: false }).every(
        (m) => m.scheme.residence === "india",
      ),
    ));
  test("a clear income limit is respected", () => {
    assert.ok(ids({ age: 20 }).includes("rupashree"));
    assert.ok(!ids({ age: 20, income: "over50k" }).includes("rupashree"));
  });
});

describe("finder", () => {
  test("only women are asked about widowhood", () => {
    assert.ok(finderSteps({ gender: "female" }).includes("widow"));
    assert.ok(!finderSteps({ gender: "male" }).includes("widow"));
  });
  test("choosing man clears an earlier widow answer", () =>
    assert.equal(FINDER_OPTIONS.gender[1]?.patch.widow, false));
  test("ages in Bengali and Hindi digits", () => {
    assert.equal(parseAge("৫২"), 52);
    assert.equal(parseAge("५२"), 52);
  });
  test("bad ages are refused", () => {
    for (const v of ["", "0", "120", "abc", "4.5", "-3"]) assert.equal(parseAge(v), null, v);
  });
});
