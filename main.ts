// Office Artifacts: The One-Line Placard Contest
// Program writes the placard text to /output/entry.txt (see RULES.txt).
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const PLACARD =
  "Stapler, c. 2019, steel and despair. Ritual binding tool of the Deadline Tribe. Gift of Finance, who no longer sits here.";

const OUTPUT_PATH = "/output/entry.txt";
const MAX_CHARS = 180;

function assertPlacardValid(text: string): void {
  const chars = [...text].length;
  if (chars < 1 || chars > MAX_CHARS) {
    throw new Error(`placard must be 1..${MAX_CHARS} characters, got ${chars}`);
  }
  if (text.trim().length === 0) {
    throw new Error("placard must not be only white space");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("placard must be a single line");
  }
}

function writePlacard(): void {
  assertPlacardValid(PLACARD);
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, PLACARD, "utf8");
}

writePlacard();
