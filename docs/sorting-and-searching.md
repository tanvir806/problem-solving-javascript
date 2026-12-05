# Sorting and Searching — Practice Notes

## Main ideas

- Binary search works on sorted data and halves the search range each step.
- Merge sort divides the input, sorts both halves, and merges them: O(n log n) time.
- Bubble sort repeatedly swaps adjacent out-of-order values and is mainly useful for learning.
- Quick sort partitions around a pivot; its average time is O(n log n), while the worst case can be O(n²).
- Sorting intervals by start position makes overlap checks easier.

## Related solutions

- Binary Search
- Merge Sort
- Bubble Sort and Quick Sort
- Merge Intervals

## Complexity cheat-sheet

| Problem         | Approach                 | Time                             | Space            |
| --------------- | ------------------------ | -------------------------------- | ---------------- |
| Binary Search   | Halve the search range   | O(log n)                         | O(1)             |
| Merge Sort      | Divide and conquer       | O(n log n)                       | O(n)             |
| Bubble Sort     | Repeated adjacent swaps  | O(n^2)                           | O(1)             |
| Quick Sort      | Partition around a pivot | O(n log n) average, O(n^2) worst | O(log n) average |
| Merge Intervals | Sort, then merge         | O(n log n)                       | O(n)             |
