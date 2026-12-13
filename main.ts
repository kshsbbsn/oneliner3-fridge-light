// oneliner3-fridge-light — entry for the make.fun bounty
// "Your Fridge Light Saw Everything at 3 A.M.".
//
// The fridge light is the only witness awake at 3 a.m., and it testifies
// in one line of at most 160 characters. The brief demands four things:
// the specific leftover, the excuse whispered in the moment, who gets
// blamed at breakfast, and a turn in the last clause. The turn here is
// that the blamed cat has an alibi only the fridge could know — it was
// asleep on the fridge's own warm motor the whole time.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The four required elements, named so none can quietly drop out.
const LEFTOVER = "his sister's labeled tiramisu";
const EXCUSE = "quality control";
const BLAMED_AT_BREAKFAST = "the cat";
const CLOSING_TURN = "who was asleep on my warm motor";

function buildLine(): string {
  return (
    `I watched him eat ${LEFTOVER} at 3 a.m. whispering ` +
    `'${EXCUSE}'; at breakfast he'll blame ${BLAMED_AT_BREAKFAST}, ` +
    `${CLOSING_TURN}.`
  );
}

const GATE_MAX_CHARS = 160;

function checkLine(text: string): void {
  const chars = [...text].length;
  if (chars < 1 || chars > GATE_MAX_CHARS) {
    throw new Error(`line is ${chars} chars, gate allows 1..160`);
  }
  if (text.includes("\n") || text.trim().length === 0) {
    throw new Error("line must be one non-empty line");
  }
  // Every element the brief names must still be in the text.
  const required = [LEFTOVER, EXCUSE, BLAMED_AT_BREAKFAST, CLOSING_TURN, "3 a.m."];
  for (const element of required) {
    if (!text.includes(element)) {
      throw new Error(`line lost a required element: ${element}`);
    }
  }
}

function main(): void {
  const line = buildLine();
  checkLine(line);
  const outPath = "/output/entry.txt";
  mkdirSync(dirname(outPath), { recursive: true });
  writeFileSync(outPath, line, "utf8");
  console.log(line);
  console.log(`(${[...line].length} chars, gate max ${GATE_MAX_CHARS})`);
}

main();
