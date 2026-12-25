import { describe, test } from "node:test";
import assert from "node:assert/strict";
import { buildCatalog } from "./catalog";
import { SCHEMES } from "./schemes";
import { SCHEME_SOURCES } from "./scheme-sources";
import { workshopReference } from "./workshop-knowledge.server";

describe("official scheme references", () => {
  test("all 14 schemes have government sources", () => {
    assert.equal(SCHEMES.length, 14);
    for (const scheme of SCHEMES) {
      const sources = SCHEME_SOURCES[scheme.id];
      assert.ok(sources && sources.length > 0, scheme.id);
      for (const source of sources) {
        const url = new URL(source.url);
        assert.equal(url.protocol, "https:");
        assert.ok(url.hostname.endsWith(".gov.in") || url.hostname === "wbmdfcscholarship.in");
      }
    }
  });
  test("both insurance policies have separate information pages", () => {
    assert.deepEqual(
      SCHEME_SOURCES["jeevan-jyoti-suraksha"]?.map((source) => source.url),
      ["https://www.myscheme.gov.in/schemes/pmjjby", "https://www.myscheme.gov.in/schemes/pmsby"],
    );
  });
  test("Lakshmir Bhandar summary does not invent a family income-tax exclusion", () => {
    const scheme = SCHEMES.find((item) => item.id === "lakshmir-bhandar");
    assert.ok(scheme);
    assert.equal(scheme.who.en.includes("family does not pay income tax"), false);
    assert.ok(scheme.who.en.includes("25 to 60"));
    assert.ok(scheme.who.en.includes("regular government salary or pension"));
  });
  test("assistant reference includes the same official links as cards", () => {
    const reference = workshopReference();
    for (const s of buildCatalog())
      for (const p of s.where_to_apply) assert.ok(reference.includes(p.url), s.id);
    assert.ok(reference.includes("Never invent camp dates"));
    assert.ok(reference.includes("Not everyone qualifies"));
  });
});
