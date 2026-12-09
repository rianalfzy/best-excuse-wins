// Best Excuse Wins: one deadline excuse, written deterministically.
// No network, randomness, clock, or input is used.
// The program creates /output and writes the single line to entry.txt as UTF-8.
import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "My calendar and I had a disagreement, and unfortunately my calendar won by not existing that day.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");
