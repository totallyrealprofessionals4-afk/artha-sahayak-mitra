import { describe, test } from "node:test";
import assert from "node:assert/strict";
import { WORKSHOP_FAQS } from "./workshop-faqs";

describe("workshop answer facts", () => {
  test("₹50 saved for 52 weeks totals ₹2,600 before interest", () => {
    const faq = WORKSHOP_FAQS.find((item) => item.id === "small-savings");
    assert.ok(faq?.answer.includes(`₹${(50 * 52).toLocaleString("en-IN")}`));
  });
  test("receiving UPI money never requires a PIN", () => {
    const faq = WORKSHOP_FAQS.find((item) => item.id === "receive-upi");
    assert.ok(faq?.answer.includes("does not require your UPI PIN"));
    assert.ok(faq?.answer.includes("A PIN authorizes a debit, not receipt"));
  });
  test("camp dates are unknown rather than invented", () => {
    const faq = WORKSHOP_FAQS.find((item) => item.id === "camp-visit");
    assert.ok(faq?.answer.includes("Camp dates and locations are not in this reference"));
    assert.ok(faq?.answer.includes("https://jks.wb.gov.in/"));
  });
});
