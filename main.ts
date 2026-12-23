// The washing machine, caught, gives its excuse in one line.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "I ate the left argyle sock on purpose: you overload me, ignore my filter light since March, and call my death-rattle 'the spin cycle' — that's my tip.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
console.log(`${[...line].length} characters`);
