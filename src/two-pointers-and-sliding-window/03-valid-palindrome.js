/**
 * LeetCode 125 - Valid Palindrome (Easy)
 *
 * Problem:
 * A phrase is a palindrome if, after lowercasing and removing all
 * non-alphanumeric characters, it reads the same forward and backward.
 * Return true if string `s` is a palindrome.
 *
 * Example: "A man, a plan, a canal: Panama"  ->  true
 *
 * Approach: Two pointers from both ends, skipping non-alphanumerics.
 *
 * Time Complexity:  O(n)
 * Space Complexity: O(1)
 *
 * @param {string} s
 * @returns {boolean}
 */
function isPalindrome(s) {
  const isAlnum = (c) => /[a-z0-9]/i.test(c);
  let l = 0;
  let r = s.length - 1;
  while (l < r) {
    while (l < r && !isAlnum(s[l])) l++;
    while (l < r && !isAlnum(s[r])) r--;
    if (s[l].toLowerCase() !== s[r].toLowerCase()) return false;
    l++;
    r--;
  }
  return true;
}

if (require.main === module) {
  console.log(isPalindrome("A man, a plan, a canal: Panama")); // true
  console.log(isPalindrome("race a car")); // false
}

module.exports = isPalindrome;
