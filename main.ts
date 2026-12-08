// Best AI Shorts Formula — Lock Hook, Caption & Retention
//
// A compact, repeatable formula for AI Shorts, applied beat by beat to the
// example Short "I Let My AI Farm a Testnet While I Slept" (30 s, faceless).
// The program writes the formula as one text to /output/entry.txt.
//
// The formula packs six locks into <=280 characters:
//   1. Hook (first 2 s): opening frame, first spoken/on-screen line, open loop.
//   2. Caption system: word-by-word, font, placement, what is highlighted.
//   3. Retention: second-by-second beat map with re-hooks and a payoff ending.
//   4. Tool chain + exact settings.
//   5. Beat-by-beat application to the example Short.
//   6. How the three locks carry across a series.
//
// No dependencies, no network, no credentials. Node type-stripping only.
import { mkdirSync, writeFileSync } from "node:fs";

// 279 characters (ASCII), verified by test.sh. No trailing newline: the
// sealed scorer counts 1-280 characters, so the file holds exactly this.
// Round 2 revision: the hook now carries a concrete stake (-$412?) as its
// open loop, the caption rule adds one-line layout, the "one thing that went
// wrong" is a timestamped loss (05:40) instead of a vague failure, and the
// series line names what actually carries over (same locks, new trade/day).
const ENTRY =
  "0-2s: alarm VO+txt 'My AI traded all night--then broke-$412?' " +
  "CAPS: word-by-word 1-line, yellow $/nums low. " +
  "2-8 02:00 buy, 8-14 03:30 sell, 14-20 05:00 glitch, 20-26 05:40 loss, " +
  "26-30 balance+'Tomorrow: fixed?' " +
  "TOOLS: CapCut auto-cap, 1.5s cuts. " +
  "SERIES: same locks, new trade/day";

// Guard the sealed scorer's gate at build time: 1-280 characters, not
// whitespace-only, and no accidental leading/trailing whitespace or newline
// sneaking in through a future edit of the string above.
if (ENTRY.length < 1 || ENTRY.length > 280 || !/\S/.test(ENTRY) || ENTRY !== ENTRY.trim()) {
  throw new Error(`entry is ${ENTRY.length} chars (need 1-280, non-blank, trimmed)`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`Wrote /output/entry.txt (${ENTRY.length} chars)`);
