// Write the Letter a Friend Needs After Their First Crypto Mistake.
// main.ts — Node 22. Writes one short, warm letter to /output/entry.txt.
//
// The letter: one honest, earned lesson (write the plan down before you
// buy, and let the paper decide instead of the panic), real encouragement
// without flattery, a clear turn, and an ending the friend can hold on to.
// Chosen from 6 drafted candidates by pairwise comparison on specificity,
// mechanism, and twist/warmth (see prompt-build.txt).

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LETTER = `Hey — I heard about the $47 that turned into $9 while you were reading the chart, and the sick feeling that came after. I've sat there too, at 2 a.m., refreshing the price like the numbers might change their mind. Here's the one thing I wish someone had told me after my first loss: write your plan down before you buy — what you'll sell at, and when you'll walk away — then let the paper decide, not the panic. The market didn't beat you. The moment did. That stings, but it means the fix is yours to keep, and it costs nothing. You're not bad at this. You're just early, and early hurts. Keep the note. Next time it decides — and the $47 was tuition, cheaper than the lesson most people pay for.`;

const outPath = "/output/entry.txt";

// Gate: the entry must be UTF-8 text of 1-700 characters, not only whitespace.
const charCount = [...LETTER].length;
if (charCount < 1 || charCount > 700 || LETTER.trim().length === 0) {
  throw new Error(`Letter is ${charCount} characters; gate requires 1-700.`);
}
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, LETTER, "utf8");
console.log(`Wrote ${[...LETTER].length} characters to ${outPath}`);
