/**
 * LeetCode 283 - Move Zeroes (Easy)
 *
 * Problem:
 * Move all 0s in `nums` to the end while keeping the relative order of the
 * non-zero elements. Do it in place.
 *
 * Example: [0,1,0,3,12] -> [1,3,12,0,0]
 *
 * Approach: Two pointers. `write` marks where the next non-zero goes.
 *
 * Time Complexity:  O(n)
 * Space Complexity: O(1)
 *
 * @param {number[]} nums
 * @returns {number[]}
 */
function moveZeroes(nums) {
  let write = 0;
  for (let read = 0; read < nums.length; read++) {
    if (nums[read] !== 0) {
      [nums[write], nums[read]] = [nums[read], nums[write]];
      write++;
    }
  }
  return nums;
}

if (require.main === module) {
  console.log(moveZeroes([0, 1, 0, 3, 12])); // [1,3,12,0,0]
}

module.exports = moveZeroes;
