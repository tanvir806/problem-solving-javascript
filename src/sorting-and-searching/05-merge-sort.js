/**
 * Classic Algorithm - Merge Sort
 *
 * Problem:
 * Sort an array of numbers in ascending order using divide and conquer.
 *
 * Example: [5,2,4,7,1,3,2,6] -> [1,2,2,3,4,5,6,7]
 *
 * Approach: Split in half, sort each half recursively, merge the sorted
 * halves. Stable sort.
 *
 * Time Complexity:  O(n log n) in best, average and worst case
 * Space Complexity: O(n)
 *
 * @param {number[]} arr
 * @returns {number[]}
 */
function mergeSort(arr) {
  if (arr.length <= 1) return arr;
  const mid = Math.floor(arr.length / 2);
  return merge(mergeSort(arr.slice(0, mid)), mergeSort(arr.slice(mid)));
}

function merge(a, b) {
  const out = [];
  let i = 0;
  let j = 0;
  while (i < a.length && j < b.length) {
    out.push(a[i] <= b[j] ? a[i++] : b[j++]);
  }
  return out.concat(a.slice(i), b.slice(j));
}

if (require.main === module) {
  console.log(mergeSort([5, 2, 4, 7, 1, 3, 2, 6]));
}

module.exports = mergeSort;
