const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { ALGORITHMS, SPEED_LABELS, SPEED_DELAYS, randomBars } = require("../site/app");

test("visualizer catalog entries point to real solution files", () => {
  assert.ok(ALGORITHMS.length >= 6);
  const root = path.join(__dirname, "..");

  for (const algo of ALGORITHMS) {
    assert.ok(algo.id && algo.title && algo.category);
    assert.ok(algo.complexity.best && algo.complexity.avg && algo.complexity.worst);
    const target = path.join(root, algo.sourcePath);
    assert.ok(fs.existsSync(target), `missing sourcePath for ${algo.id}: ${algo.sourcePath}`);
  }
});

test("randomBars generates bounded numeric samples", () => {
  const sample = randomBars(10);
  assert.equal(sample.length, 10);
  for (const value of sample) {
    assert.equal(typeof value, "number");
    assert.ok(value >= 12 && value <= 96);
  }
  assert.equal(SPEED_LABELS[3], "1.0x");
  assert.ok(SPEED_DELAYS[1] > SPEED_DELAYS[3] && SPEED_DELAYS[3] > SPEED_DELAYS[5]);
});
