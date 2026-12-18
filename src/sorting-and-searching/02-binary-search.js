/**
 * LeetCode 704 - Binary Search (Easy)
 *
 * Problem:
 * Given a sorted (ascending) array `nums` and a `target`, return the index
 * of target, or -1 if it does not exist. Must run in O(log n).
 *
 * Example: nums = [-1,0,3,5,9,12], target = 9  ->  4
 *
 * Approach: Keep two pointers (lo, hi) and halve the search space each step.
 *
 * Time Complexity:  O(log n)
 * Space Complexity: O(1)
 *
 * @param {number[]} nums
 * @param {number} target
 * @returns {number}
 */
function search(nums, target) {
  let lo = 0;
  let hi = nums.length - 1;
  while (lo <= hi) {
    const mid = lo + Math.floor((hi - lo) / 2);
    if (nums[mid] === target) return mid;
    if (nums[mid] < target) lo = mid + 1;
    else hi = mid - 1;
  }
  return -1;
}

if (require.main === module) {
  console.log(search([-1, 0, 3, 5, 9, 12], 9)); // 4
  console.log(search([-1, 0, 3, 5, 9, 12], 2)); // -1
}

module.exports = search;
