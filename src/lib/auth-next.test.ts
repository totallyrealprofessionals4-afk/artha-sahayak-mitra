import { describe, test } from "node:test";
import assert from "node:assert/strict";
import { safeNext } from "./auth-next";

describe("safeNext", () => {
  test("keeps an in-app path", () => {
    assert.equal(safeNext("/my-applications"), "/my-applications");
  });

  test("drops another site", () => {
    assert.equal(safeNext("https://example.com/steal"), undefined);
  });

  test("drops a protocol address", () => {
    assert.equal(safeNext("javascript:alert(1)"), undefined);
  });

  test("drops a protocol-relative address", () => {
    assert.equal(safeNext("//example.com"), undefined);
  });

  test("drops a backslash address", () => {
    assert.equal(safeNext("/\\example.com"), undefined);
  });

  test("drops anything that is not a path", () => {
    assert.equal(safeNext(undefined), undefined);
    assert.equal(safeNext(""), undefined);
    assert.equal(safeNext(42), undefined);
  });
});
