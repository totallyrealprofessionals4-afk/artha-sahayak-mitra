import { test } from "node:test";
import assert from "node:assert/strict";
import { helpRequestSchema } from "./apply-schemas";
const ok = {
  id: crypto.randomUUID(),
  firstName: "Rina",
  phone: "+91 98765 43210",
  language: "bn",
  preferredTime: "Evening",
  schemeId: "",
  consent: true,
  website: "",
};
test("help request needs consent", () =>
  assert.equal(helpRequestSchema.safeParse({ ...ok, consent: false }).success, false));
test("help request rejects spam honeypot", () =>
  assert.equal(helpRequestSchema.safeParse({ ...ok, website: "x" }).success, false));
test("help request accepts a valid phone", () =>
  assert.equal(helpRequestSchema.safeParse(ok).success, true));
test("help request rejects letters as phone", () =>
  assert.equal(helpRequestSchema.safeParse({ ...ok, phone: "call me" }).success, false));
