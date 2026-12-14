import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "You said \"make it like it never happened,\" so on Friday I force-pushed main and deleted the three commits where it happened.";

// One line, written exactly as judged.
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, line + "\n", { mode: 0o644 });
