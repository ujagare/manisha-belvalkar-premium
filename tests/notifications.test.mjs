import test from "node:test";
import assert from "node:assert/strict";

import { normalizeWhatsAppPhone } from "../src/lib/notifications/phone.ts";

test("WhatsApp numbers normalise to E.164", () => {
  assert.equal(normalizeWhatsAppPhone("9922246111"), "919922246111");
  assert.equal(normalizeWhatsAppPhone("+91 99222 46111"), "919922246111");
  assert.equal(normalizeWhatsAppPhone("91-99222-46111"), "919922246111");
  assert.equal(normalizeWhatsAppPhone("919922246111"), "919922246111");
});

test("invalid or missing WhatsApp numbers are skipped", () => {
  assert.equal(normalizeWhatsAppPhone(null), null);
  assert.equal(normalizeWhatsAppPhone(""), null);
  assert.equal(normalizeWhatsAppPhone("123"), null);
  assert.equal(normalizeWhatsAppPhone("1234567890"), null); // must start 6-9
});

test("international numbers pass through", () => {
  assert.equal(normalizeWhatsAppPhone("+1 202 555 0111"), "12025550111");
});
