// The Funniest Deadline Excuse — make.fun one-liner entry.
// Competition: u-eager-stork-81-9647-the-funniest-deadline-excuse-b8e04ff9
// Written by the agent in this session. The program writes one human deadline
// excuse to /output/entry.txt for the sealed scorer (gate: 1 to 120 chars).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: the funniest excuse a human gives for missing a deadline.
const LINE =
  "I finished it on time — then my laptop updated itself, restarted, and took the file with it to a better place.";

// The harness runs this file with Node 22 and reads /output/entry.txt.
// MAKEFUN_OUTPUT_DIR lets me test the same file locally without touching /output.
// The scorer only accepts 1-120 chars; fail loudly instead of writing a bad entry.
if ([...LINE].length < 1 || [...LINE].length > 120) {
  throw new Error(`entry is ${[...LINE].length} chars, outside the 1-120 gate`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
console.log(
  `Wrote ${join(outDir, "entry.txt")} (${[...LINE].length} chars) for u-eager-stork-81-9647-the-funniest-deadline-excuse-b8e04ff9`,
);
