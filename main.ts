// The Funniest Excuse for Being Late to Work — make.fun entry.
// A missing shoe is mundane; a toddler running a ransom negotiation is
// not. The price escalates from fruit snacks to a full dance party, and
// the reveal — the shoe was in the fridge all along — lands the twist:
// this was never a search, it was a hostage exchange.
// One line, at most 160 chars, written to /output/entry.txt (or $ENTRY_OUT).
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { dirname } from "node:path";

const ENTRY =
  "My toddler hid one shoe, then charged me three fruit snacks and a dance party to reveal it was in the fridge.";

const MAX_CHARS = 160;
const REQUIRED = ["toddler", "shoe", "fridge"];

function validate(text: string): void {
  if (text.length < 1 || text.length > MAX_CHARS) {
    throw new Error(`entry must be 1-${MAX_CHARS} chars, got ${text.length}`);
  }
  if (text.includes("\n")) throw new Error("entry must be a single line");
  if (!text.trim()) throw new Error("entry must not be blank");
  for (const word of REQUIRED) {
    if (!text.toLowerCase().includes(word.toLowerCase())) {
      throw new Error(`entry must mention "${word}"`);
    }
  }
}

function checkMargin(text: string, cap: number): number {
  const margin = cap - text.length;
  if (margin < 0) throw new Error(`entry exceeds cap by ${-margin} chars`);
  return margin;
}

function checkPunchline(text: string): void {
  const beats = ["hid one shoe", "fruit snacks", "dance party", "in the fridge"];
  let cursor = -1;
  for (const beat of beats) {
    const at = text.indexOf(beat);
    if (at < 0) throw new Error(`missing story beat "${beat}"`);
    if (at <= cursor) throw new Error(`story beat "${beat}" is out of order`);
    cursor = at;
  }
  if (!text.endsWith("fridge.")) throw new Error("the fridge reveal must close the line");
}

validate(ENTRY);
checkPunchline(ENTRY);
console.log(`Margin under the ${MAX_CHARS}-char gate: ${checkMargin(ENTRY, MAX_CHARS)} chars`);
const out = process.env.ENTRY_OUT ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, ENTRY, { encoding: "utf8", mode: 0o644 });
chmodSync(out, 0o644);
console.log(`Wrote ${ENTRY.length} chars to ${out}`);
console.log(ENTRY);
