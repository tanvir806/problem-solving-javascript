# Roadmap

**Project direction:** turn this collection into a tested JavaScript algorithms toolkit with a small interactive visualizer, published on GitHub Pages.

**Flexible pace:** sessions are numbered S1 to S23, not tied to calendar days. Take breaks when needed and continue with the next unchecked session. Each session takes about 1.5–2 hours and produces 2–4 small commits.

**How we work:** say "next" and the next unchecked session gets done: code, tests, commits. Commits use the real date they are made.

## Week 1: Tests and Tooling

- [x] S1 Test runner setup, tests for hashing and array problems
- [x] S2 Tests for stacks, queues and linked lists
- [x] S3 Tests for sorting, searching and two pointers
- [x] S4 GitHub Actions CI, README badge, complexity cheat-sheets

## Week 2: Structure and Quality

- [x] S5 `src/index.js` exports, ESLint and Prettier
- [x] S6 JSDoc types, `CONTRIBUTING.md`, issue templates
- [x] S7 CLI

## Visualizer

- [x] S8 `site/` scaffold: dark theme layout, header, algorithm picker, shared styles
- [ ] S9 Sorting visualizer: animated bars for bubble, merge and quick sort, speed slider, step counter
- [ ] S10 Binary search visualizer: highlighted low, mid and high pointers with step-by-step explanation
- [ ] S11 Stack and queue visualizer: push, pop and valid-parentheses walkthrough
- [ ] S12 Deploy to GitHub Pages with Actions, add the live demo link to README and the repo About section
- [ ] S13 README screenshots or GIF, visual polish, mobile layout check

## New Topics

- [ ] S14 Trees: node class, traversals, depth, invert
- [ ] S15 Trees: level-order, validate BST, lowest common ancestor, tests and notes
- [ ] S16 Graphs: BFS, DFS, connected components
- [ ] S17 Graphs: number of islands, course schedule, tests and notes
- [ ] S18 Dynamic programming: climbing stairs, house robber, coin change
- [ ] S19 Dynamic programming: LIS, LCS, tests and notes
- [ ] S20 Backtracking: subsets, permutations, tests

## Extend and Release

- [ ] S21 Graph traversal visualizer (BFS/DFS on a grid) and tree traversal visualizer
- [ ] S22 Update CLI, README tables, docs and `what-i-learned.md` for the new topics
- [ ] S23 Final review, tag `v1.0.0`, release notes, repo About and topics

## Per-session routine

1. Run `npm test` (start green).
2. Do the session's tasks, one commit per task.
3. Run tests and lint before the last commit.
4. Push, then tick the box above.
