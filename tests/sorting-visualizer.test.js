const test = require("node:test");
const assert = require("node:assert/strict");
const {
  buildSample,
  traceBubbleSort,
  traceMergeSort,
  traceQuickSort,
  getSortingTrace,
} = require("../site/sorting");

const SAMPLE_CASES = [
  [42, 15, 88, 23, 61, 15, 9, 74],
  [10, 20, 30, 40, 50],
  [90, 75, 60, 45, 30, 15],
  [5, 1],
  [7],
];

for (const [name, fn] of [
  ["Bubble Sort", traceBubbleSort],
  ["Merge Sort", traceMergeSort],
  ["Quick Sort", traceQuickSort],
]) {
  test(`${name} trace ends in ascending sorted order across edge cases`, () => {
    for (const input of SAMPLE_CASES) {
      const copy = [...input];
      const frames = fn(input);
      assert.deepEqual(input, copy, "must not mutate caller input");
      assert.ok(frames.length >= 2, "must emit initial and final frames");

      const first = frames[0];
      const last = frames[frames.length - 1];
      const expected = [...input].sort((a, b) => a - b);

      assert.deepEqual(first.array, input);
      assert.deepEqual(last.array, expected);
      assert.equal(last.sorted.length, input.length);
    }
  });
}

test("Bubble Sort exits early with zero writes on an already sorted array", () => {
  const frames = traceBubbleSort([12, 24, 36, 48, 60]);
  const last = frames[frames.length - 1];
  assert.equal(last.comparisons, 4);
  assert.equal(last.writes, 0);
});

test("buildSample supports size clamping and preset distributions", () => {
  assert.equal(buildSample(16, "random").length, 16);
  assert.equal(buildSample(1, "random").length, 2);

  const rev = buildSample(10, "reversed");
  for (let i = 1; i < rev.length; i++) {
    assert.ok(rev[i - 1] > rev[i], "reversed preset should descend strictly");
  }

  const dup = buildSample(14, "duplicates");
  const unique = new Set(dup);
  assert.ok(unique.size <= 5, "duplicates preset should draw from bounded palette");
});

test("getSortingTrace dispatches known IDs and returns null for non-sorting IDs", () => {
  assert.ok(Array.isArray(getSortingTrace("bubble-sort", [3, 1, 2])));
  assert.ok(Array.isArray(getSortingTrace("merge-sort", [3, 1, 2])));
  assert.ok(Array.isArray(getSortingTrace("quick-sort", [3, 1, 2])));
  assert.equal(getSortingTrace("binary-search", [1, 2, 3]), null);
});
