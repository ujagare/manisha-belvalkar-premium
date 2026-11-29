/** Pure helpers for notification routing and retry policy (unit-testable). */

/** Split a comma/newline separated env list into unique, trimmed values. */
export function parseListEnv(
  value: string | null | undefined,
  fallback: string[] = [],
): string[] {
  const parts = (value ?? "")
    .split(/[,\n]/)
    .map((item) => item.trim())
    .filter(Boolean);
  return Array.from(new Set(parts.length ? parts : fallback));
}

/** Stable idempotency key so webhook retries cannot enqueue duplicates. */
export function dedupeKey(input: {
  event: string;
  reference: string;
  channel: "email" | "whatsapp";
  recipientType: "customer" | "admin";
  recipient: string;
}) {
  return [input.event, input.reference, input.channel, input.recipientType, input.recipient]
    .map((part) => part.toLowerCase().trim())
    .join("|");
}

/** Exponential backoff: 5m, 10m, 20m, 40m, then capped at 1 hour. */
export function backoffDelayMs(attempt: number): number {
  const safe = Math.max(1, Math.floor(attempt));
  return Math.min(5 * 60 * 1000 * 2 ** (safe - 1), 60 * 60 * 1000);
}

/** A row is dead after maxAttempts failed attempts. */
export function isExhausted(attempts: number, maxAttempts: number): boolean {
  return attempts >= maxAttempts;
}
