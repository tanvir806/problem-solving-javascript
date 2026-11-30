# Roadmap: 4 Weeks (about 20 sessions)

**Project direction:** turn this collection into a tested JavaScript algorithms toolkit with a small interactive visualizer, published on GitHub Pages.

**Flexible pace:** sessions are numbered S1 to S20, not tied to calendar days. Take breaks when needed (exams, etc.) and continue with the next unchecked session. Each session takes about 1.5–2 hours and produces 2–4 small commits.

**How we work:** say "next" and the next unchecked session gets done: code, tests, commits. Commits use the real date they are made.

## Week 1: Tests and Tooling
- [ ] S1 Test runner setup, tests for hashing and array problems
- [ ] S2 Tests for stacks, queues and linked lists
- [ ] S3 Tests for sorting, searching and two pointers
- [ ] S4 GitHub Actions CI, README badge, complexity cheat-sheets

## Week 2: Structure and Quality
- [ ] S5 `src/index.js` exports, ESLint and Prettier
- [ ] S6 JSDoc types, `CONTRIBUTING.md`, issue templates
- [ ] S7 CLI (`node cli.js two-sum "[2,7,11,15]" 9`) with tests
- [ ] S8 Trees: node class, traversals, depth, invert

## Week 3: New Topics
- [ ] S9 Trees: level-order, validate BST, lowest common ancestor, tests and notes
- [ ] S10 Graphs: BFS, DFS, connected components
- [ ] S11 Graphs: number of islands, course schedule, tests and notes
- [ ] S12 Dynamic programming: climbing stairs, house robber, coin change
- [ ] S13 Dynamic programming: LIS, LCS, tests and notes
- [ ] S14 Backtracking: subsets, permutations, tests

## Week 4: Visualizer and Release
- [ ] S15 `site/` scaffold, layout and styling
- [ ] S16 Sorting visualizer (bubble, merge, quick)
- [ ] S17 Binary search and BFS/DFS visualizers
- [ ] S18 Deploy to GitHub Pages with Actions
- [ ] S19 Screenshots, README polish, docs index
- [ ] S20 Final review, tag `v1.0.0`, release notes

## Per-session routine
1. Run `npm test` (start green).
2. Do the session's tasks, one commit per task.
3. Run tests and lint before the last commit.
4. Push, then tick the box above.
