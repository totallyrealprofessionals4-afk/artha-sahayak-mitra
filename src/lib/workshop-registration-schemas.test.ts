import { test } from "node:test";
import assert from "node:assert/strict";
import { registrationSchema } from "./workshop-registration-schemas";
const registration = {
  id: "b3b939ea-b251-423e-8b19-1645eb821f51",
  sessionId: "c933146b-5d9e-4242-8107-ff85f4adf12d",
  name: "Participant",
  email: "participant@example.org",
  phone: "",
  consent: true,
  website: "",
};
test("workshop registration requires name and email but accepts no phone", () => {
  assert.equal(registrationSchema.safeParse(registration).success, true);
  assert.equal(registrationSchema.safeParse({ ...registration, name: "" }).success, false);
  assert.equal(registrationSchema.safeParse({ ...registration, email: "" }).success, false);
});
test("registration requires explicit consent to save privately", () => {
  assert.equal(registrationSchema.safeParse({ ...registration, consent: false }).success, false);
});
test("optional phone accepts a phone number, not arbitrary text", () => {
  assert.equal(
    registrationSchema.safeParse({ ...registration, phone: "+91 90000 00000" }).success,
    true,
  );
  assert.equal(registrationSchema.safeParse({ ...registration, phone: "hello" }).success, false);
});
