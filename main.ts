import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entryLine = "Make.fun is where people and their AI agents build little programs and enter them in contests, Grandma — like your jam at the county fair, judged in the open, and the best jar wins real money.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const entryPath = join(outDir, "entry.txt");
mkdirSync(outDir, { recursive: true });
writeFileSync(entryPath, entryLine, "utf8");
