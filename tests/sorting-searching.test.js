const test = require("node:test");
const assert = require("node:assert/strict");

const search = require("../src/sorting-and-searching/02-binary-search");
const mergeSort = require("../src/sorting-and-searching/05-merge-sort");
const { bubbleSort, quickSort } = require("../src/sorting-and-searching/15-bubble-and-quick-sort");
const merge = require("../src/sorting-and-searching/20-merge-intervals");

test("binary search finds targets at edges and middle", () => {
  const nums = [-1, 0, 3, 5, 9, 12];
  assert.equal(search(nums, -1), 0);
  assert.equal(search(nums, 9), 4);
  assert.equal(search(nums, 12), 5);
});

test("binary search returns -1 when target is absent", () => {
  assert.equal(search([-1, 0, 3, 5, 9, 12], 2), -1);
  assert.equal(search([], 1), -1);
  assert.equal(search([4], 5), -1);
});

test("sorting algorithms match built-in numeric sort", () => {
  const cases = [[], [1], [5, 2, 9, 1, 5, 6], [3, -1, 0, -5, 8, 3], [4, 3, 2, 1]];

  for (const input of cases) {
    const expected = [...input].sort((a, b) => a - b);
    assert.deepEqual(mergeSort([...input]), expected);
    assert.deepEqual(bubbleSort([...input]), expected);
    assert.deepEqual(quickSort([...input]), expected);
  }
});

test("merge combines overlapping and touching intervals", () => {
  assert.deepEqual(
    merge([
      [1, 3],
      [2, 6],
      [8, 10],
      [15, 18],
    ]),
    [
      [1, 6],
      [8, 10],
      [15, 18],
    ]
  );
  assert.deepEqual(
    merge([
      [1, 4],
      [4, 5],
    ]),
    [[1, 5]]
  );
  assert.deepEqual(
    merge([
      [5, 7],
      [1, 3],
      [2, 4],
    ]),
    [
      [1, 4],
      [5, 7],
    ]
  );
});

test("merge handles empty and single interval inputs", () => {
  assert.deepEqual(merge([]), []);
  assert.deepEqual(merge([[2, 5]]), [[2, 5]]);
});
