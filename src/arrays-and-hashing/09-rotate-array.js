/**
 * LeetCode 189 - Rotate Array (Medium)
 *
 * Problem:
 * Rotate array `nums` to the right by `k` steps, in place.
 *
 * Example: [1,2,3,4,5,6,7], k = 3 -> [5,6,7,1,2,3,4]
 *
 * Approach: Reverse the whole array, then reverse the first k elements,
 * then reverse the rest.
 *
 * Time Complexity:  O(n)
 * Space Complexity: O(1)
 *
 * @param {number[]} nums
 * @param {number} k
 * @returns {number[]}
 */
function rotate(nums, k) {
  const n = nums.length;
  k %= n;
  const reverse = (l, r) => {
    while (l < r) {
      [nums[l], nums[r]] = [nums[r], nums[l]];
      l++;
      r--;
    }
  };
  reverse(0, n - 1);
  reverse(0, k - 1);
  reverse(k, n - 1);
  return nums;
}

if (require.main === module) {
  console.log(rotate([1, 2, 3, 4, 5, 6, 7], 3)); // [5,6,7,1,2,3,4]
}

module.exports = rotate;
