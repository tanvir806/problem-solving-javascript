/**
 * LeetCode 53 - Maximum Subarray (Medium)
 *
 * Problem:
 * Given an integer array `nums`, find the contiguous subarray with the
 * largest sum and return that sum.
 *
 * Example: [-2,1,-3,4,-1,2,1,-5,4] -> 6  (subarray [4,-1,2,1])
 *
 * Approach: Kadane's algorithm. At each element, either extend the current
 * subarray or start fresh.
 *
 * Time Complexity:  O(n)
 * Space Complexity: O(1)
 *
 * @param {number[]} nums
 * @returns {number}
 */
function maxSubArray(nums) {
  let best = nums[0];
  let cur = nums[0];
  for (let i = 1; i < nums.length; i++) {
    cur = Math.max(nums[i], cur + nums[i]);
    best = Math.max(best, cur);
  }
  return best;
}

if (require.main === module) {
  console.log(maxSubArray([-2, 1, -3, 4, -1, 2, 1, -5, 4])); // 6
  console.log(maxSubArray([1])); // 1
}

module.exports = maxSubArray;
