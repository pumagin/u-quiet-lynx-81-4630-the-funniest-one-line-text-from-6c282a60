// The funniest one-line text from your cat at 3 A.M.
// One line, max 120 characters, written to /output/entry.txt.
// The joke needs three beats in one breath: a polite opener that
// sounds like a tenant, a specific crime already committed, and
// a second emergency the cat considers equally urgent. Lowercase
// texting voice sells the "real 3 A.M. message" feeling.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const entry =
  "wake up, don't step in your slipper, there's a live moth in it (rent). also my bowl's bottom shows. legal emergency";

if (entry.length > 120) {
  throw new Error(`entry is ${entry.length} characters, over the 120 limit`);
}
if (entry.includes("\n")) {
  throw new Error("entry must be exactly one line");
}

const outPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, entry + "\n", "utf8");
console.log(`wrote ${entry.length} characters to ${outPath}`);
console.log(entry);
