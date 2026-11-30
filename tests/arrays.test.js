const test = require("node:test");
const assert = require("node:assert/strict");

const maxProfit = require("../src/arrays-and-hashing/13-best-time-to-buy-sell-stock");
const productExceptSelf = require("../src/arrays-and-hashing/17-product-of-array-except-self");
const maxSubArray = require("../src/arrays-and-hashing/06-maximum-subarray");
const rotate = require("../src/arrays-and-hashing/09-rotate-array");

test("maxProfit returns the best single buy/sell profit", () => {
  assert.equal(maxProfit([7, 1, 5, 3, 6, 4]), 5);
  assert.equal(maxProfit([7, 6, 4, 3, 1]), 0);
  assert.equal(maxProfit([5]), 0);
});

test("productExceptSelf works with zeros and negatives", () => {
  assert.deepEqual(productExceptSelf([1, 2, 3, 4]), [24, 12, 8, 6]);
  assert.deepEqual(productExceptSelf([-1, 1, 0, -3, 3]), [0, 0, 9, 0, 0]);
});

test("maxSubArray finds the largest contiguous sum", () => {
  assert.equal(maxSubArray([-2, 1, -3, 4, -1, 2, 1, -5, 4]), 6);
  assert.equal(maxSubArray([1]), 1);
  assert.equal(maxSubArray([-3, -1, -2]), -1);
});

test("rotate shifts the array to the right in place", () => {
  const a = [1, 2, 3, 4, 5, 6, 7];
  rotate(a, 3);
  assert.deepEqual(a, [5, 6, 7, 1, 2, 3, 4]);

  const b = [1, 2];
  rotate(b, 5);
  assert.deepEqual(b, [2, 1]);

  const c = [1, 2, 3];
  rotate(c, 0);
  assert.deepEqual(c, [1, 2, 3]);
});
