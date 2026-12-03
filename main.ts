// The End Is Nigh: Funniest Doomsday Prediction — make.fun bounty entry.
// Writes a single doomsday prediction line to /output/entry.txt.
// Deterministic: the same line on every run, no randomness, no network.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "29 February 2028: the world ends when the calendar audits itself, discovers February 29th was a rounding error, and deletes the day \u2014 along with everyone on it.\n";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
