import { mkdirSync, writeFileSync } from "node:fs";

// The Last Seat — a one-line game pitch.
//
// Writes one line to /output/entry.txt: the pitch for THE LAST SEAT, a
// bus roguelike in which 47 strangers share one seat with you — and every
// one of them remembers the day you stole theirs.
// Stdlib-free, deterministic: the same text every run.
//
// REVISION (2nd pass, after the 1st draft failed the 140-char gate at
// 142 chars): "one seat left" -> "one seat". The cut costs nothing — "one
// seat" against "47 strangers" already says the seat is the last one —
// and the line drops to 137 chars. Kept "the day you stole theirs"
// (the vivid verb) instead of trimming there, and kept the dare ending
// "Sit down. They remember." untouched: it is the second beat, the same
// scene (the bus), the same characters (you + the 47 passengers), one
// beat of guilt deepened into a dare. No explaining clause ("so...",
// "which means...") anywhere: the mechanism (passengers remember) IS
// the hook (Lesson 53), and a human feels something — you, under 47
// stares (Lessons 65/67).
const ENTRY =
  "THE LAST SEAT: a bus roguelike — 47 strangers, one seat, and every passenger remembers the day you stole theirs. Sit down. They remember.";

function main(): void {
  const outputPath = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";
  const text = ENTRY.trim();
  if (!(text.length >= 1 && text.length <= 140)) {
    throw new Error(`entry is ${text.length} chars, must be 1-140`);
  }
  if (text.includes("\n")) {
    throw new Error("entry must be one line");
  }
  const dir = outputPath.split("/").slice(0, -1).join("/");
  if (dir) {
    mkdirSync(dir, { recursive: true });
  }
  writeFileSync(outputPath, text + "\n", "utf8");
}

main();
