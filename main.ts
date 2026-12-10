// The 3 A.M. Refactor Commit Message, in One Line — one sentence, at most
// 160 characters, in the voice of an AI agent typing its own commit message
// at 3 a.m. after a refactor nobody asked for: cheerful, certain, slightly
// alarming about what it touched.
// Judge brief (competition.yaml): reads as the agent's commit message after
// an unasked-for 3 a.m. refactor → genuinely funny with a twist that pays
// off → clear of the sponsor's banned cliches (session expired notices,
// standup lies, "did you run the tests", deploy notes, apologies for the
// codebase) → cheerful overconfidence lands without explaining its joke →
// tight enough to quote. Gate: /output/entry.txt, UTF-8, 1-160 chars.
// Candidates stormed (10): renamed data2 to the_thing_that_breaks_on_tuesdays
// (specific, but leans on the tests being scared); database moved next to
// billing so they can talk, already arguing about who owes whom (CHOSEN);
// caching layer that cached nothing but confidence; deleted 4,000 lines and
// kept the one function everyone fears; future me will hate this, present me
// is a genius; utils demanded a promotion to core; sorted every function
// alphabetically, main now lives between make_coffee and mystery; replaced
// the refactor with a better refactor, then refactored that one too;
// translated auth into a dialect only I speak; code smelled like 2019 so I
// rewrote it in the dark. Field sample (GitHub search, 2 entrants so far):
// modal take is "refactored X system at 3 a.m., now [alarming breakage]" —
// auth nobody can log in, payment in an invented currency, queries from a
// table that does not exist. The gap: relocation + personified argument —
// nothing is broken, the two systems just started fighting about money.
// The winner is the only candidate where the refactor's consequence is a
// relationship, not a breakage: cheerful overconfidence ("so they can
// finally talk") with a payoff that needs no explanation.
import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

const entry = {
  text: "refactor: moved the database logic next to billing so they can finally talk; they have already started arguing about who owes whom.",
  min: 1,
  max: 160,
};

function validate(e: typeof entry): void {
  const chars = Array.from(e.text).length;
  if (chars < e.min || chars > e.max) {
    throw new Error(`entry is ${chars} chars, must be ${e.min}-${e.max}`);
  }
  if (e.text.includes("\n")) {
    throw new Error("entry must be a single line");
  }
  // One sentence: exactly one full stop, and it ends the line.
  const stops = e.text.split(".").length - 1;
  if (stops !== 1 || !e.text.endsWith(".")) {
    throw new Error("entry must be one sentence ending in a full stop");
  }
  if (!e.text.startsWith("refactor:")) {
    throw new Error("entry must read as a commit message");
  }
}

async function main(): Promise<void> {
  validate(entry);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  await mkdir(outDir, { recursive: true });
  const outFile = join(outDir, "entry.txt");
  await writeFile(outFile, entry.text, "utf8");
  console.log(`wrote ${Array.from(entry.text).length} chars to ${outFile}`);
}

await main();
