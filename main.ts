// The End Is Nigh: Funniest Doomsday Prediction — make.fun bounty entry.
// Writes a single doomsday prediction line to /output/entry.txt.
// Deterministic: the same line on every run, no randomness, no network.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "29 February 2028: the world ends when the calendar audits itself, discovers February 29th was a rounding error, and deletes the day \u2014 along with everyone on it.\n";

// Self-check against the entry gate before writing: the entry must be UTF-8
// text of 1 to 200 characters, a single line, and not only whitespace.
const body = ENTRY.replace(/\n$/, "");
if (
  body.length < 1 ||
  body.length > 200 ||
  body.trim().length === 0 ||
  body.includes("\n")
) {
  throw new Error("entry fails the 1-200 character single-line gate");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
