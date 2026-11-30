const test = require("node:test");
const assert = require("node:assert/strict");

const twoSum = require("../src/arrays-and-hashing/01-two-sum");
const isAnagram = require("../src/arrays-and-hashing/11-valid-anagram");
const containsDuplicate = require("../src/arrays-and-hashing/12-contains-duplicate");

test("twoSum finds the pair that adds up to the target", () => {
  assert.deepEqual(twoSum([2, 7, 11, 15], 9), [0, 1]);
  assert.deepEqual(twoSum([3, 2, 4], 6), [1, 2]);
  assert.deepEqual(twoSum([3, 3], 6), [0, 1]);
});

test("twoSum handles negatives and returns [] when no pair exists", () => {
  assert.deepEqual(twoSum([-1, -2, -3, -4], -6), [1, 3]);
  assert.deepEqual(twoSum([1, 2, 3], 100), []);
  assert.deepEqual(twoSum([], 5), []);
});

test("isAnagram compares character counts", () => {
  assert.equal(isAnagram("anagram", "nagaram"), true);
  assert.equal(isAnagram("rat", "car"), false);
  assert.equal(isAnagram("ab", "abc"), false);
  assert.equal(isAnagram("", ""), true);
});

test("containsDuplicate detects repeated values", () => {
  assert.equal(containsDuplicate([1, 2, 3, 1]), true);
  assert.equal(containsDuplicate([1, 2, 3, 4]), false);
  assert.equal(containsDuplicate([]), false);
  assert.equal(containsDuplicate([7]), false);
});
