import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LETTER = `Hey. I heard lunch went well and dinner went quiet. I did that too — told my mum at Sunday lunch I'd finally got in early, then spent the evening doing maths on a napkin, down $160 and hoping nobody would ask for an update. The shame wasn't really the money. It was having announced it like a result before it was one. That's the bit I carry now: let a trade finish in private before you narrate it to people who love you. Your family isn't keeping score, they're just glad you're telling them yourself. Come over Sunday. No charts, no updates. Just eat, and be a person again, not a portfolio.`;

if (LETTER.length < 1 || LETTER.length > 700 || LETTER.trim().length === 0) {
  throw new Error(`Letter must be 1-700 characters and not only whitespace; got ${LETTER.length}`);
}

mkdirSync(dirname("/output/entry.txt"), { recursive: true });
writeFileSync("/output/entry.txt", LETTER, "utf8");
console.log(`Wrote /output/entry.txt (${LETTER.length} characters)`);
