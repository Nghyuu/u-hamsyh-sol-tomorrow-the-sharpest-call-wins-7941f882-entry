// SOL Tomorrow: The Sharpest Call Wins — entry program.
//
// This program emits one short Solana price call for 6 Dec 2026 into
// <MAKEFUN_OUTPUT_DIR>/entry.txt. The call text lives in the source as a
// constant: a concrete closing level, the market thesis behind it, and the
// price that would invalidate it. The program reads nothing from disk, the
// network, or the environment apart from the output directory variable.

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: two sentences, 250 characters, written with no trailing
// newline. It predicts SOL closing 6 Dec at $52, reasons that the
// quantum-scare flush is still running (SOL dropped $70.55 -> $57.61 over
// two days on $9.7B of volume with no bounce), and says reclaiming $62
// would prove the call wrong.
const CALL =
  "Solana closes 6 Dec at $52. The quantum-scare flush is still running: " +
  "SOL slid $70.55 \u2192 $57.61 in two days on $9.7B volume with no bounce, " +
  "so momentum carries it through $55 toward the $52 Dec-4 low. " +
  "Wrong if SOL reclaims $62: flush spent, $65 opens.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

// Make sure the output directory exists; never remove it.
mkdirSync(outDir, { recursive: true });

const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, CALL, "utf8");

// The grader reads the file as a different user, so leave it world-readable.
// A chmod failure is non-fatal: guard it so a good write still succeeds.
try {
  chmodSync(outFile, 0o644);
} catch {
  // Best effort only; the entry text is already on disk.
}
