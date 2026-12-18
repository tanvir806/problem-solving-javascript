/**
 * LeetCode 3 - Longest Substring Without Repeating Characters (Medium)
 *
 * Problem:
 * Given a string `s`, return the length of the longest substring that has
 * no repeating characters.
 *
 * Example: "abcabcbb" -> 3 ("abc")
 *
 * Approach: Sliding window. A map stores the last index of each character;
 * when a repeat is found inside the window, move the left edge past it.
 *
 * Time Complexity:  O(n)
 * Space Complexity: O(min(n, alphabet size))
 *
 * @param {string} s
 * @returns {number}
 */
function lengthOfLongestSubstring(s) {
  const last = new Map();
  let left = 0;
  let best = 0;
  for (let right = 0; right < s.length; right++) {
    const c = s[right];
    if (last.has(c) && last.get(c) >= left) left = last.get(c) + 1;
    last.set(c, right);
    best = Math.max(best, right - left + 1);
  }
  return best;
}

if (require.main === module) {
  console.log(lengthOfLongestSubstring("abcabcbb")); // 3
  console.log(lengthOfLongestSubstring("bbbbb")); // 1
  console.log(lengthOfLongestSubstring("pwwkew")); // 3
}

module.exports = lengthOfLongestSubstring;
