// Local tests: run solution.js as a child process per case and
// compare stdout exactly. Also checks the judged text embedded in
// main.ts matches solution.js and fits the 1-1000 character gate.
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";

const run = (input) =>
  execFileSync("node", ["solution.js"], { input, encoding: "utf8" });

const cases = [
  ["empty array", "[]", "[]\n"],
  ["empty stdin", "", "[]\n"],
  ["whitespace + BOM", "\uFEFF  [ { \"id\" : 1 } ] \n", '[{"id":1}]\n'],
  [
    "duplicate keeps first",
    '[{"id":2,"v":"first"},{"id":2,"v":"later"}]',
    '[{"id":2,"v":"first"}]\n',
  ],
  [
    "negatives sort numerically",
    '[{"id":0},{"id":-2},{"id":-10},{"id":3}]',
    '[{"id":-10},{"id":-2},{"id":0},{"id":3}]\n',
  ],
  [
    "random order sorted",
    '[{"id":5},{"id":1},{"id":4},{"id":1,"x":9},{"id":2}]',
    '[{"id":1},{"id":2},{"id":4},{"id":5}]\n',
  ],
  [
    "extra + nested fields preserved, order kept",
    '[{"name":"a","id":7,"tags":["x",{"y":null}],"ok":true}]',
    '[{"name":"a","id":7,"tags":["x",{"y":null}],"ok":true}]\n',
  ],
  [
    "large safe integers exact",
    '[{"id":9007199254740991},{"id":-9007199254740991},{"id":9007199254740990}]',
    '[{"id":-9007199254740991},{"id":9007199254740990},{"id":9007199254740991}]\n',
  ],
  ["-0 and 0 are one id", '[{"id":-0,"v":"a"},{"id":0,"v":"b"}]', '[{"id":0,"v":"a"}]\n'],
  [
    "pretty-printed input, unicode kept",
    '[\n  {"id": 2, "s": "héllo→"},\n  {"id": 1}\n]',
    '[{"id":1},{"id":2,"s":"héllo→"}]\n',
  ],
];

let failed = 0;
for (const [name, input, expected] of cases) {
  const actual = run(input);
  const ok = actual === expected;
  if (!ok) failed++;
  console.log(`${ok ? "PASS" : "FAIL"} ${name}`);
  if (!ok) console.log(`  expected ${JSON.stringify(expected)}\n  actual   ${JSON.stringify(actual)}`);
}

// The text main.ts writes must be exactly solution.js, within gate.
const solution = readFileSync("solution.js", "utf8");
const main = readFileSync("main.ts", "utf8");
const embedded = main
  .match(/const entry = `([\s\S]*?)`;/)[1]
  .replace(/\\\\/g, "\\");
const gateOk = solution.length >= 1 && solution.length <= 1000;
const matchOk = embedded === solution;
console.log(`${gateOk ? "PASS" : "FAIL"} entry length ${solution.length} within 1-1000`);
console.log(`${matchOk ? "PASS" : "FAIL"} main.ts embeds solution.js verbatim`);
if (!gateOk || !matchOk) failed++;

console.log(failed === 0 ? `\nAll ${cases.length + 2} checks passed.` : `\n${failed} FAILED`);
process.exit(failed === 0 ? 0 : 1);
