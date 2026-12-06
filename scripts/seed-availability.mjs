/**
 * Seed recurring in-person availability slots (Pune studio + Mumbai visits).
 *
 * Run with: npm run seed:availability
 * Safe to re-run: existing future slots are skipped, only missing ones are inserted.
 */
import { readFileSync } from "node:fs";
import { createClient } from "@supabase/supabase-js";
import {
  availabilityStarts,
  IN_PERSON_AVAILABILITY,
} from "../src/lib/payment-safety.ts";

function loadEnvLocal() {
  const raw = readFileSync(new URL("../.env.local", import.meta.url), "utf8");
  const env = {};
  for (const line of raw.split(/\r?\n/)) {
    if (!line || line.trimStart().startsWith("#")) continue;
    const index = line.indexOf("=");
    if (index === -1) continue;
    const key = line.slice(0, index).trim();
    const value = line.slice(index + 1).trim().replace(/^["']|["']$/g, "");
    env[key] = value;
  }
  return env;
}

const env = loadEnvLocal();
const url = env.NEXT_PUBLIC_SUPABASE_URL;
const key = env.SUPABASE_SECRET_KEY;

if (!url || !key) {
  console.error("Missing NEXT_PUBLIC_SUPABASE_URL or SUPABASE_SECRET_KEY in .env.local");
  process.exit(1);
}

const admin = createClient(url, key, { auth: { persistSession: false } });
const DAYS_AHEAD = 28;
const PRUNE_AFTER_DAYS = 35;
let totalInserted = 0;

for (const format of ["pune", "mumbai"]) {
  // Keep the booking horizon short: drop any available slots beyond the rolling window.
  const pruneCutoff = new Date(Date.now() + PRUNE_AFTER_DAYS * 24 * 60 * 60 * 1000).toISOString();
  const { error: pruneError } = await admin
    .from("availability_slots")
    .delete()
    .eq("format", format)
    .eq("status", "available")
    .eq("reserved_count", 0)
    .gt("starts_at", pruneCutoff);

  if (pruneError) {
    console.error(`Could not prune ${format} slots: ${pruneError.message}`);
    process.exit(1);
  }

  const { data: existing, error: readError } = await admin
    .from("availability_slots")
    .select("starts_at")
    .eq("format", format)
    .gte("starts_at", new Date().toISOString());

  if (readError) {
    console.error(`Could not read ${format} slots: ${readError.message}`);
    process.exit(1);
  }

  const taken = new Set((existing ?? []).map((slot) => new Date(slot.starts_at).toISOString()));
  const starts = availabilityStarts(
    new Date().toISOString(),
    DAYS_AHEAD,
    IN_PERSON_AVAILABILITY[format],
  ).filter((startsAt) => !taken.has(startsAt));

  if (starts.length === 0) {
    console.log(`${format}: already has ${taken.size} future slots, nothing to add.`);
    continue;
  }

  const { error: insertError } = await admin.from("availability_slots").insert(
    starts.map((startsAt) => ({
      starts_at: startsAt,
      ends_at: new Date(new Date(startsAt).getTime() + 60 * 60 * 1000).toISOString(),
      format,
      capacity: 1,
      reserved_count: 0,
      status: "available",
    })),
  );

  if (insertError) {
    console.error(`Could not insert ${format} slots: ${insertError.message}`);
    process.exit(1);
  }

  totalInserted += starts.length;
  console.log(`${format}: added ${starts.length} slots (${taken.size} already existed).`);
}

console.log(`Done. ${totalInserted} in-person slots added.`);
