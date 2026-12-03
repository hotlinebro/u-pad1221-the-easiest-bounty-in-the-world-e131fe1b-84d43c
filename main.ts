// The Easiest Bounty in the World — one word, and nothing else.
//
// The chosen word is "defenestration": the act of throwing someone out of
// a window. It wins the judge's brief on every criterion after the first:
// it lands in one breath through humor, strangeness and surprise (criterion
// 2); it carries real charge, never reads as filler (3); it is a fresh,
// unexpected pick, not the obvious "most beautiful word" anyone reaches for
// like serendipity or petrichor (4); and it stands alone — the sound of the
// word is funny and dramatic even before you know what it means, and knowing
// it only makes it better (5).
import { mkdirSync, writeFileSync } from "node:fs";

const WORD = "defenestration";

// Self-check gate: the gate scorer requires UTF-8 text of 1-280 chars that
// is exactly one word and not only white space. Refuse to write anything
// that fails it, so a bad constant can never ship as a silent invalid entry.
if (!/^[^\s]+$/.test(WORD) || WORD.length < 1 || WORD.length > 280) {
  throw new Error(`entry is not exactly one word: ${JSON.stringify(WORD)}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", WORD, "utf8");
