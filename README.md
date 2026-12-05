# JavaScript Problem Solving

[![CI](https://github.com/tanvir806/problem-solving-javascript/actions/workflows/ci.yml/badge.svg)](https://github.com/tanvir806/problem-solving-javascript/actions/workflows/ci.yml) ![Node](https://img.shields.io/badge/node-%3E%3D18-3c873a?logo=node.js&logoColor=white) ![License](https://img.shields.io/badge/license-MIT-blue)

Twenty classic data-structure and algorithm problems solved in plain JavaScript, grouped by topic. Every file states the problem, the approach, a couple of runnable examples, and the time/space complexity.

## Structure

```text
src/
  arrays-and-hashing/
  two-pointers-and-sliding-window/
  stacks-and-queues/
  linked-lists/
  sorting-and-searching/
docs/            topic notes (patterns and takeaways)
run-all.js       runs every solution
PRACTICE-LOG.md  topic-wise study log
```

## Run

```bash
node src/arrays-and-hashing/01-two-sum.js
npm test            # or: node run-all.js
```

Requires Node.js 16+. No dependencies.

## Problems

|   # | Problem                                                 | Topic                         | Solution                                                                                                                   |
| --: | ------------------------------------------------------- | ----------------------------- | -------------------------------------------------------------------------------------------------------------------------- |
|   1 | Two Sum (Easy)                                          | Arrays & Hashing              | [01-two-sum.js](src/arrays-and-hashing/01-two-sum.js)                                                                      |
|   2 | Binary Search (Easy)                                    | Sorting & Searching           | [02-binary-search.js](src/sorting-and-searching/02-binary-search.js)                                                       |
|   3 | Valid Palindrome (Easy)                                 | Two Pointers & Sliding Window | [03-valid-palindrome.js](src/two-pointers-and-sliding-window/03-valid-palindrome.js)                                       |
|   4 | Valid Parentheses (Easy)                                | Stacks & Queues               | [04-valid-parentheses.js](src/stacks-and-queues/04-valid-parentheses.js)                                                   |
|   5 | Classic Algorithm - Merge Sort                          | Sorting & Searching           | [05-merge-sort.js](src/sorting-and-searching/05-merge-sort.js)                                                             |
|   6 | Maximum Subarray (Medium)                               | Arrays & Hashing              | [06-maximum-subarray.js](src/arrays-and-hashing/06-maximum-subarray.js)                                                    |
|   7 | Min Stack (Medium)                                      | Stacks & Queues               | [07-min-stack.js](src/stacks-and-queues/07-min-stack.js)                                                                   |
|   8 | Implement Queue using Stacks (Easy)                     | Stacks & Queues               | [08-queue-using-stacks.js](src/stacks-and-queues/08-queue-using-stacks.js)                                                 |
|   9 | Rotate Array (Medium)                                   | Arrays & Hashing              | [09-rotate-array.js](src/arrays-and-hashing/09-rotate-array.js)                                                            |
|  10 | Reverse Linked List (Easy)                              | Linked Lists                  | [10-reverse-linked-list.js](src/linked-lists/10-reverse-linked-list.js)                                                    |
|  11 | Valid Anagram (Easy)                                    | Arrays & Hashing              | [11-valid-anagram.js](src/arrays-and-hashing/11-valid-anagram.js)                                                          |
|  12 | Contains Duplicate (Easy)                               | Arrays & Hashing              | [12-contains-duplicate.js](src/arrays-and-hashing/12-contains-duplicate.js)                                                |
|  13 | Best Time to Buy and Sell Stock (Easy)                  | Arrays & Hashing              | [13-best-time-to-buy-sell-stock.js](src/arrays-and-hashing/13-best-time-to-buy-sell-stock.js)                              |
|  14 | Move Zeroes (Easy)                                      | Two Pointers & Sliding Window | [14-move-zeroes.js](src/two-pointers-and-sliding-window/14-move-zeroes.js)                                                 |
|  15 | Classic Algorithms - Bubble Sort and Quick Sort         | Sorting & Searching           | [15-bubble-and-quick-sort.js](src/sorting-and-searching/15-bubble-and-quick-sort.js)                                       |
|  16 | Merge Two Sorted Lists (Easy)                           | Linked Lists                  | [16-merge-two-sorted-lists.js](src/linked-lists/16-merge-two-sorted-lists.js)                                              |
|  17 | Product of Array Except Self (Medium)                   | Arrays & Hashing              | [17-product-of-array-except-self.js](src/arrays-and-hashing/17-product-of-array-except-self.js)                            |
|  18 | Daily Temperatures (Medium)                             | Stacks & Queues               | [18-daily-temperatures.js](src/stacks-and-queues/18-daily-temperatures.js)                                                 |
|  19 | Longest Substring Without Repeating Characters (Medium) | Two Pointers & Sliding Window | [19-longest-substring-without-repeating.js](src/two-pointers-and-sliding-window/19-longest-substring-without-repeating.js) |
|  20 | Merge Intervals (Medium)                                | Sorting & Searching           | [20-merge-intervals.js](src/sorting-and-searching/20-merge-intervals.js)                                                   |

## Notes

- [Arrays and Hashing](docs/arrays-and-hashing.md)
- [Stacks and Queues](docs/stacks-and-queues.md)
- [Linked Lists](docs/linked-lists.md)
- [Sorting and Searching](docs/sorting-and-searching.md)
- [Two Pointers and Sliding Window](docs/two-pointers-and-sliding-window.md)

- [What I Learned](docs/what-i-learned.md)
