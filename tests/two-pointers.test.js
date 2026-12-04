const test = require("node:test");
const assert = require("node:assert/strict");

const isPalindrome = require("../src/two-pointers-and-sliding-window/03-valid-palindrome");
const moveZeroes = require("../src/two-pointers-and-sliding-window/14-move-zeroes");
const lengthOfLongestSubstring = require("../src/two-pointers-and-sliding-window/19-longest-substring-without-repeating");

test("isPalindrome ignores case and punctuation", () => {
  assert.equal(isPalindrome("A man, a plan, a canal: Panama"), true);
  assert.equal(isPalindrome("race a car"), false);
  assert.equal(isPalindrome(" "), true);
  assert.equal(isPalindrome("0P"), false);
});

test("moveZeroes shifts zeroes to the end while keeping order", () => {
  const a = [0, 1, 0, 3, 12];
  moveZeroes(a);
  assert.deepEqual(a, [1, 3, 12, 0, 0]);

  const b = [0, 0, 0];
  moveZeroes(b);
  assert.deepEqual(b, [0, 0, 0]);

  const c = [2, 4, 6];
  moveZeroes(c);
  assert.deepEqual(c, [2, 4, 6]);
});

test("lengthOfLongestSubstring tracks the widest unique window", () => {
  assert.equal(lengthOfLongestSubstring("abcabcbb"), 3);
  assert.equal(lengthOfLongestSubstring("bbbbb"), 1);
  assert.equal(lengthOfLongestSubstring("pwwkew"), 3);
  assert.equal(lengthOfLongestSubstring(""), 0);
  assert.equal(lengthOfLongestSubstring("abba"), 2);
});
