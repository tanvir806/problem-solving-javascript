const test = require("node:test");
const assert = require("node:assert/strict");
const lib = require("../src");

test("src/index.js exports all solution functions and classes", () => {
  const expected = [
    "twoSum",
    "maxSubArray",
    "rotate",
    "isAnagram",
    "containsDuplicate",
    "maxProfit",
    "productExceptSelf",
    "isPalindrome",
    "moveZeroes",
    "lengthOfLongestSubstring",
    "isValid",
    "MinStack",
    "MyQueue",
    "dailyTemperatures",
    "ListNode",
    "reverseList",
    "mergeTwoLists",
    "search",
    "mergeSort",
    "bubbleSort",
    "quickSort",
    "mergeIntervals",
  ];

  for (const name of expected) {
    assert.equal(typeof lib[name], "function", `missing export: ${name}`);
  }
});
