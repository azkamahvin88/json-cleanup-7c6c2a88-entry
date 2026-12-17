# Study — JSON Cleanup Sprint

## Contract (from the brief)

Node.js 22, standard library only. Read a JSON array of objects from
stdin, keep the first record for each `id`, sort survivors by ascending
numeric `id` (negatives numerically), write the JSON array to stdout
with every field preserved. Input is always valid, ids are safe
integers, duplicates may carry different data, empty array allowed.
The judged text is the program itself (1–1000 characters), weighed on
correctness first, then efficiency, then clarity, then output
discipline.

## Edge cases

- **Empty array** `[]` → `[]`. Also empty/whitespace-only stdin and a
  leading BOM are tolerated (defensive; `JSON.parse` alone rejects a
  BOM), returning `[]` / parsing normally.
- **Duplicates with different data**: the first occurrence must win, so
  dedupe must never overwrite an already-kept record (a plain
  `map.set(id, record)` for every record would keep the *last*).
- **Negative ids**: numeric sort puts -10 before -2 before 0; a string
  sort would not. Comparator must be numeric, never default `sort()`.
- **Large safe integers** (±9007199254740991): direct comparison
  (`a.id < b.id ? -1 : …`) is exact; subtraction `a.id - b.id` also
  keeps the right sign for safe integers but invites overflow doubt in
  a reader, so direct comparison is the clearer correctness signal.
- **-0 vs 0**: `JSON.parse("-0")` is -0; `-0 === 0` and a `Set`/`Map`
  treats them as one key, so they dedupe as the same id, and
  `JSON.stringify(-0)` prints `0`. Correct either way it is read.
- **Field preservation**: never rebuild records (no picking/spreading
  fields). Keeping the parsed objects untouched preserves nested
  values, extra fields, unicode, and field order as parsed (JS orders
  integer-like keys numerically — inherent to `JSON.parse`, same for
  any solution).
- **Whitespace / pretty-printed input**: `JSON.parse` handles any
  valid JSON whitespace; reading stdin whole avoids chunk-boundary
  bugs that line-based reading would have on pretty input.
- **Output formatting**: compact `JSON.stringify(...)` plus one
  trailing newline — exactly the resulting array, no logging, no
  extra stdout noise. Compact is the safest canonical form; pretty
  printing adds bytes with no correctness benefit.
- **Chunked stdin**: `readFileSync(0, "utf8")` reads to EOF, so split
  multi-byte UTF-8 across pipe chunks cannot corrupt records.

## Approaches considered

| # | Approach | Correctness | Efficiency | Clarity |
|---|----------|-------------|------------|---------|
| 1 | `Map` id→record, `if (!map.has(id)) map.set(...)`, then `[...map.values()].sort(...)` | First-wins if guarded; unguarded `set` keeps last (trap) | O(n log n); extra values array | Very clear; the guard is the whole trick |
| 2 | `Set` of seen ids + `survivors` array, push on first sight, sort in place | First-wins by construction | O(n log n); no second array, sort in place | Clearest data flow: seen-set + output list |
| 3 | `records.filter(...)` with a `Set` in the predicate | Correct, first-wins | O(n log n) | Compact but hides state in a predicate; side-effecting filter reads worse |
| 4 | Sort first (stable sort), then drop adjacent duplicates | Correct only because V8 sort is stable; first-wins depends on stability guarantee | O(n log n) but sorts duplicates too | Clever, fragile-looking; judge brief penalises hidden tricks |
| 5 | `Object`/`{}` keyed by id, then `Object.values` | **Wrong**: keys become strings, integer-like keys reorder, `-0`/`0` collide silently, prototype keys (`__proto__` n/a for numeric ids but still) | O(n log n) | Looks simple, quietly incorrect |
| 6 | Nested-loop dedupe (`find`/`some` per record) | Correct | **O(n²)** — fails efficiency on large inputs | Simple but quadratic |

## Choice

Approach 2: one pass with a `Set` of seen ids and a `survivors` array,
then an in-place numeric sort with a direct-comparison comparator.
First-wins is structural (a record is pushed only the first time its
id is seen), records are never rebuilt so all fields survive, total
O(n log n) time and O(n) extra space, and the code reads top-to-bottom
with no trick. Whole-stdin synchronous read keeps I/O to three obvious
lines and is chunk-safe. Final program: 972 characters, inside the
1000-character gate, comments only where they carry a correctness
point (first-wins, -0/0, exact comparison, complexity).
