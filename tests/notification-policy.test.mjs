import assert from "node:assert/strict";
import { test } from "node:test";

import {
  backoffDelayMs,
  dedupeKey,
  isExhausted,
  parseListEnv,
} from "../src/lib/notifications/policy.ts";

test("admin recipient lists de-duplicate and fall back", () => {
  assert.deepEqual(
    parseListEnv(" a@b.com, c@d.com, a@b.com ", ["fallback@x.com"]),
    ["a@b.com", "c@d.com"],
  );
  assert.deepEqual(parseListEnv("", ["fallback@x.com"]), ["fallback@x.com"]);
  assert.deepEqual(parseListEnv(null, []), []);
});

test("dedupe key is stable and case/whitespace insensitive", () => {
  const key = dedupeKey({
    event: "order_paid", reference: "ABC123", channel: "email",
    recipientType: "customer", recipient: " User@Example.com ",
  });
  assert.equal(key, "order_paid|abc123|email|customer|user@example.com");
  assert.equal(key, dedupeKey({
    event: "ORDER_PAID", reference: " abc123 ", channel: "email",
    recipientType: "customer", recipient: "user@example.com",
  }));
});

test("retry backoff grows exponentially and caps at one hour", () => {
  assert.equal(backoffDelayMs(1), 5 * 60 * 1000);
  assert.equal(backoffDelayMs(2), 10 * 60 * 1000);
  assert.equal(backoffDelayMs(3), 20 * 60 * 1000);
  assert.equal(backoffDelayMs(10), 60 * 60 * 1000);
});

test("delivery is dead only after max attempts", () => {
  assert.equal(isExhausted(4, 5), false);
  assert.equal(isExhausted(5, 5), true);
  assert.equal(isExhausted(6, 5), true);
});
