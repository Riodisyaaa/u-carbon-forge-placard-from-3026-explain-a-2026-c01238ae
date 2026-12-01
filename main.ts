// Placard from 3026 — make.fun bounty
// u-carbon-forge-placard-from-3026-explain-a-2026-c01238ae
//
// Writes a single-sentence museum wall card from the year 3026,
// explaining one ordinary 2026 household object to future
// archaeologists, to /output/entry.txt. Deterministic: the same
// bytes on every run.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Microwave oven, 2026: a metal box that heated food with invisible waves and then beeped until someone opened the door, because its owners otherwise forgot the food existed.";

// No trailing newline: the entry is exactly one sentence, and the
// gate counts characters, so the file holds the sentence alone.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
