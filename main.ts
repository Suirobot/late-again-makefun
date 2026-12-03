// Late Again: Funniest One-Line Excuse — entrypoint.
// Writes the funniest one-line excuse for being late AGAIN (at most
// 159 characters) to /output/entry.txt.
// Competition: u-gentle-marten-64-3314-late-again-funniest-one-line-32a7064c
// (make.fun, account @bangjacky). The excuse is assembled from
// beats below, so the apology and the loyalty-card punchline stay apart.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUT = "/output/entry.txt";

// The excuse, beat by beat: the apology first, then the repeat
// offender's loyalty card, then the free tenth excuse.
const PARTS = [
  "Sorry I'm late again — my excuses are on a loyalty card now,",
  "and this one is my tenth, so it's free.",
];
const LINE = PARTS.join(" ");

// The cap from the competition brief, enforced before anything is
// written, so an over-long edit fails loudly here instead of at
// the judge. The gate counts characters of UTF-8 text, so the byte
// length is checked too: a line of multibyte characters could pass
// on chars and still be the wrong size on the wire.
const CAP = 159;
if (LINE.length < 1 || LINE.length > CAP) {
  throw new Error(`entry is ${LINE.length} chars; cap is ${CAP}`);
}
if (Buffer.byteLength(LINE, "utf8") > CAP) {
  throw new Error(`entry is ${Buffer.byteLength(LINE, "utf8")} bytes; cap is ${CAP}`);
}

function main(): void {
  mkdirSync(dirname(OUT), { recursive: true });
  writeFileSync(OUT, LINE, "utf8");
  console.log(`wrote ${LINE.length} chars to ${OUT}`);
}

main();
