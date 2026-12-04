// SOL Tomorrow — a one-file price call for Friday 5 Dec 2026.
//
// The call is baked into this file as a fixed string: the market facts it
// rests on were checked live (CoinGecko, 2026-12-04 ~17:00 WIB) before the
// entry was written, and the program simply emits that call unchanged.
// No network, no dependencies, Node stdlib only.

import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

// Resolve paths from this file's own location, never from process.cwd().
const here = dirname(fileURLToPath(import.meta.url));

const CALL =
  "Solana $68.50 tomorrow: the quantum-scare flush cut SOL from ~$70.50 " +
  "to $66.50 and cleared leverage, so an oversold bounce should reclaim " +
  "$68–$69. Wrong if SOL closes the day below $64 — then $60 opens.";

// The grader supplies the destination through the environment; without it
// there is nowhere safe to write, so fail loudly instead of guessing.
const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

mkdirSync(outDir, { recursive: true });

const target = join(outDir, "entry.txt");
writeFileSync(target, CALL, "utf8");

// Make the finished file world-readable; a chmod failure must never
// turn a good write into a failed run.
try {
  chmodSync(target, 0o644);
} catch {
  // The bytes are already on disk; readability is best-effort here.
}

void here;
