/**
 * LeetCode 232 - Implement Queue using Stacks (Easy)
 *
 * Problem:
 * Implement a FIFO queue (push, pop, peek, empty) using only two stacks.
 *
 * Approach: `inStack` receives pushes. When we need to pop/peek and
 * `outStack` is empty, move everything over, which reverses the order.
 *
 * Time Complexity:  push O(1); pop/peek amortized O(1)
 * Space Complexity: O(n)
 */
class MyQueue {
  constructor() {
    this.inStack = [];
    this.outStack = [];
  }

  /** @param {number} x */
  push(x) {
    this.inStack.push(x);
  }

  _shift() {
    if (!this.outStack.length) {
      while (this.inStack.length) this.outStack.push(this.inStack.pop());
    }
  }

  /** @returns {number} */
  pop() {
    this._shift();
    return this.outStack.pop();
  }

  /** @returns {number} */
  peek() {
    this._shift();
    return this.outStack[this.outStack.length - 1];
  }

  /** @returns {boolean} */
  empty() {
    return !this.inStack.length && !this.outStack.length;
  }
}

if (require.main === module) {
  const q = new MyQueue();
  q.push(1);
  q.push(2);
  console.log(q.peek()); // 1
  console.log(q.pop()); // 1
  console.log(q.empty()); // false
}

module.exports = MyQueue;
