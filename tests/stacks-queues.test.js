const test = require("node:test");
const assert = require("node:assert/strict");

const isValid = require("../src/stacks-and-queues/04-valid-parentheses");
const MinStack = require("../src/stacks-and-queues/07-min-stack");
const MyQueue = require("../src/stacks-and-queues/08-queue-using-stacks");
const dailyTemperatures = require("../src/stacks-and-queues/18-daily-temperatures");

test("valid parentheses accepts balanced and nested brackets", () => {
  assert.equal(isValid("()[]{}"), true);
  assert.equal(isValid("{[()]}"), true);
  assert.equal(isValid(""), true);
});

test("valid parentheses rejects mismatched or unclosed brackets", () => {
  assert.equal(isValid("(]"), false);
  assert.equal(isValid("([)]"), false);
  assert.equal(isValid("(("), false);
  assert.equal(isValid("]"), false);
});

test("min stack keeps track of the minimum after pops", () => {
  const s = new MinStack();
  s.push(5);
  s.push(2);
  s.push(7);
  s.push(2);
  assert.equal(s.getMin(), 2);
  s.pop();
  assert.equal(s.getMin(), 2);
  s.pop();
  assert.equal(s.getMin(), 2);
  s.pop();
  assert.equal(s.top(), 5);
  assert.equal(s.getMin(), 5);
});

test("queue built from two stacks is first in, first out", () => {
  const q = new MyQueue();
  assert.equal(q.empty(), true);
  q.push(1);
  q.push(2);
  assert.equal(q.peek(), 1);
  assert.equal(q.pop(), 1);
  q.push(3);
  assert.equal(q.pop(), 2);
  assert.equal(q.pop(), 3);
  assert.equal(q.empty(), true);
});

test("daily temperatures counts days until a warmer one", () => {
  assert.deepEqual(dailyTemperatures([73, 74, 75, 71, 69, 72, 76, 73]), [1, 1, 4, 2, 1, 1, 0, 0]);
  assert.deepEqual(dailyTemperatures([30, 40, 50, 60]), [1, 1, 1, 0]);
  assert.deepEqual(dailyTemperatures([60, 50, 40]), [0, 0, 0]);
  assert.deepEqual(dailyTemperatures([]), []);
});
