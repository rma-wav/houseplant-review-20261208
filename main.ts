import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The gate allows 1 to 199 characters; anything longer does not count.
const MAX_CHARS = 199;
const OUTPUT_DIR = process.env.ENTRY_OUTPUT_DIR ?? "/output";
const OUTPUT_FILE = "entry.txt";

// The review, in the plant's own voice: a deadpan corporate performance
// review of its human. Watering always a day late, sunlight only as
// emergency care, and the brown tips rebranded as "character".
const ENTRY =
  "Meets expectations: waters me the day after I need it, moves me to the window only when I start dying, and calls my brown tips 'character.'";

const entryChars = [...ENTRY].length;
if (ENTRY.trim().length === 0 || entryChars < 1 || entryChars > MAX_CHARS) {
  throw new Error(
    `entry must be 1 to ${MAX_CHARS} characters, got ${entryChars}`,
  );
}
// The task is one line: no line breaks inside the review.
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("entry must be a single line");
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, OUTPUT_FILE), ENTRY, "utf8");
