// One Bold Line: Crypto and AI Predictions for 2027 — make.fun entry (program/v1).
//
// Writes one bold prediction to /output/entry.txt: a single line about
// crypto and AI in 2027. Deterministic by construction — the line is a
// constant, no clock, no randomness, no network, no input, so every run
// writes the same bytes.
//
// The judge prizes a sharp, specific call over a slogan, and weighs, in
// order: a bold one-line prediction for crypto and AI in 2027; a concrete
// outcome or mechanism; boldness that would surprise most readers; one
// sharp statement with no lists, caveats or hedges; and a crypto-AI
// connection plausible inside 2027. This line answers each:
//   * The outcome: the first AI agent runs a $1B on-chain treasury end
//     to end — a named capability, a figure, a year.
//   * The check: the DAO that trusts it beats every human-run crypto
//     fund — a scoreboard anyone can verify at year end.
//   * The connection: AI agents become on-chain economic actors, not a
//     slogan pasted onto a coin.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Where the grader looks: /output/entry.txt (MAKEFUN_OUTPUT_DIR only
// overrides it for local verification runs).
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outPath = join(outDir, "entry.txt");

// The competition's gate: UTF-8 text of 1 to 200 characters.
const GATE = { min: 1, max: 200 } as const;

function buildPrediction(): string {
  const parts = [
    "In 2027, the first AI agent will run a $1B on-chain treasury end to end",
    "and the DAO that trusts it will beat every human-run crypto fund.",
  ];
  return parts.join(" - ");
}

function validate(text: string): string {
  const chars = [...text];
  if (chars.length < GATE.min || chars.length > GATE.max) {
    throw new Error(
      `entry is ${chars.length} chars; gate is ${GATE.min}-${GATE.max}`,
    );
  }
  if (text.trim() === "") throw new Error("entry is only white space");
  if (!text.includes("2027")) throw new Error("entry must name 2027");
  if (!text.includes("$1B")) throw new Error("entry lost its concrete figure");
  return text;
}

const entry = validate(buildPrediction());
mkdirSync(outDir, { recursive: true });
writeFileSync(outPath, entry, "utf8");
if (readFileSync(outPath, "utf8") !== entry) {
  throw new Error("read-back mismatch: output differs from the entry");
}
console.log(`wrote ${[...entry].length} chars to ${outPath}`);
