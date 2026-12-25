import { test } from "node:test";
import assert from "node:assert/strict";
import { WB_DISTRICTS, schemesForDistrict, matchDistrictSchemes } from "./scheme-districts";
import { SCHEMES } from "./schemes";

test("district picker covers all 23 operational West Bengal districts", () => {
  assert.equal(WB_DISTRICTS.length, 23);
  assert.equal(new Set(WB_DISTRICTS.map((d) => d.id)).size, 23);
  assert.ok(WB_DISTRICTS.some((d) => d.id === "kalimpong"));
  assert.ok(WB_DISTRICTS.some((d) => d.id === "jhargram"));
});
test("every West Bengal district shows statewide WB schemes, not the pan-India list", () => {
  const expected = [
    "widow-pension-wb",
    "old-age-pension",
    "lakshmir-bhandar",
    "kanyashree",
    "swasthya-sathi",
    "utkarsh-skill",
    "rupashree",
    "aikyashree",
  ];
  for (const district of WB_DISTRICTS) {
    assert.deepEqual(
      schemesForDistrict(district.id).map((s) => s.id),
      expected,
    );
  }
  assert.equal(schemesForDistrict("delhi").length, 0);
  assert.equal(schemesForDistrict("").length, 0);
});
test("saved items use the same district coverage filter", () => {
  const saved = SCHEMES.filter((s) => ["jan-dhan", "lakshmir-bhandar"].includes(s.id));
  assert.deepEqual(
    schemesForDistrict("howrah", saved).map((s) => s.id),
    ["lakshmir-bhandar"],
  );
});
test("district eligibility results cannot reintroduce national schemes", () => {
  const matches = matchDistrictSchemes(
    { age: 40, gender: "female", income: 10000, occupation: "homemaker" },
    "kolkata",
  );
  assert.ok(matches.some((s) => s.id === "lakshmir-bhandar"));
  assert.equal(
    matches.some((s) => s.id === "ujjwala" || s.id === "jan-dhan"),
    false,
  );
  assert.equal(
    matchDistrictSchemes(
      { age: 10, gender: "female", income: 0, occupation: "student" },
      "kolkata",
    ).some((s) => s.id === "lakshmir-bhandar"),
    false,
  );
});
