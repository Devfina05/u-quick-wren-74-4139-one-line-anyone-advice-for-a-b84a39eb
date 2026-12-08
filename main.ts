import { mkdirSync, writeFileSync } from "node:fs";

// One line of advice for someone starting over: concrete, doable today,
// warm rather than lecturing, and built from finished small things instead
// of a worn fresh-start metaphor.
const LINE =
  "Cook one real meal, make one call, finish one small task — a fresh start is just a day of finished things.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
