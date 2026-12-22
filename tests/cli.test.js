const test = require("node:test");
const assert = require("node:assert/strict");
const { run, commands } = require("../cli");

test("runs numeric and array arguments", () => {
  assert.deepEqual(run(["two-sum", "[2,7,11,15]", "9"]), { code: 0, output: "[0,1]" });
  assert.deepEqual(run(["merge-sort", "[5,2,4,1,3]"]), { code: 0, output: "[1,2,3,4,5]" });
  assert.deepEqual(run(["binary-search", "[-1,0,3,5,9,12]", "9"]), { code: 0, output: "4" });
});

test("accepts plain text for string arguments", () => {
  assert.deepEqual(run(["is-palindrome", "racecar"]), { code: 0, output: "true" });
  assert.deepEqual(run(["is-anagram", "listen", "silent"]), { code: 0, output: "true" });
  assert.deepEqual(run(["is-valid", "([)]"]), { code: 0, output: "false" });
});

test("linked list commands take plain arrays", () => {
  assert.deepEqual(run(["reverse-list", "[1,2,3]"]), { code: 0, output: "[3,2,1]" });
  assert.deepEqual(run(["merge-lists", "[1,2,4]", "[1,3,4]"]), {
    code: 0,
    output: "[1,1,2,3,4,4]",
  });
});

test("unknown commands return a non-zero code", () => {
  const result = run(["nope"]);
  assert.equal(result.code, 1);
  assert.match(result.output, /Unknown command: nope/);
});

test("help and list describe the available commands", () => {
  assert.match(run([]).output, /Usage:/);
  const listing = run(["list"]).output;
  for (const name of Object.keys(commands)) assert.ok(listing.includes(name), name);
});

test("color output is optional", () => {
  assert.ok(!run(["list"]).output.includes("\x1b["));
  assert.ok(run(["list"], { color: true }).output.includes("\x1b["));
});
