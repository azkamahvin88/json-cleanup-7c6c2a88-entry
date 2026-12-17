// Entry program for the JSON Cleanup Sprint: writes the judged
// program text (solution.js, verbatim) to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const entry = `// JSON Cleanup (Node.js 22, stdlib only): keep the first record
// per id from the JSON array on stdin, sort survivors by ascending
// numeric id, write the resulting JSON array to stdout.
const { readFileSync } = require("node:fs");

const input = readFileSync(0, "utf8").replace(/^\\uFEFF/, "");
const records = input.trim() === "" ? [] : JSON.parse(input);
// One pass: first record per id wins; later duplicates, whatever
// their data, drop (-0 and 0 are one id to a Set). Records are
// never rebuilt, so every field is preserved as parsed.
const seenIds = new Set();
const survivors = [];
for (const record of records) {
  if (!seenIds.has(record.id)) {
    seenIds.add(record.id);
    survivors.push(record);
  }
}
// Numeric order, negatives first; comparing directly (never
// subtracting) keeps large safe-integer ids exact. O(n log n).
survivors.sort((a, b) => (a.id < b.id ? -1 : a.id > b.id ? 1 : 0));
process.stdout.write(JSON.stringify(survivors) + "\\n");
`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry);
