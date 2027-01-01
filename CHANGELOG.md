# Changelog

All notable changes to this project are documented here.

## [Unreleased]

### Added

- Central `src/index.js` barrel export for all 20 solutions with export verification tests.
- MIT `LICENSE` file.
- ESLint (flat config) and Prettier setup with `lint`, `format`, and `format:check` scripts.
- Topic progress table and library usage examples in `README.md`.
- JSDoc `@param` and `@returns` type annotations across all 20 solutions.
- `CONTRIBUTING.md` along with GitHub issue and pull request templates.
- Command-line interface (`cli.js`) with `list` and per-problem commands, plus tests.
- Dark-theme visualizer scaffold (`site/`) with topic filter chips, algorithm picker, playback toolbar, and shared stage styles.
- Interactive sorting visualizer (`site/sorting.js`) with animated bar playback for Bubble, Merge, and Quick Sort, dataset presets/sizes, clickable progress scrubber, live speed slider, and step/comparison/write counters.

### Changed

- Guarded top-level example logs in all solution files with `require.main === module` so importing modules stays silent.
- Extended GitHub Actions CI to run ESLint and Prettier checks alongside unit tests and examples.

### Fixed

- Avoided `-0` output in `productExceptSelf` when multiplying zero by negative numbers.
- Replaced an unused `let` reassignment with `const` in `10-reverse-linked-list.js`.

## [0.1.0] - 2026-12-04

### Added

- 20 JavaScript algorithm and data-structure solutions organized under `src/` by topic.
- Unit test suite using Node's built-in `node:test` and `node:assert/strict` (25 tests across 5 topic suites).
- Topic study notes with Big-O complexity cheat-sheets in `docs/`.
- GitHub Actions CI workflow testing on Node 18, 20, and 22.
- `ROADMAP.md`, `PRACTICE-LOG.md`, and `docs/what-i-learned.md`.
