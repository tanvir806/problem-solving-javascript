/**
 * LeetCode 739 - Daily Temperatures (Medium)
 *
 * Problem:
 * For each day, return how many days you must wait for a warmer temperature.
 * If there is none, use 0.
 *
 * Example: [73,74,75,71,69,72,76,73] -> [1,1,4,2,1,1,0,0]
 *
 * Approach: Monotonic decreasing stack of indices. When a warmer day appears,
 * pop colder days and record the distance.
 *
 * Time Complexity:  O(n) (each index is pushed and popped once)
 * Space Complexity: O(n)
 *
 * @param {number[]} temps
 * @returns {number[]}
 */
function dailyTemperatures(temps) {
  const answer = new Array(temps.length).fill(0);
  const stack = [];
  for (let i = 0; i < temps.length; i++) {
    while (stack.length && temps[i] > temps[stack[stack.length - 1]]) {
      const j = stack.pop();
      answer[j] = i - j;
    }
    stack.push(i);
  }
  return answer;
}

if (require.main === module) {
  console.log(dailyTemperatures([73, 74, 75, 71, 69, 72, 76, 73]));
}

module.exports = dailyTemperatures;
