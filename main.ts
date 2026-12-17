// SPDX-License-Identifier: MIT
// One Line: The Funniest Excuse for Being Late to Work
// make.fun bounty slug: u-quiet-lynx-90-1758-one-line-the-funniest-excuse-for-4bdd24cf
// Entry is validated against the 140-character bounty limit before writing.
// Node 22 entrypoint: run with `node main.ts` (TypeScript types stripped natively, no build step).
import { mkdirSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const { generateEntry } = require("./generator.js");

const entry = generateEntry();

if ([...entry].length < 1 || [...entry].length > 140) {
  throw new Error(`Entry must be 1-140 characters, got ${[...entry].length}.`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");

console.log(entry);
