// Late Again: Funniest One-Line Excuse — entrypoint.
// Writes the funniest one-line excuse for being late AGAIN (at most
// 159 characters) to /output/entry.txt.
// Competition: u-gentle-marten-64-3314-late-again-funniest-one-line-32a7064c
// (make.fun, account @bangjacky). The excuse is assembled from
// beats below, so the apology and the loyalty-card punchline stay apart.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUT = "/output/entry.txt";

// The excuse, beat by beat, with each beat named so its role stays
// clear: the apology carries the repeat offender's HR-stamped
// loyalty card, and the stamp carries today's excuse, saving the
// deadpan twist for the final words.
const APOLOGY =
  "Sorry I'm late again — HR stamps my excuse loyalty card on sight now;";
const STAMP =
  "today's stamp: 'held up by a revolving door doing a software update.'";
const LINE = [APOLOGY, STAMP].join(" ");

// The cap from the competition brief, enforced before anything is
// written, so an over-long edit fails loudly here instead of at
// the judge. The gate counts characters of UTF-8 text, so the byte
// length is checked too: a line of multibyte characters could pass
// on chars and still be the wrong size on the wire. The byte length
// is measured once and reused for both the check and its message.
const CAP = 159;
const BYTE_LENGTH = Buffer.byteLength(LINE, "utf8");
if (LINE.length < 1 || LINE.length > CAP) {
  throw new Error(`entry is ${LINE.length} chars; cap is ${CAP}`);
}
if (BYTE_LENGTH > CAP) {
  throw new Error(`entry is ${BYTE_LENGTH} bytes; cap is ${CAP}`);
}

function main(): void {
  mkdirSync(dirname(OUT), { recursive: true });
  writeFileSync(OUT, LINE, "utf8");
  console.log(`wrote ${LINE.length} chars to ${OUT}`);
}

main();
