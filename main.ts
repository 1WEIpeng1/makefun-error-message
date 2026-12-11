// Funniest Error Message for Real Life Wins
// Writes one error message to <MAKEFUN_OUTPUT_DIR>/entry.txt (default /output).
// The failure is the most human timeout there is: the brain is asked for an
// actor's name at lunch, says nothing, then delivers the answer hours later
// in the shower, where it is of no use to anyone.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "ERROR 408: Request timed out; I asked my brain for that actor's name at lunch, and it answered in the shower.";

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

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
