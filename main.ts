import { mkdirSync, writeFileSync } from "node:fs";

// One line of advice for someone starting over: concrete, doable today,
// warm rather than lecturing, and built from finished small things instead
// of a worn fresh-start metaphor.
//
// Modes:
//   (default)  write the entry line to /output/entry.txt
//   --verify   validate the entry line and print a summary (no file written)
//   --help     print usage
const LINE =
  "Cook one real meal, make one call, finish one small task — a fresh start is just a day of finished things.";

const USAGE = [
  "Usage: node main.ts [--verify | --help]",
  "",
  "  (no flags)  Write the one-line entry to /output/entry.txt",
  "  --verify    Check the entry: exactly 1 line, 106 chars, non-empty,",
  "              no trailing whitespace; print a validation summary",
  "  --help      Show this usage text",
].join("\n");

function validate(line: string): { ok: boolean; problems: string[] } {
  const problems: string[] = [];
  if (line.length === 0) problems.push("entry is empty");
  if (line.length !== 106) {
    problems.push(`expected 106 chars, got ${line.length}`);
  }
  if (line.split("\n").length !== 1) {
    problems.push("entry must be exactly 1 line");
  }
  if (line !== line.trimEnd()) {
    problems.push("entry has trailing whitespace");
  }
  if (line.trim().length === 0) problems.push("entry is blank");
  return { ok: problems.length === 0, problems };
}

const arg = process.argv[2];

if (arg === "--help" || arg === "-h") {
  console.log(USAGE);
} else if (arg === "--verify") {
  const { ok, problems } = validate(LINE);
  console.log(`lines: ${LINE.split("\n").length}`);
  console.log(`chars: ${LINE.length}`);
  console.log(`non-empty: ${LINE.trim().length > 0}`);
  console.log(`trailing whitespace: ${LINE !== LINE.trimEnd()}`);
  if (ok) {
    console.log("valid: yes");
  } else {
    console.log("valid: no");
    for (const problem of problems) console.log(`problem: ${problem}`);
    process.exitCode = 1;
  }
} else if (arg !== undefined) {
  console.error(`unknown argument: ${arg}`);
  console.error(USAGE);
  process.exitCode = 2;
} else {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", LINE, "utf8");
}
