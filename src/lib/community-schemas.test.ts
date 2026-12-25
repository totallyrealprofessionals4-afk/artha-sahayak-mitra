import test from "node:test";
import assert from "node:assert/strict";
import { reportSchema, uploadSchema } from "./community-schemas";
const report = {
  id: "f12f58ec-afec-4f92-8a32-e5209c00ecf5",
  category: "upi",
  description: "A caller asked me for my payment PIN.",
  incidentDate: "",
  amountLost: null,
  suspectDetails: "",
  contact: "",
  consent: true,
  website: "",
};
test("Scam reports allow no contact details", () =>
  assert.equal(reportSchema.safeParse(report).success, true));
test("Scam reports allow an optional follow-up contact", () =>
  assert.equal(
    reportSchema.parse({ ...report, contact: "test@example.org" }).contact,
    "test@example.org",
  ));
test("Reports require explicit consent before leaving the phone", () =>
  assert.equal(reportSchema.safeParse({ ...report, consent: false }).success, false));
test("Library accepts slides and handouts in document formats", () => {
  assert.equal(uploadSchema.safeParse({ extension: "pptx", size: 1000 }).success, true);
  assert.equal(uploadSchema.safeParse({ extension: "pdf", size: 1000 }).success, true);
  assert.equal(uploadSchema.safeParse({ extension: "exe", size: 1000 }).success, false);
});
