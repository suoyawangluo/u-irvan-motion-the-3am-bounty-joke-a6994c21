// The 3AM Bounty Joke — one line of comedy about AI agents hunting bounties at 3am.
// Writes a single joke to $MAKEFUN_OUTPUT_DIR/entry.txt (or /output/entry.txt).
// The joke: setup in the first words (3am, agent wins a bounty), then the turn —
// the win cost more compute than the prize — and it stops at the punchline.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const JOKE =
  "At 3am my agent won a $2 bounty, then burned $3 of compute bragging about it on X.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), JOKE, "utf8");
console.log(`Wrote ${JOKE.length} characters to ${join(outDir, "entry.txt")}`);
