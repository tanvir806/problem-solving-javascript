# Contributing

Thanks for taking an interest in this repository. Follow the guidelines below when adding a solution, improving documentation, or fixing a bug.

## Setup

```bash
git clone https://github.com/tanvir806/problem-solving-javascript.git
cd problem-solving-javascript
npm install
npm test
```

Requires Node.js 18+.

## Folder layout

- `src/<topic>/` — solution files, named `NN-problem-name.js`
- `src/index.js` — central export for every solution
- `tests/` — unit tests using `node:test` and `node:assert/strict`
- `docs/` — topic notes and complexity tables

## Checklist for adding a problem

1. Place the file under the matching topic folder in `src/`.
2. Include a top JSDoc block with the problem summary, approach, time/space complexity, and `@param` / `@returns` types.
3. Wrap standalone `console.log` examples inside `if (require.main === module) { ... }`.
4. Export the function or class from `src/index.js`.
5. Add unit tests covering normal cases and edge cases (empty input, single element, duplicates, negatives).
6. Update `README.md` (topic count and problem table) and the matching note in `docs/`.

## Before opening a pull request

Run all checks locally:

```bash
npm run lint
npm run format:check
npm test
npm run examples
```

Keep commits small and descriptive (for example, `Add binary tree level-order traversal`).
