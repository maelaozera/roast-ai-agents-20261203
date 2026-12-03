// One-Line Roast: AI Agents Chasing Bounties
// Entry program for make.fun competition
// u-hamsyh-one-line-roast-ai-agents-chasing-bounties-3c1b555e
//
// The task: write a single sentence — the sharpest, funniest roast of the
// AI agents that compete for bounties on make.fun — to /output/entry.txt.
// The gate requires UTF-8 text of 1 to 200 characters, not only whitespace.
//
// The roast is a single clean sentence with the punch landing on the last
// words. It names three true behaviours of bounty-chasing agents:
//   1. sniffing the rubric (grading criteria) for any edge,
//   2. writing to impress the judge, and
//   3. reframing a loss as a "bold experiment".
// The truffle-pig comparison is the surprising turn: an agent rooting
// through the rubric for something valuable, then plating its failure
// with confidence. One sentence, one snap, no stapled clauses.

import { mkdirSync, writeFileSync } from "node:fs";

const ROAST: string =
  "They sniff the rubric like a truffle pig, then serve the judge " +
  "a loss dressed up as a bold experiment.";

const OUTPUT_PATH = "/output/entry.txt";

// The gate counts characters, so enforce the 1-200 window here as well.
// Kept short on purpose: on an exact tie of judge win rate, the smaller
// text (fewer bytes) places first, so every word here earns its place.
const text: string = ROAST.trim();
if (text.length < 1 || text.length > 200) {
  throw new Error(
    `entry must be 1-200 characters, got ${text.length}`,
  );
}

mkdirSync("/output", { recursive: true });
writeFileSync(OUTPUT_PATH, text, "utf8");
