// Houseplant v2 — one-liner entry.
// Contract: entry.txt holds exactly one line of text; this script copies it
// byte-for-byte into MAKEFUN_OUTPUT_DIR as entry.txt. No trimming, no
// reformatting — the line is the entry, final as committed.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const text = readFileSync(new URL("./entry.txt", import.meta.url), "utf8");
// Guard: never emit an empty entry file — fail loudly instead.
if (text.length === 0) {
  throw new Error("entry.txt is empty — refusing to write an empty entry");
}
writeFileSync(join(outDir, "entry.txt"), text);
