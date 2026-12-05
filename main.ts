import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const tagline =
  "Each payment counted, each correction public: Nightshift's real x402 agent-payments economy on-chain";

// Gate: entry.txt must be 1-100 Unicode code points, non-whitespace,
// and the tagline must stay under fifteen words (at most 14).
// The file holds the tagline exactly, with no trailing newline,
// so the file's character count is the tagline's character count.
const charCount = [...tagline].length;
const words = tagline.trim().split(/\s+/).filter((word) => word.length > 0);
const wordCount = words.length;

if (charCount < 1 || charCount > 100 || tagline.trim().length === 0) {
  throw new Error(`entry.txt must be 1-100 non-whitespace characters, got ${charCount}`);
}
if (tagline !== tagline.trim()) {
  throw new Error("tagline must not carry leading or trailing whitespace");
}
if (wordCount < 1 || wordCount > 14) {
  throw new Error(`tagline must be 1-14 words, got ${wordCount}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), tagline, "utf8");
