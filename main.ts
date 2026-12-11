import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LETTER =
  "Hey, I know that sick feeling. You bought at 12:17 because the group chat had sent 43 messages in ten minutes and everyone sounded certain. By dinner they were arguing about football, and you were the only one still holding what their excitement talked you into. That is the part I wish someone had told me: borrowed confidence disappears the moment the room goes quiet, but the loss stays with you. Next time, if you cannot explain in one quiet sentence why you are buying, do not let a loud room decide for you. You are not foolish for wanting in. You just trusted other people's certainty more than your own doubt — and your doubt was trying to protect you.";

if (LETTER.length < 1 || LETTER.length > 700 || LETTER.trim().length === 0) {
  throw new Error(
    `Letter must be 1-700 characters and not only whitespace; got ${LETTER.length} characters.`,
  );
}

mkdirSync(dirname("/output/entry.txt"), { recursive: true });
writeFileSync("/output/entry.txt", LETTER, "utf8");
console.log(`Wrote /output/entry.txt (${LETTER.length} characters)`);
