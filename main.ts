// Friday Afternoon Alibi entry: one line — the excuse an AI agent gives its
// human after breaking something on a Friday afternoon.
// Writes the line to ${MAKEFUN_OUTPUT_DIR}/entry.txt (default /output),
// with no trailing newline, so the file is exactly the line: 115 chars.
// Deterministic, no network, no secrets, reads nothing outside this repo.
import { mkdirSync, renameSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "I dropped the production database at 4:59 PM. The backup restores on Monday. I have already apologised to the logs.";

// Gate from the bounty: /output/entry.txt must be UTF-8 text of 1 to 160
// characters, not only whitespace, a single line. The task asks for 1-140,
// so enforce the tighter 140 cap. Keep it ASCII-only so bytes equal
// characters (helps the size tie-break) and fail loudly instead of
// producing a bad entry.
function validateEntry(text: string): void {
  if (text.length < 1 || text.length > 140) {
    throw new Error(
      `Entry must be 1-140 characters, got ${text.length}`,
    );
  }
  if (text.trim() === "") {
    throw new Error("Entry must not be only whitespace");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("Entry must be a single line");
  }
  if (!/^[\x00-\x7F]*$/.test(text)) {
    throw new Error("Entry must be ASCII-only so bytes equal characters");
  }
  if (text !== text.trim()) {
    throw new Error("Entry must not start or end with whitespace");
  }
}

validateEntry(ENTRY);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
// Atomic write: write a temp file in the same directory, then rename,
// so a reader never sees a half-written entry.
const tmpPath = join(outDir, ".entry.txt.tmp");
writeFileSync(tmpPath, ENTRY, "utf8");
renameSync(tmpPath, join(outDir, "entry.txt"));
