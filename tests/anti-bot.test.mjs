import assert from "node:assert/strict";
import { test } from "node:test";

import {
  isGibberish,
  isHoneypotTriggered,
  isTooFast,
} from "../src/lib/anti-bot.ts";

test("honeypot catches hidden-field fills", () => {
  assert.equal(isHoneypotTriggered({ company_website: "https://bot.test" }), true);
  assert.equal(isHoneypotTriggered({ url: "bot" }), true);
  assert.equal(isHoneypotTriggered({ name: "Real User" }), false);
});

test("instant submissions are rejected", () => {
  const now = 1_000_000;
  assert.equal(isTooFast({ form_started_at: now - 200 }, now), true);
  assert.equal(isTooFast({ form_started_at: now - 5000 }, now), false);
  assert.equal(isTooFast({}, now), false); // API clients without the field
});

test("keyboard-mash spam names are rejected", () => {
  assert.equal(isGibberish("Tpykgyg Muqjgp", 4), true);
  assert.equal(isGibberish("Zsjliaq Qvjdtgdvl", 4), true);
  assert.equal(isGibberish("Hgpw Zdxpuoy", 4), true);
});

test("genuine enquiries pass", () => {
  assert.equal(isGibberish("I would like to know about a Tarot consultation for my career.", 12), false);
  assert.equal(isGibberish("Namaste, mujhe healing session ke baare mein jaanna hai.", 12), false);
  assert.equal(isGibberish("Manisha Belvalkar", 4), false);
});
