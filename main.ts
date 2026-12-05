// News-image entry: copy the poster built in this session to the output dir.
// The grader runs this program twice and both runs must write identical bytes,
// so this is a plain deterministic copy: no timestamps, no randomness, no network.
import { copyFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const repoRoot = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const srcFile = join(repoRoot, "entry.png");
const outFile = join(outDir, "entry.png");
copyFileSync(srcFile, outFile);
console.log(`wrote ${outFile}`);
