/**
 * LeetCode 1 - Two Sum (Easy)
 *
 * Problem:
 * Given an array of integers `nums` and an integer `target`, return the
 * indices of the two numbers such that they add up to `target`.
 * Exactly one solution exists, and the same element can't be used twice.
 *
 * Example: nums = [2,7,11,15], target = 9  ->  [0,1]
 *
 * Approach: One pass with a hash map (value -> index). For each number,
 * check if (target - number) was already seen.
 *
 * Time Complexity:  O(n)
 * Space Complexity: O(n)
 *
 * @param {number[]} nums
 * @param {number} target
 * @returns {number[]}
 */
function twoSum(nums, target) {
  const seen = new Map();
  for (let i = 0; i < nums.length; i++) {
    const need = target - nums[i];
    if (seen.has(need)) return [seen.get(need), i];
    seen.set(nums[i], i);
  }
  return [];
}

if (require.main === module) {
  console.log(twoSum([2, 7, 11, 15], 9)); // [0, 1]
  console.log(twoSum([3, 2, 4], 6)); // [1, 2]
}

module.exports = twoSum;
