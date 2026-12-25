import assert from "node:assert/strict";
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { describe, test } from "node:test";
import { COPY, copy, localNumber } from "./copy";
import { contentLang } from "./i18n";

const BENGALI = /[\u0980-\u09FF]/,
  DEVANAGARI = /[\u0904-\u0963\u0966-\u097F]/,
  LATIN_ACCENT = /[\u0100-\u017F]/;
const files = (dir: string): string[] =>
  readdirSync(dir).flatMap((f) => {
    const p = join(dir, f);
    return statSync(p).isDirectory()
      ? files(p)
      : /\.(tsx?|json)$/.test(f) && !/\.test\./.test(f)
        ? [p]
        : [];
  });

describe("interface text", () => {
  test("every line exists in English, Hindi and Bengali, in the right script", () => {
    for (const [key, v] of Object.entries(COPY)) {
      assert.ok(v.en.trim() && v.hi.trim() && v.bn.trim(), key);
      assert.ok(!BENGALI.test(v.hi) && !DEVANAGARI.test(v.bn), `${key} mixes scripts`);
      if (key !== "optional")
        assert.ok(DEVANAGARI.test(v.hi) && BENGALI.test(v.bn), `${key} looks untranslated`);
    }
  });
  test("placeholders match across languages", () => {
    const slots = (t: string) => (t.match(/\{\w+\}/g) ?? []).sort().join();
    for (const [key, v] of Object.entries(COPY)) {
      assert.equal(slots(v.hi), slots(v.en), key);
      assert.equal(slots(v.bn), slots(v.en), key);
    }
  });
  test("numbers follow the language", () => {
    assert.equal(copy("papersReady", "bn", { ready: 2, total: 5 }), "৫টির মধ্যে ২টি কাগজ তৈরি");
    assert.equal(localNumber(12, "en"), "12");
  });
  test("Marathi and Kashmiri show Hindi until they are translated", () => {
    assert.equal(contentLang("mr"), "hi");
    assert.equal(contentLang("ks"), "hi");
  });
  test("no word anywhere mixes Bengali, Hindi and accented Latin letters", () => {
    const root = join(import.meta.dirname, "..");
    const bad = files(root).flatMap((f) =>
      (
        readFileSync(f, "utf8").match(
          // eslint-disable-next-line no-misleading-character-class -- joiners are part of words
          /[\u0100-\u017F\u0900-\u0965\u0970-\u09E5\u09F0-\u09FFA-Za-z\u200c\u200d]+/g,
        ) ?? []
      )
        .filter((w) => [BENGALI, DEVANAGARI, LATIN_ACCENT].filter((r) => r.test(w)).length > 1)
        .map((w) => `${f}: ${w}`),
    );
    assert.deepEqual(bad, []);
  });
});
