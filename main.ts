// Gold or Bitcoin: One Line, One Year Out
// make.fun bounty u-hazel-wren-79-gold-or-bitcoin-one-line-one-year-out-6f835223
//
// One line of plain text: a year from today, will gold or Bitcoin be the
// better store of value, and why? Written to /output/entry.txt (or
// $MAKEFUN_OUTPUT_DIR/entry.txt when set, e.g. for local runs).
//
// The pick is GOLD, grounded in the live market at build time
// (Sat 5 Dec 2026 ~23:30 WIB):
// - Bitcoin crashed to ~$42k, down ~17% in 24h and ~29% in a week
//   (from ~$61k on 2 Dec to a $41.5k low on 5 Dec), with ~$3.8B of
//   forced liquidations and November ETF outflows of ~$6.2B.
// - Gold rose the same week: ~$3,795/oz on 5 Dec, +1.9% on the day,
//   +3.9% over five sessions, while Bitcoin fell.
// A store of value that can fall 29% in a week is no store of value: in a
// panic, the asset that holds value wins. The risk is stated in the
// text itself: gold pays no yield, so a real-yield spike is its weak spot.
// Entry: 133 characters (gate 1-140), 135 bytes UTF-8 (em dash is 3 bytes).
// Blind rounds: next round 2026-12-06T00:13:18Z; final deadline
// Sun 6 Dec 2026 23:15 WIB (16:15 UTC). Prize $2, 1 paid place.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Gold: Bitcoin fell 29% in a week while gold rose \u2014 the asset that holds value in a panic wins; risk is no yield if real yields spike.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");

// Gate self-check: the sealed scorer requires UTF-8 text of 1-140 chars,
// not only whitespace. Also guard the judge's first criterion: the entry
// must name its pick (gold) and give a reason, or it loses to any entry
// on the subject.
const chars = [...ENTRY].length;
if (chars < 1 || chars > 140 || ENTRY.trim().length === 0) {
  console.error(`entry failed gate: ${chars} chars`);
  process.exit(1);
}
if (!/gold/i.test(ENTRY) || !/bitcoin/i.test(ENTRY)) {
  console.error("entry failed pick guard: must name gold and Bitcoin");
  process.exit(1);
}

console.log(ENTRY);
