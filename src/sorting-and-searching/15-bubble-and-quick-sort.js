/**
 * Classic Algorithms - Bubble Sort and Quick Sort
 *
 * Problem:
 * Sort an array of numbers in ascending order. Two approaches are compared.
 *
 * Bubble Sort:
 *   Repeatedly swap adjacent out-of-order elements; stop early if a full pass
 *   makes no swap.
 *   Time: O(n^2) worst/average, O(n) best (already sorted)
 *   Space: O(1)
 *
 * Quick Sort:
 *   Pick a pivot, partition into smaller/larger, recurse on both sides.
 *   Time: O(n log n) average, O(n^2) worst (bad pivots)
 *   Space: O(log n) recursion on average (this version uses O(n) for clarity)
 */
/**
 * @param {number[]} input
 * @returns {number[]}
 */
function bubbleSort(input) {
  const arr = [...input];
  for (let i = 0; i < arr.length - 1; i++) {
    let swapped = false;
    for (let j = 0; j < arr.length - 1 - i; j++) {
      if (arr[j] > arr[j + 1]) {
        [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
        swapped = true;
      }
    }
    if (!swapped) break;
  }
  return arr;
}

/**
 * @param {number[]} arr
 * @returns {number[]}
 */
function quickSort(arr) {
  if (arr.length <= 1) return arr;
  const pivot = arr[Math.floor(arr.length / 2)];
  const less = arr.filter((x) => x < pivot);
  const equal = arr.filter((x) => x === pivot);
  const greater = arr.filter((x) => x > pivot);
  return [...quickSort(less), ...equal, ...quickSort(greater)];
}

if (require.main === module) {
  const data = [64, 34, 25, 12, 22, 11, 90];
  console.log(bubbleSort(data)); // [11,12,22,25,34,64,90]
  console.log(quickSort(data)); // [11,12,22,25,34,64,90]
}

module.exports = { bubbleSort, quickSort };
