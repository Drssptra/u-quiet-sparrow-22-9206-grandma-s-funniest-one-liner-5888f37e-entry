import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const text = "Hello dear, this is Grandma. I texted your cousin but he is in the phone now, so please let him out and call me.";
if (text.length > 120) throw new Error(`entry line is ${text.length} chars, limit is 120`);
const outDir = process.env.OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const entryPath = join(outDir, "entry.txt");
writeFileSync(entryPath, text + "\n");
chmodSync(entryPath, 0o644);
console.log(text);
