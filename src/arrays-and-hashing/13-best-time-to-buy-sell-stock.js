/**
 * LeetCode 121 - Best Time to Buy and Sell Stock (Easy)
 *
 * Problem:
 * `prices[i]` is the price of a stock on day i. Choose one day to buy and a
 * later day to sell to maximize profit. Return the max profit (0 if none).
 *
 * Example: [7,1,5,3,6,4] -> 5  (buy at 1, sell at 6)
 *
 * Approach: Track the lowest price so far and the best profit if selling today.
 *
 * Time Complexity:  O(n)
 * Space Complexity: O(1)
 *
 * @param {number[]} prices
 * @returns {number}
 */
function maxProfit(prices) {
  let minPrice = Infinity;
  let best = 0;
  for (const p of prices) {
    minPrice = Math.min(minPrice, p);
    best = Math.max(best, p - minPrice);
  }
  return best;
}

if (require.main === module) {
  console.log(maxProfit([7, 1, 5, 3, 6, 4])); // 5
  console.log(maxProfit([7, 6, 4, 3, 1])); // 0
}

module.exports = maxProfit;
