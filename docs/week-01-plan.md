# Week 1 Plan: Tests and Tooling Foundation

**Goal:** make the 20 existing solutions verifiable, add CI, and document complexity for each topic.
**Pace:** 1.5–2 hours a day, 7 days, about 3 small commits a day (real work only, committed when it is done).

```mermaid
flowchart LR
    D1["Day 1<br/>Test helper + arrays"] --> D2["Day 2<br/>Stacks and queues tests"]
    D2 --> D3["Day 3<br/>Linked lists tests"]
    D3 --> D4["Day 4<br/>Sorting and two-pointer tests"]
    D4 --> D5["Day 5<br/>CI workflow"]
    D5 --> D6["Day 6<br/>Complexity cheat-sheets"]
    D6 --> D7["Day 7<br/>Review and polish"]
```

## Overview

| Day | Focus | Output | Commits |
|---:|---|---|---:|
| 1 | Test setup and arrays and hashing | `tests/` folder, 7 test files | 3 |
| 2 | Stacks and queues | 4 test files | 3 |
| 3 | Linked lists | 2 test files, list helpers | 3 |
| 4 | Sorting, searching, two pointers | 7 test files | 3 |
| 5 | Continuous integration | GitHub Actions workflow, badge | 3 |
| 6 | Complexity cheat-sheets | 5 updated notes in `docs/` | 3 |
| 7 | Review and polish | README refresh, cleanup | 2–3 |

## Day 1: Test setup and Arrays & Hashing
- [ ] Create `tests/` and update `package.json` so `npm test` runs `node --test`
  - Commit: `Add node test runner configuration`
- [ ] Write tests for Two Sum, Valid Anagram, Contains Duplicate
  - Commit: `Add tests for hashing problems`
- [ ] Write tests for Stock Profit, Product Except Self, Max Subarray, Rotate Array
  - Commit: `Add tests for array problems`
- Include edge cases: empty input, a single element, duplicates, negative numbers.

## Day 2: Stacks & Queues
- [ ] Tests for Valid Parentheses (balanced, nested, wrong order, empty string)
  - Commit: `Add valid parentheses tests`
- [ ] Tests for Min Stack and Queue Using Stacks (push, pop, peek, min)
  - Commit: `Add tests for stack and queue designs`
- [ ] Tests for Daily Temperatures
  - Commit: `Add daily temperatures tests`

## Day 3: Linked Lists
- [ ] Add `tests/helpers/list.js` (array to list, list to array)
  - Commit: `Add linked list test helpers`
- [ ] Tests for Reverse Linked List
  - Commit: `Add reverse linked list tests`
- [ ] Tests for Merge Two Sorted Lists (empty lists, uneven lengths)
  - Commit: `Add merge sorted lists tests`

## Day 4: Sorting, Searching, Two Pointers
- [ ] Binary Search tests (found, missing, first and last element)
  - Commit: `Add binary search tests`
- [ ] Merge sort, bubble sort and quick sort tests, compared against `Array.prototype.sort`
  - Commit: `Add sorting algorithm tests`
- [ ] Valid Palindrome, Move Zeroes, Longest Substring, Merge Intervals tests
  - Commit: `Add two-pointer and interval tests`

## Day 5: Continuous Integration
- [ ] Add `.github/workflows/ci.yml` (Node 18 and 20, runs `npm test`)
  - Commit: `Add GitHub Actions workflow`
- [ ] Add the build status badge to the README
  - Commit: `Add CI badge to README`
- [ ] Add `CONTRIBUTING.md` with the folder layout and the per-problem checklist
  - Commit: `Add contributing guide`

## Day 6: Complexity Cheat-Sheets
- [ ] Add a time/space table to each of the 5 notes in `docs/`
  - Commit per note, or grouped in 3 commits
- Each table: problem, approach, time, space, key idea.

## Day 7: Review and Polish
- [ ] Re-read every note, fix typos and naming
  - Commit: `Fix naming and typos in notes`
- [ ] Update `README.md` problem table and `PRACTICE-LOG.md`
  - Commit: `Update README and practice log`
- [ ] Update `ROADMAP.md`, tick completed items, prepare Week 2 (Trees)
  - Commit: `Update roadmap after week 1`

## Daily routine
1. Pull and run `npm test`; start from green.
2. Do the day's tasks, committing after each one.
3. Run `npm test` again before the last commit.
4. Push, then tick the checkboxes above.

## End-of-week checklist
- [ ] Every solution has a test
- [ ] CI is green
- [ ] Each topic note has a complexity table
- [ ] README and practice log are up to date
