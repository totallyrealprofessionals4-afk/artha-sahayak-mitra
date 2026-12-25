import assert from "node:assert/strict";
import { describe, test } from "node:test";
import { arrivals, AUTO_STOP, INTRO, INTRO_CARDS, smashSpeed } from "./intro-content";

describe("opening", () => {
  test("messages arrive faster and faster, and all land before it ends by itself", () => {
    const t = arrivals(54);
    for (let i = 2; i < t.length; i++) assert.ok(t[i]! - t[i - 1]! <= t[i - 1]! - t[i - 2]! + 1e-9);
    assert.ok(t.at(-1)! < AUTO_STOP - 1);
  });
  test("freeze, slow motion, then full speed", () =>
    assert.deepEqual([0.05, 0.4, 1].map(smashSpeed), [0, 0.22, 1.15]));
  test("text exists in the right scripts and holds no links or phone numbers", () => {
    for (const t of [...Object.values(INTRO), ...INTRO_CARDS.flatMap((c) => [c.from, c.text])])
      assert.ok(
        !/https?:|\d{5}/.test(t.en + t.hi + t.bn) &&
          !/[\u0980-\u09FF]/.test(t.hi) &&
          !/[\u0904-\u0963]/.test(t.bn),
        t.en,
      );
  });
});
