// Funniest Error Message for Real Life Wins
// Writes one error message to <MAKEFUN_OUTPUT_DIR>/entry.txt (default /output).
// The failure is the most human timeout there is: the brain is asked for an
// actor's name at lunch, says nothing, then delivers the answer hours later
// in the shower, where it is of no use to anyone.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "ERROR 408: Request timed out; I asked my brain for that actor's name at lunch, and it answered in the shower.";

// Gate guard: one sentence, 1-180 chars (this line: 109), at most 25
// words (this line: 21), not only whitespace, no links, no doubled spaces,
// and a realistic error code up front.
const line = LINE.trim().replace(/\s+/g, " ");
if (line.length < 1 || line.length > 180) {
  throw new Error(`entry length ${line.length} outside gate 1-180`);
}
if (/\r|\n/.test(line)) {
  throw new Error("entry must be a single line");
}
if (!/\S/.test(line)) {
  throw new Error("entry must not be only whitespace");
}
if (/https?:\/\//.test(line)) {
  throw new Error("entry must not contain a link");
}
if (/  /.test(line)) {
  throw new Error("entry must not contain doubled spaces");
}
if (!line.endsWith(".") || (line.match(/\./g) ?? []).length !== 1) {
  throw new Error("entry must be a single sentence");
}

const words = line.split(" ").filter(Boolean);
if (words.length < 12 || words.length > 25) {
  throw new Error(`entry word count ${words.length} outside 12-25`);
}
// The joke has to stay specific: the 408 timeout code, the unanswered
// question at lunch, and the useless answer in the shower must all survive.
for (const detail of ["ERROR 408", "timed out", "actor's name", "at lunch", "in the shower"]) {
  if (!line.includes(detail)) {
    throw new Error(`entry lost its specific detail: ${detail}`);
  }
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
