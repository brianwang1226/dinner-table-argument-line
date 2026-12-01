import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = "Fries first is triage, not rudeness: the burger can wait, but the fries have a 4-minute life and no will to live."; // eating the fries first is defended as triage, not bad manners — the burger can wait, the fries are on a four-minute clock

const length = [...ENTRY].length;
if (length < 1 || length > 180 || ENTRY.trim().length === 0 || ENTRY.includes("\n")) {
  console.error(`Entry must be a single line of 1-180 characters, got ${length}.`);
  process.exit(1);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });

const entryPath = join(outputDir, "entry.txt");
writeFileSync(entryPath, ENTRY, "utf8");

console.log(`Wrote ${[...ENTRY].length} characters to ${entryPath}.`);
