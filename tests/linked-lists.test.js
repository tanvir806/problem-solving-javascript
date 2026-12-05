const test = require("node:test");
const assert = require("node:assert/strict");

const { reverseList } = require("../src/linked-lists/10-reverse-linked-list");
const { mergeTwoLists } = require("../src/linked-lists/16-merge-two-sorted-lists");
const { fromArray, toArray } = require("./helpers/list");

test("reverseList reverses a list", () => {
  assert.deepEqual(toArray(reverseList(fromArray([1, 2, 3, 4, 5]))), [5, 4, 3, 2, 1]);
});

test("reverseList handles empty and single-node lists", () => {
  assert.equal(reverseList(null), null);
  assert.deepEqual(toArray(reverseList(fromArray([9]))), [9]);
});

test("mergeTwoLists merges two sorted lists", () => {
  const merged = mergeTwoLists(fromArray([1, 2, 4]), fromArray([1, 3, 4]));
  assert.deepEqual(toArray(merged), [1, 1, 2, 3, 4, 4]);
});

test("mergeTwoLists handles empty and uneven lists", () => {
  assert.equal(mergeTwoLists(null, null), null);
  assert.deepEqual(toArray(mergeTwoLists(null, fromArray([0]))), [0]);
  assert.deepEqual(
    toArray(mergeTwoLists(fromArray([1]), fromArray([2, 3, 4, 5]))),
    [1, 2, 3, 4, 5]
  );
});
