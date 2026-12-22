# JavaScript Problem Solving

[![CI](https://github.com/tanvir806/problem-solving-javascript/actions/workflows/ci.yml/badge.svg)](https://github.com/tanvir806/problem-solving-javascript/actions/workflows/ci.yml) ![Node](https://img.shields.io/badge/node-%3E%3D18-3c873a?logo=node.js&logoColor=white) ![License](https://img.shields.io/badge/license-MIT-blue)

A growing collection of classic data-structure and algorithm solutions in plain JavaScript, grouped by topic with unit tests, complexity notes, and CI checks.

## Topic Progress

| Topic                              | Solved | Status     | Notes                                                                         |
| ---------------------------------- | -----: | ---------- | ----------------------------------------------------------------------------- |
| Arrays & Hashing                   |      7 | ✅ Done    | [arrays-and-hashing.md](docs/arrays-and-hashing.md)                           |
| Two Pointers & Sliding Window      |      3 | ✅ Done    | [two-pointers-and-sliding-window.md](docs/two-pointers-and-sliding-window.md) |
| Stacks & Queues                    |      4 | ✅ Done    | [stacks-and-queues.md](docs/stacks-and-queues.md)                             |
| Linked Lists                       |      2 | ✅ Done    | [linked-lists.md](docs/linked-lists.md)                                       |
| Sorting & Searching                |      4 | ✅ Done    | [sorting-and-searching.md](docs/sorting-and-searching.md)                     |
| Trees                              |      0 | 🔜 Planned | See [ROADMAP.md](ROADMAP.md)                                                  |
| Graphs                             |      0 | 🔜 Planned | See [ROADMAP.md](ROADMAP.md)                                                  |
| Dynamic Programming & Backtracking |      0 | 🔜 Planned | See [ROADMAP.md](ROADMAP.md)                                                  |

## Usage

Import any solution directly from `src/index.js`:

```js
const { twoSum, mergeSort, MinStack } = require("./src");

twoSum([2, 7, 11, 15], 9); // [0, 1]
mergeSort([5, 2, 4, 1, 3]); // [1, 2, 3, 4, 5]

const stack = new MinStack();
stack.push(3);
stack.push(1);
stack.getMin(); // 1
```

## Command Line

Try any solution without writing code:

```bash
node cli.js list
node cli.js two-sum "[2,7,11,15]" 9      # [0,1]
node cli.js merge-sort "[5,2,4,1,3]"     # [1,2,3,4,5]
node cli.js is-palindrome racecar        # true
```

## Run & Develop

```bash
npm install
npm test              # run unit tests (node --test)
npm run examples      # run every solution file's built-in examples
npm run lint          # check code with ESLint
npm run format:check  # verify formatting with Prettier
```

Requires Node.js 18+. Solutions have zero runtime dependencies (ESLint and Prettier are dev-only).

## Structure

```text
src/
  index.js                         barrel exports for all solutions
  arrays-and-hashing/
  two-pointers-and-sliding-window/
  stacks-and-queues/
  linked-lists/
  sorting-and-searching/
tests/                             unit tests (node:test + node:assert)
site/                              interactive dark-theme visualizer UI
docs/                              topic notes, complexity tables, takeaways
cli.js                             command-line runner for individual problems
run-all.js                         runs every solution's example block
PRACTICE-LOG.md                    topic-wise study log
ROADMAP.md                         upcoming topics and milestones
CHANGELOG.md                       project history by milestone
```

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

## Docs & Links

- [What I Learned](docs/what-i-learned.md)
- [Practice Log](PRACTICE-LOG.md)
- [Roadmap](ROADMAP.md)
- [Contributing](CONTRIBUTING.md)
- [Changelog](CHANGELOG.md)
