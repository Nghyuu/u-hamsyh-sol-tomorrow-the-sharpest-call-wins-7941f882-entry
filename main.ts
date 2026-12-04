// SOL Tomorrow: The Sharpest Call Wins — entry 2 (continuation-down call).
// Writes one short SOL price call for tomorrow (5 Dec 2026) to
// $MAKEFUN_OUTPUT_DIR/entry.txt. No network, no secrets, no other output.
// The call is validated here against the gate (1-300 chars, non-blank)
// before it is written, so a bad string can never reach the grader.

import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const CALL =
  "Solana $58.50 tomorrow (5 Dec 2026). " +
  "The quantum-scare flush is accelerating \u2014 SOL slid from ~$72.50 to $62.34 in two days, " +
  "down 7.7% in 24h with BTC under $50,000 and no bounce yet, so momentum carries it through $60; " +
  "wrong if SOL reclaims $66, then the flush is exhausted and $68 opens.";

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR;
  if (!outDir) {
    throw new Error("MAKEFUN_OUTPUT_DIR is not set");
  }
  if (CALL.length < 1 || CALL.length > 300 || CALL.trim().length === 0) {
    throw new Error(`call length ${CALL.length} is outside the 1-300 gate`);
  }
  mkdirSync(outDir, { recursive: true });
  const target = join(outDir, "entry.txt");
  writeFileSync(target, CALL, "utf8");
  try {
    chmodSync(target, 0o644);
  } catch {
    // chmod is best-effort; the file is already written.
  }
}

main();
