import assert from "node:assert/strict";
import { describe, test } from "node:test";
import { askAssistant, createStreamParser, textMessage } from "./chat-stream";
import { parseInline, parseRichText } from "./rich-text";

const event = (o: unknown) => `data: ${JSON.stringify(o)}\n\n`;
describe("answer stream", () => {
  test("joins text split across chunks and ignores other events", () => {
    let out = "";
    const p = createStreamParser((d) => {
      out += d;
    });
    const raw =
      event({ type: "start" }) +
      event({ type: "reasoning-delta", delta: "hidden" }) +
      event({ type: "text-delta", delta: "নম" }) +
      event({ type: "text-delta", delta: "স্কার" }) +
      "data: [DONE]\n\n";
    for (let i = 0; i < raw.length; i += 7) p.push(raw.slice(i, i + 7));
    p.end();
    assert.equal(out, "নমস্কার");
  });
  test("server errors are reported", () =>
    assert.throws(
      () => createStreamParser(() => {}).push(event({ type: "error", errorText: "busy" })),
      /busy/,
    ));
  test("an empty or failed answer is an error, never a blank reply", async () => {
    const base = {
      url: "/x",
      messages: [textMessage("user", "q")],
      lang: "bn",
      persona: null,
      onText: () => {},
    };
    await assert.rejects(
      askAssistant({ ...base, fetcher: async () => new Response("", { status: 200 }) }),
    );
    await assert.rejects(
      askAssistant({ ...base, fetcher: async () => new Response("", { status: 500 }) }),
    );
  });
});
describe("answer formatting", () => {
  test("lists, bold and links", () => {
    const b = parseRichText("**Note**\n\n1. One\n2. Two\n\n- See https://ds.wb.gov.in/.");
    assert.equal(b.length, 3);
    assert.deepEqual(b[1], { type: "ol", start: 1, items: [[{ text: "One" }], [{ text: "Two" }]] });
    assert.ok(JSON.stringify(b[2]).includes('"href":"https://ds.wb.gov.in/"'));
  });
  test("only https links become links", () =>
    assert.ok(parseInline("[x](javascript:alert) [y](http://a.b)").every((p) => !p.href)));
});
