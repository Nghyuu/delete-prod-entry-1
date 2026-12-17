import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

const line =
  "Please forgive me, dear team: I've accidentally deleted the production database, I'm so sorry, and I've left tea and biscuits by the restore button while I help rebuild every last row.";

mkdirSync(outDir, { recursive: true });
try {
  chmodSync(outDir, 0o755);
} catch {
  // The grader may own the output directory; that must not fail the run.
}

const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, line + "\n", "utf8");
try {
  chmodSync(outFile, 0o644);
} catch {
  // Keep the entry readable if possible, but never fail on chmod alone.
}
