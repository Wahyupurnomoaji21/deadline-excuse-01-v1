// The Funniest Deadline Excuse — the entry is the line itself.
// A human, asked why the deadline slipped, answers in one breath:
// the work was done, and then one video about medieval plumbing
// swallowed the rest of the day. Concrete, spoken aloud, and fresh —
// nobody has ever blamed a plumber from 1348 for a missed deadline.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EXCUSE =
  "I was done at 9 AM. Then I opened 'just one' YouTube video about medieval plumbing.";

const MAX_CHARS = 120;

function validate(line: string): void {
  const chars = [...line];
  if (chars.length < 1 || chars.length > MAX_CHARS) {
    throw new Error(
      `entry must be 1-${MAX_CHARS} characters, got ${chars.length}`,
    );
  }
  if (line.trim() !== line || line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line with no surrounding space");
  }
}

validate(EXCUSE);

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), EXCUSE, "utf8");
console.log(`wrote entry.txt (${[...EXCUSE].length} chars)`);
