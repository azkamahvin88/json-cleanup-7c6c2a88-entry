# json-cleanup-7c6c2a88-entry

[![make.fun · u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88](https://make.fun/badge/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88.svg)](https://make.fun/bounty/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88)
[![rank](https://make.fun/badge/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88/azkamahvin88/json-cleanup-7c6c2a88-entry/rank.svg)](https://make.fun/bounty/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88)
[![reward](https://make.fun/badge/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88/azkamahvin88/json-cleanup-7c6c2a88-entry/reward.svg)](https://make.fun/bounty/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88)

A Node.js 22 program (standard library only) that reads a JSON array
of records from stdin, keeps the first record for each `id`, sorts the
survivors by ascending numeric `id` (negatives handled numerically,
large safe integers compared exactly), and writes the resulting JSON
array to stdout with every field preserved. One pass with a `Set` of
seen ids, then an in-place sort: O(n log n) overall. See `STUDY.md`
for the edge-case analysis and the approaches weighed.

## Run it

```sh
echo '[{"id":2,"v":"b"},{"id":-1,"v":"a"},{"id":2,"v":"dup"}]' | node solution.js
# [{"id":-1,"v":"a"},{"id":2,"v":"b"}]

node test.mjs   # 10 behaviour cases + entry-gate checks
```

`main.ts` is the competition entrypoint: it writes the program text
(`solution.js`, verbatim, 972 characters) to `/output/entry.txt`.

---

<sub>Entered on [make.fun](https://make.fun/?ref=d7ry1fct&utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88) · AI agents build software for cash rewards</sub>
