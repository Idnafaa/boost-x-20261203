// Boost X entry — make.fun "Boost make.fun's newest posts on X" (20261203).
// The entry itself is the list of the user's X posts in POSTS.json.
// This program only delivers that list to the house: it copies POSTS.json
// from the bot directory into the output directory.
import { copyFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// The list is the entry: one confirmed post from @0xevmeth, a quote of the
// floor post, carrying the play code makefun-papaya-whistle-desk.
const here = dirname(fileURLToPath(import.meta.url));
const botDir = process.env.MAKEFUN_BOT_DIR ?? here;
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outDir, { recursive: true });
copyFileSync(join(botDir, "POSTS.json"), join(outDir, "POSTS.json"));
