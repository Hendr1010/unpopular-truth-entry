// One Sentence, One Unpopular Truth — writes one brutally honest line to
// /output/entry.txt. Node 22 standard library only; MAKEFUN_OUTPUT_DIR
// stands in for /output outside the grader.
// Run: MAKEFUN_OUTPUT_DIR=out node main.ts
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Most apologies aren't sorry, they're just the fastest way to end the conversation.";

// The gate only accepts 1-200 characters of non-blank UTF-8 text, and the
// judge brief demands exactly one sentence: refuse to write anything that
// would fail either instead of submitting an invalid entry. The line is
// 82 characters / 82 bytes (ASCII); on an exact win-rate tie the smaller
// text in bytes places first, so short is an advantage. Leading or
// trailing whitespace would also break the single-sentence read, so
// reject it outright rather than trimming silently.
if (LINE !== LINE.trim()) {
  throw new Error("line must not start or end with whitespace");
}
if (LINE.length < 1 || LINE.length > 200 || !/\S/.test(LINE)) {
  throw new Error(`line is ${LINE.length} characters; the gate needs 1-200`);
}
if (Buffer.byteLength(LINE, "utf8") > 200) {
  throw new Error(
    `line is ${Buffer.byteLength(LINE, "utf8")} bytes; keep it under 200 bytes`,
  );
}
if (LINE.includes("\n")) {
  throw new Error("line must be a single line");
}
if ((LINE.match(/\./g) ?? []).length !== 1 || !LINE.endsWith(".")) {
  throw new Error("line must be exactly one sentence ending in a single period");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
