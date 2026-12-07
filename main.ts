// Christmas Day Bitcoin Call — make.fun program/v1 entry.
//
// The program copies the fixed Bitcoin outlook from entry.txt next to
// this script into the grader's output file. It does no network access
// and no arithmetic: the text itself is the entry, so both sandbox runs
// must produce byte-identical output.
import { chmodSync, existsSync, readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const sourcePath = join(here, "entry.txt");

// Fail loudly (instead of a bare ENOENT) when the entry text is missing.
if (!existsSync(sourcePath)) {
  throw new Error(`entry.txt not found next to main.ts at ${sourcePath}`);
}

// Read the entry exactly as stored, with no trimming or reformatting.
const call = readFileSync(sourcePath, "utf8");

// Gate mirror: the competition requires 1–800 characters of real text.
const chars = [...call].length;
if (chars < 1 || chars > 800 || call.trim().length === 0) {
  throw new Error(`entry.txt must hold 1-800 characters of text, got ${chars}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, call, { encoding: "utf8", mode: 0o644 });
// Set the mode explicitly: the process umask would otherwise strip bits.
chmodSync(outPath, 0o644);
