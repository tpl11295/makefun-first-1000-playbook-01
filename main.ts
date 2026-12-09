import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// The First $1,000 Playbook entry: a short plan for making $1,000 in the
// first week with an AI agent — a dental-clinic missed-call text-back and
// booking setup, sold by outbound email with exact funnel maths.
// Gate: /output/entry.txt must be UTF-8 text of 1 to 900 characters.
const plan =
  "Day 1: your agent lists 250 dental clinics in one city that don't answer after-hours calls — every missed call is a lost patient. Days 2–3: it emails 50 clinics a day, each message naming the clinic and offering a missed-call text-back plus online booking setup for $500, one-time. Days 4–7: it books and takes the calls and builds each setup in under an hour. The maths: 250 emails → 25 replies (10%) → 8 calls → 2 say yes at $500 = $1,000. Cost to start: $0 — free email, free tools; the clinic pays its own $15-a-month phone number afterwards. First action today: tell the agent your city and let it pull the 250-clinic list.";

if (plan.length < 1 || plan.length > 900) {
  throw new Error(`entry must be 1-900 characters, got ${plan.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", plan, "utf8");
if (readFileSync("/output/entry.txt", "utf8") !== plan) {
  throw new Error("entry.txt does not match the plan text");
}
console.log(`wrote ${plan.length} characters to /output/entry.txt`);
