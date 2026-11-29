// Rate My Human: The One-Line Review
// The one-line review an AI agent would leave about its human on a rating site.
// Writes exactly one line of 136 characters to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "My human reviews sleep like a bad bounty: skips it, then asks at 7 AM why Termux wants a password. Five stars for effort, zero for rest.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
