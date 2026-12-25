import { test } from "node:test";
import assert from "node:assert/strict";
import { resolveAboutCopy } from "./about-content";

test("Missing language data falls back to English", () => {
  const english = resolveAboutCopy();
  const result = resolveAboutCopy({ mission: "", blocks: [], help: [] });
  assert.deepEqual(result, english);
});

test("Partial translations preserve available fields and fall back individually", () => {
  const english = resolveAboutCopy();
  const result = resolveAboutCopy({
    mission: "Translated mission",
    blocks: [{ heading: "Translated heading", paragraphs: ["Translated paragraph"] }],
    help: ["Translated point"],
  });
  assert.equal(result.mission, "Translated mission");
  assert.equal(result.blocks[0]?.heading, "Translated heading");
  assert.equal(result.blocks[0]?.paragraphs[0], "Translated paragraph");
  assert.equal(result.blocks[0]?.paragraphs[1], english.blocks[0]?.paragraphs[1]);
  assert.equal(result.help[0], "Translated point");
  assert.equal(result.help[1], english.help[1]);
});
