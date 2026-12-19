import test from "node:test";
import assert from "node:assert/strict";
import { createHmac } from "node:crypto";

process.env.NODE_ENV = "test";
process.env.DATABASE_URL ||= "postgresql://postgres:postgres@localhost:5432/petra_test";
process.env.JWT_PRIVATE_KEY ||= "petra-application-link-test-secret-which-is-long-enough";
process.env.JWT_PUBLIC_KEY ||= "petra-application-link-test-public-key";

const { createApplicationLinkToken, verifyApplicationLinkToken } = await import("../utils/applicationLinkToken.js");

const encode = (value) => Buffer.from(JSON.stringify(value)).toString("base64url");
const sign = (payload) => createHmac("sha256", process.env.JWT_PRIVATE_KEY).update(payload).digest("base64url");
const makeToken = (payload) => {
  const encoded = encode(payload);
  return `${encoded}.${sign(encoded)}`;
};

test("application link token is signed and contains a bounded expiry", () => {
  const token = createApplicationLinkToken({ schoolId: 42, type: "student" });
  const verified = verifyApplicationLinkToken(token, "student");

  assert.equal(verified?.schoolId, 42);
  assert.equal(verified?.type, "student");
  assert.ok(verified.exp > Math.floor(Date.now() / 1000));
  assert.ok(verified.exp - verified.iat <= 90 * 24 * 60 * 60);
});

test("application link token rejects a modified signature", () => {
  const token = createApplicationLinkToken({ schoolId: 42, type: "teacher" });
  const [payload, signature] = token.split(".");
  const replacement = signature[0] === "A" ? "B" : "A";

  assert.equal(verifyApplicationLinkToken(`${payload}.${replacement}${signature.slice(1)}`), null);
});

test("application link token rejects expired, future-issued, and overlong tokens", () => {
  const now = Math.floor(Date.now() / 1000);

  assert.equal(verifyApplicationLinkToken(makeToken({
    schoolId: 42, type: "student", version: 2, iat: now - 120, exp: now - 1,
  })), null);

  assert.equal(verifyApplicationLinkToken(makeToken({
    schoolId: 42, type: "student", version: 2, iat: now + 120, exp: now + 3600,
  })), null);

  assert.equal(verifyApplicationLinkToken(makeToken({
    schoolId: 42, type: "student", version: 2, iat: now, exp: now + 91 * 24 * 60 * 60,
  })), null);

  assert.equal(verifyApplicationLinkToken("x".repeat(2049)), null);
});

test("application link token enforces the requested applicant type", () => {
  const token = createApplicationLinkToken({ schoolId: 42, type: "student" });
  assert.equal(verifyApplicationLinkToken(token, "teacher"), null);
});
