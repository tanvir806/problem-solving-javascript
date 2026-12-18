/**
 * LeetCode 20 - Valid Parentheses (Easy)
 *
 * Problem:
 * Given a string containing only '()[]{}', determine if the brackets are
 * closed in the correct order and by the correct type.
 *
 * Example: "()[]{}" -> true, "(]" -> false
 *
 * Approach: Stack. Push opening brackets; on a closing bracket, the top of
 * the stack must be its matching opener.
 *
 * Time Complexity:  O(n)
 * Space Complexity: O(n)
 *
 * @param {string} s
 * @returns {boolean}
 */
function isValid(s) {
  const pairs = { ")": "(", "]": "[", "}": "{" };
  const stack = [];
  for (const ch of s) {
    if (ch in pairs) {
      if (stack.pop() !== pairs[ch]) return false;
    } else {
      stack.push(ch);
    }
  }
  return stack.length === 0;
}

if (require.main === module) {
  console.log(isValid("()[]{}")); // true
  console.log(isValid("(]")); // false
}

module.exports = isValid;
