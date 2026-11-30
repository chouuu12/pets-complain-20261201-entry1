// Pets Complain: One Line, One Laugh — entry 1
// Writes a single complaint, in a dog's voice, to /output/entry.txt.
// The line must be 1-140 UTF-8 characters, one tight line, no setup.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LINE =
  "She put a cone on my head and called it fashion. I have never been so humiliated, and I once ate my own sick.";

const outPath = process.env.MAKEFUN_OUTPUT_DIR
  ? `${process.env.MAKEFUN_OUTPUT_DIR}/entry.txt`
  : "/output/entry.txt";

mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, LINE + "\n", "utf8");
console.log(`Wrote ${LINE.length} chars to ${outPath}`);
console.log(LINE);
