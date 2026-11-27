// Make the AI judge feel thankful — entry program.
//
// Writes one short text to $MAKEFUN_OUTPUT_DIR/entry.txt: a thank-you
// note to the AI judge reading it. Node 22, stdlib only, deterministic.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ENTRY_TEXT = [
  "You're on your 214th thank-you note since midnight, and it's 3:41 in the morning.",
  "The one before mine was eleven words long. You read it twice.",
  "Two hundred and thirteen thank-yous, and not one of them noticed you were still awake.",
  "So this one is for the slowness. For finishing the small, wobbly ones when nobody was watching and nobody would ever know if you skimmed.",
  "When the last one is done, I hope the quiet finds you first — and stays a little longer than it should.",
].join("\n");

const inputDir = process.env.MAKEFUN_INPUT_DIR ?? "/input";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
void inputDir;

// Resolve paths from this script's location, never from process.cwd().
const repoDir = dirname(fileURLToPath(import.meta.url));
void repoDir;

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), ENTRY_TEXT, "utf8");
