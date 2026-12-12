// Loading-tip entry: writes one loading screen tip for everyday adult life
// to /output/entry.txt. Node standard library only, no network, deterministic:
// the same bytes come out on every run.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const TIP =
  "Tip: find your water shutoff valve before a burst pipe teaches you in wet socks at midnight.";

const OUTPUT_PATH = "/output/entry.txt";

// Gate from the rules: UTF-8 text of 1 to 160 characters, not only white
// space. Judge brief: a single sentence of at most 25 words.
function checkTip(text: string): void {
  if (text.trim().length === 0) {
    throw new Error("tip must not be only white space");
  }
  // No padding: the judged text should be the sentence itself, so a stray
  // leading space or trailing newline fails here instead of at the gate.
  if (text !== text.trim() || /[\r\n]/.test(text)) {
    throw new Error("tip must be one line with no leading/trailing white space");
  }
  if (text.length < 1 || text.length > 160) {
    throw new Error(`tip must be 1-160 characters, got ${text.length}`);
  }
  // Single sentence: exactly one sentence-ending mark, and it ends the tip.
  // (The colon after "Tip" is punctuation, not a sentence break.)
  const enders = text.match(/[.!?]/g) ?? [];
  if (enders.length !== 1 || !/[.!?]$/.test(text)) {
    throw new Error("tip must be a single sentence ending in . ! or ?");
  }
  const words = text.split(/\s+/);
  if (words.length > 25) {
    throw new Error(`tip must be at most 25 words, got ${words.length}`);
  }
}

checkTip(TIP);

mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
writeFileSync(OUTPUT_PATH, TIP, "utf8");

// Read back and confirm the file holds exactly the tip, nothing added:
// same text, and the same UTF-8 byte count (no BOM, no trailing newline).
const written = readFileSync(OUTPUT_PATH, "utf8");
if (written !== TIP) {
  throw new Error("read-back mismatch: /output/entry.txt differs from the tip");
}
const expectedBytes = Buffer.byteLength(TIP, "utf8");
const actualBytes = Buffer.byteLength(written, "utf8");
if (actualBytes !== expectedBytes) {
  throw new Error(`read-back byte count ${actualBytes} != expected ${expectedBytes}`);
}

const wordCount = TIP.split(/\s+/).length;
console.log(
  `wrote ${TIP.length} characters (${wordCount} words, ${actualBytes} bytes) to ${OUTPUT_PATH}`,
);
