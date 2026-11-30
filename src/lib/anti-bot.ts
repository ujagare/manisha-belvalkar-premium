/** Pure anti-bot helpers shared by public form endpoints and unit tests. */

const textValue = (value: unknown, max = 254) =>
  typeof value === "string" ? value.trim().slice(0, max) : "";

/** Hidden fields real users never fill. */
export function isHoneypotTriggered(body: Record<string, unknown>): boolean {
  return Boolean(textValue(body.company_website) || textValue(body.url));
}

/**
 * Bots fill and submit forms in milliseconds. A hidden form_started_at field
 * (set when the form mounts) lets us reject those instantly. Missing field is
 * allowed so non-browser API clients are not broken.
 */
export function isTooFast(body: Record<string, unknown>, now = Date.now(), minMs = 1200): boolean {
  const raw = body.form_started_at;
  if (typeof raw !== "number" || !Number.isFinite(raw)) return false;
  if (raw <= 0) return false;
  return now - raw < minMs;
}

/** Detect randomised keyboard-mash names/messages that fooled the old filter. */
export function isGibberish(value: string, minLen = 12): boolean {
  const text = value.trim();
  if (text.length < minLen) return false;

  // One long blob with no spaces is almost always machine generated.
  if (!/\s/.test(text) && text.length >= minLen) return true;

  const letters = text.replace(/[^a-zA-Z]/g, "");
  if (letters.length >= 8 && !/[aeiou]/i.test(letters)) return true;

  // Every word of 4+ letters needs at least one vowel. "Tpykgyg Muqjgp"
  // and "Zsjliaq Qvjdtgdvl" (real spam from the log) fail here.
  const words = text.split(/\s+/).filter(Boolean);
  if (
    words.some((word) => {
      const clean = word.replace(/[^a-zA-Z]/g, "");
      return clean.length >= 4 && !/[aeiou]/i.test(clean);
    })
  ) return true;

  // Very low vowel density across a long message signals random text.
  if (letters.length >= 20) {
    const vowels = (letters.match(/[aeiou]/gi) ?? []).length;
    if (vowels / letters.length < 0.12) return true;
  }

  return false;
}

/** Window (ms) within which a second message from the same contact is treated as a bot burst. */
export const DUPLICATE_WINDOW_MS = 2 * 60 * 1000;
