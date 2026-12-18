/**
 * LeetCode 155 - Min Stack (Medium)
 *
 * Problem:
 * Design a stack supporting push, pop, top and getMin, each in O(1).
 *
 * Approach: Keep a second stack that stores the minimum so far at each
 * level of the main stack.
 *
 * Time Complexity:  O(1) per operation
 * Space Complexity: O(n)
 */
class MinStack {
  constructor() {
    this.stack = [];
    this.mins = [];
  }

  /** @param {number} val */
  push(val) {
    this.stack.push(val);
    const m = this.mins.length ? Math.min(val, this.mins[this.mins.length - 1]) : val;
    this.mins.push(m);
  }

  pop() {
    this.mins.pop();
    return this.stack.pop();
  }

  /** @returns {number} */
  top() {
    return this.stack[this.stack.length - 1];
  }

  /** @returns {number} */
  getMin() {
    return this.mins[this.mins.length - 1];
  }
}

if (require.main === module) {
  const s = new MinStack();
  s.push(-2);
  s.push(0);
  s.push(-3);
  console.log(s.getMin()); // -3
  s.pop();
  console.log(s.top()); // 0
  console.log(s.getMin()); // -2
}

module.exports = MinStack;
