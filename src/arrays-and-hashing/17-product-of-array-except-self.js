/**
 * LeetCode 238 - Product of Array Except Self (Medium)
 *
 * Problem:
 * Return an array `answer` where answer[i] is the product of every element of
 * `nums` except nums[i]. Do not use division; run in O(n).
 *
 * Example: [1,2,3,4] -> [24,12,8,6]
 *
 * Approach: First pass stores the product of everything to the left of i.
 * Second pass multiplies by the product of everything to the right.
 *
 * Time Complexity:  O(n)
 * Space Complexity: O(1) extra (output array not counted)
 *
 * @param {number[]} nums
 * @returns {number[]}
 */
function productExceptSelf(nums) {
  const n = nums.length;
  const out = new Array(n).fill(1);

  let left = 1;
  for (let i = 0; i < n; i++) {
    out[i] = left;
    left *= nums[i];
  }

  let right = 1;
  for (let i = n - 1; i >= 0; i--) {
    out[i] *= right;
    right *= nums[i];
  }
  // `+ 0` turns a possible -0 (zero times a negative) into plain 0.
  return out.map((v) => v + 0);
}

if (require.main === module) {
  console.log(productExceptSelf([1, 2, 3, 4])); // [24,12,8,6]
}

module.exports = productExceptSelf;
