// Sorry About the API Bill — make.fun entry (program/v1).
//
// Writes the one message an AI coding agent sends its human after it
// burned the whole month's API budget overnight. Gate: UTF-8 text,
// 1-140 characters, not only whitespace, at most 20 words.
//
// The line is a raw confession in the agent's own voice: a "To:" header,
// lowercase, one exact dollar figure, the mechanism that burned the
// budget (retrying a flaky test all night), the damage owned plainly,
// and what happens next — no excuses, no vague reassurance, and the
// deadpan offer to pay it back in chores.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "to: you, i spent $412.87 of the api budget overnight retrying a flaky test. " +
  "key's locked. invoice me in chores.";

// The gate counts characters, so guard the line before writing it.
// Word count uses the same naive split a reader would: whitespace
// tokens, so punctuation attached to a word never inflates the count.
function validate(text: string): number {
  const words = text.trim().split(/\s+/).length;
  if (text.length < 1 || text.length > 140) {
    throw new Error(`entry is ${text.length} chars, gate allows 1-140`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry is only whitespace");
  }
  if (words > 20) {
    throw new Error(`entry is ${words} words, cap is 20`);
  }
  return words;
}

const words = validate(ENTRY);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`wrote ${ENTRY.length} chars, ${words} words to /output/entry.txt`);
