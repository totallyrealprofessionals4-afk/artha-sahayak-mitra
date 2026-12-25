import { describe, test } from "node:test";
import assert from "node:assert/strict";
import {
  cleanForSpeech,
  detectSensitive,
  rankSchemes,
  rupeesToWords,
  type DbScheme,
  type FinderAnswers,
} from "./apply";

const base = (o: Partial<DbScheme>): DbScheme => ({
  id: "x",
  emoji: "",
  name: { en: "", hi: "", bn: "" },
  short_description: { en: "", hi: "", bn: "" },
  eligibility: { en: "", hi: "", bn: "" },
  age_min: null,
  age_max: null,
  gender: "any",
  residence: "india",
  income_criteria: { en: "", hi: "", bn: "" },
  category: "",
  needs_student: false,
  needs_widow: false,
  needs_bank: false,
  documents: { en: [], hi: [], bn: [] },
  where_to_apply: [],
  steps: { en: [], hi: [], bn: [] },
  cost: "Free",
  official_url: "",
  last_verified: "2026-11-27",
  active: true,
  sort_order: 1,
  ...o,
});
const person: FinderAnswers = {
  age: 45,
  gender: "female",
  inWestBengal: true,
  student: false,
  widow: false,
  income: "under10k",
  bank: true,
};

describe("eligibility ranking", () => {
  test("excludes schemes outside the age range", () => {
    assert.equal(
      rankSchemes([base({ id: "kanyashree", age_min: 13, age_max: 19 })], person).length,
      0,
    );
  });
  test("excludes West Bengal schemes for people outside West Bengal", () => {
    assert.equal(
      rankSchemes([base({ id: "lb", residence: "wb" })], { ...person, inWestBengal: false }).length,
      0,
    );
  });
  test("widow pension only for widows", () => {
    const s = base({ id: "widow", needs_widow: true, gender: "female" });
    assert.equal(rankSchemes([s], person).length, 0);
    assert.equal(rankSchemes([s], { ...person, widow: true }).length, 1);
  });
  test("Jan Dhan ranks first for someone without a bank account", () => {
    const list = rankSchemes([base({ id: "other", sort_order: 0 }), base({ id: "jan-dhan" })], {
      ...person,
      bank: false,
    });
    assert.equal(list[0]?.scheme.id, "jan-dhan");
  });
  test("archived schemes are never shown", () => {
    assert.equal(rankSchemes([base({ active: false })], person).length, 0);
  });
});

describe("sensitive number detector", () => {
  test("flags an Aadhaar-like number", () =>
    assert.equal(detectSensitive("my number is 1234 5678 9012"), "aadhaar"));
  test("flags an OTP", () => assert.equal(detectSensitive("OTP is 482910"), "otp"));
  test("flags a card number", () => assert.equal(detectSensitive("4111 1111 1111 1111"), "card"));
  test("flags an account number", () =>
    assert.notEqual(detectSensitive("my account 001234567890123"), null));
  test("ignores ages and amounts", () =>
    assert.equal(detectSensitive("I am 52 and earn ₹8000"), null));
});

describe("rupees spoken as words", () => {
  test("English", () => assert.equal(rupeesToWords(500, "en"), "five hundred rupees"));
  test("Bengali", () => assert.equal(rupeesToWords(500, "bn"), "পাঁচশো টাকা"));
  test("Hindi", () => assert.equal(rupeesToWords(500, "hi"), "पाँच सौ रुपये"));
  test("lakh", () => assert.equal(rupeesToWords(500000, "en"), "five lakh rupees"));
  test("clean text removes links and markdown", () =>
    assert.equal(
      cleanForSpeech("**Get ₹1,000** at https://x.gov.in", "en"),
      "Get one thousand rupees at",
    ));
});
import { parseSpokenNumber, parseSpokenYesNo } from "./apply";
describe("voice answers", () => {
  test("English age", () => assert.equal(parseSpokenNumber("my age is 52"), 52));
  test("Bengali age", () => assert.equal(parseSpokenNumber("আমার বয়স ৫২"), 52));
  test("Bengali yes", () => assert.equal(parseSpokenYesNo("হ্যাঁ"), true));
  test("Hindi no", () => assert.equal(parseSpokenYesNo("नहीं"), false));
});
