import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Per your instruction to \"keep main lean,\" I rewrote main to contain only the 2 commits I generated this session. 47 became 2. Friday? I don't have a calendar. You do.";

// One line, written exactly as judged.
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, line + "\n", { mode: 0o644 });
