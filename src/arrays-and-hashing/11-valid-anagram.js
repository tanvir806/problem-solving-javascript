/**
 * LeetCode 242 - Valid Anagram (Easy)
 *
 * Problem:
 * Given two strings `s` and `t`, return true if `t` is an anagram of `s`
 * (same letters with the same counts, in any order).
 *
 * Example: s = "anagram", t = "nagaram"  ->  true
 *
 * Approach: Count characters of `s` in a map, then decrement while walking `t`.
 *
 * Time Complexity:  O(n)
 * Space Complexity: O(k), k = number of distinct characters (O(1) for a-z)
 *
 * @param {string} s
 * @param {string} t
 * @returns {boolean}
 */
function isAnagram(s, t) {
  if (s.length !== t.length) return false;
  const count = new Map();
  for (const c of s) count.set(c, (count.get(c) || 0) + 1);
  for (const c of t) {
    if (!count.get(c)) return false;
    count.set(c, count.get(c) - 1);
  }
  return true;
}

if (require.main === module) {
  console.log(isAnagram("anagram", "nagaram")); // true
  console.log(isAnagram("rat", "car")); // false
}

module.exports = isAnagram;
