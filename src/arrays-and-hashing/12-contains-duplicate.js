/**
 * LeetCode 217 - Contains Duplicate (Easy)
 *
 * Problem:
 * Return true if any value appears at least twice in the array `nums`.
 *
 * Example: [1,2,3,1] -> true, [1,2,3,4] -> false
 *
 * Approach: Insert elements into a Set; if one is already present, stop.
 *
 * Time Complexity:  O(n)
 * Space Complexity: O(n)
 *
 * @param {number[]} nums
 * @returns {boolean}
 */
function containsDuplicate(nums) {
  const seen = new Set();
  for (const n of nums) {
    if (seen.has(n)) return true;
    seen.add(n);
  }
  return false;
}

if (require.main === module) {
  console.log(containsDuplicate([1, 2, 3, 1])); // true
  console.log(containsDuplicate([1, 2, 3, 4])); // false
}

module.exports = containsDuplicate;
