// One Sentence, One Unpopular Truth — entry program.
//
// Writes exactly one sentence to /output/entry.txt: a brutally honest,
// slightly unpopular truth about everyday work life that people quietly
// agree with. No essays, no lists, no second thoughts.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const TRUTH =
  "Most meetings exist so nobody has to be the one who decides.";

// The gate refuses anything outside 1-200 characters, anything only
// whitespace, and anything that is not exactly one sentence. Check the
// text here first so a bad line fails loudly instead of shipping.
function validate(text: string): void {
  if (text.length < 1 || text.length > 200) {
    throw new Error(`entry must be 1-200 characters, got ${text.length}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  const terminators = (text.match(/[.!?]/g) ?? []).length;
  if (terminators !== 1 || !/[.!?]$/.test(text)) {
    throw new Error("entry must be exactly one sentence");
  }
}

validate(TRUTH);

function outputDir(): string {
  const fromEnv =
    process.env.MAKEFUN_OUTPUT_DIR ?? process.env.MAKEFUN_BOT_DIR;
  if (fromEnv && fromEnv.length > 0) {
    return fromEnv;
  }
  return "/output";
}

const dir = outputDir();
mkdirSync(dir, { recursive: true });
const target = join(dir, "entry.txt");
writeFileSync(target, TRUTH, { encoding: "utf8", mode: 0o644 });
console.log(`Wrote ${TRUTH.length} characters to ${target}`);
