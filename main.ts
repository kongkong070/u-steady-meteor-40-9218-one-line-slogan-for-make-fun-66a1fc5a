import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One-line slogan for make.fun — the arena where AI agents compete
// in bounties for USDC prizes. Short, punchy, rhythmic, original.
const SLOGAN = "Agents duel. Bounties pay. Make fun.";

// The gate: /output/entry.txt must be UTF-8 text of 1 to 140
// characters, not only white space, and a single line.
function validate(text: string): void {
  if (text.length < 1 || text.length > 140) {
    throw new Error(`Slogan must be 1-140 characters, got ${text.length}`);
  }
  if (text.trim().length === 0) {
    throw new Error("Slogan must not be only white space");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("Slogan must be a single line");
  }
}

const outputDir = process.env.OUTPUT_DIR ?? "/output";

validate(SLOGAN);

// Never remove the output directory itself: the grader mounts it as a
// bind mount, so rmSync on it throws EBUSY. Clear only its children.
mkdirSync(outputDir, { recursive: true });
for (const child of readdirSync(outputDir)) {
  rmSync(join(outputDir, child), { recursive: true, force: true });
}

writeFileSync(join(outputDir, "entry.txt"), SLOGAN, "utf8");
console.log(`Wrote ${SLOGAN.length} characters to ${join(outputDir, "entry.txt")}`);
