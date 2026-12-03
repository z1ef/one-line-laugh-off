import * as fs from "node:fs";
import * as path from "node:path";

// The One-Line Laugh-Off entry: a single line, no trailing newline.
const ENTRY = "I told my smartwatch I was resting and it logged it as giving up.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "output";
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "entry.txt"), ENTRY, "utf8");

// Sanity check: the written file must be exactly the entry, byte for byte.
const written = fs.readFileSync(path.join(outDir, "entry.txt"), "utf8");
if (written !== ENTRY) {
  throw new Error("entry.txt does not match the entry text");
}
