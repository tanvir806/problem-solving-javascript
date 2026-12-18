/**
 * LeetCode 56 - Merge Intervals (Medium)
 *
 * Problem:
 * Given an array of intervals [start, end], merge all overlapping intervals
 * and return the non-overlapping result.
 *
 * Example: [[1,3],[2,6],[8,10],[15,18]] -> [[1,6],[8,10],[15,18]]
 *
 * Approach: Sort by start, then extend the last merged interval whenever the
 * next one overlaps with it.
 *
 * Time Complexity:  O(n log n) (dominated by sorting)
 * Space Complexity: O(n)
 *
 * @param {number[][]} intervals
 * @returns {number[][]}
 */
function merge(intervals) {
  if (!intervals.length) return [];
  const sorted = [...intervals].sort((a, b) => a[0] - b[0]);
  const result = [[...sorted[0]]];
  for (let i = 1; i < sorted.length; i++) {
    const last = result[result.length - 1];
    const [start, end] = sorted[i];
    if (start <= last[1]) last[1] = Math.max(last[1], end);
    else result.push([start, end]);
  }
  return result;
}

if (require.main === module) {
  console.log(
    merge([
      [1, 3],
      [2, 6],
      [8, 10],
      [15, 18],
    ])
  ); // [[1,6],[8,10],[15,18]]
}

module.exports = merge;
