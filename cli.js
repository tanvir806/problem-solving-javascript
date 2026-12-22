#!/usr/bin/env node
const lib = require("./src");

const fromArray = (values) => values.reduceRight((next, val) => new lib.ListNode(val, next), null);
const toArray = (head) => {
  const out = [];
  for (let node = head; node; node = node.next) out.push(node.val);
  return out;
};

const commands = {
  "two-sum": { fn: lib.twoSum, args: "<nums> <target>", topic: "Arrays & Hashing" },
  "max-subarray": { fn: lib.maxSubArray, args: "<nums>", topic: "Arrays & Hashing" },
  rotate: { fn: lib.rotate, args: "<nums> <k>", topic: "Arrays & Hashing" },
  "is-anagram": { fn: lib.isAnagram, args: "<s> <t>", topic: "Arrays & Hashing" },
  "contains-duplicate": { fn: lib.containsDuplicate, args: "<nums>", topic: "Arrays & Hashing" },
  "max-profit": { fn: lib.maxProfit, args: "<prices>", topic: "Arrays & Hashing" },
  "product-except-self": { fn: lib.productExceptSelf, args: "<nums>", topic: "Arrays & Hashing" },
  "is-palindrome": { fn: lib.isPalindrome, args: "<s>", topic: "Two Pointers & Sliding Window" },
  "move-zeroes": { fn: lib.moveZeroes, args: "<nums>", topic: "Two Pointers & Sliding Window" },
  "longest-substring": {
    fn: lib.lengthOfLongestSubstring,
    args: "<s>",
    topic: "Two Pointers & Sliding Window",
  },
  "is-valid": { fn: lib.isValid, args: "<s>", topic: "Stacks & Queues" },
  "daily-temperatures": { fn: lib.dailyTemperatures, args: "<temps>", topic: "Stacks & Queues" },
  "reverse-list": {
    fn: (values) => toArray(lib.reverseList(fromArray(values))),
    args: "<values>",
    topic: "Linked Lists",
  },
  "merge-lists": {
    fn: (a, b) => toArray(lib.mergeTwoLists(fromArray(a), fromArray(b))),
    args: "<list1> <list2>",
    topic: "Linked Lists",
  },
  "binary-search": { fn: lib.search, args: "<nums> <target>", topic: "Sorting & Searching" },
  "merge-sort": { fn: lib.mergeSort, args: "<nums>", topic: "Sorting & Searching" },
  "bubble-sort": { fn: lib.bubbleSort, args: "<nums>", topic: "Sorting & Searching" },
  "quick-sort": { fn: lib.quickSort, args: "<nums>", topic: "Sorting & Searching" },
  "merge-intervals": { fn: lib.mergeIntervals, args: "<intervals>", topic: "Sorting & Searching" },
};

function parseArg(raw) {
  try {
    return JSON.parse(raw);
  } catch {
    return raw; // plain text such as: is-palindrome racecar
  }
}

function usage(style) {
  const lines = [
    style.bold("JS Problem Solving CLI"),
    "",
    "Usage:",
    "  node cli.js list",
    "  node cli.js <command> [arguments as JSON]",
    "",
    "Examples:",
    '  node cli.js two-sum "[2,7,11,15]" 9',
    '  node cli.js merge-sort "[5,2,4,1,3]"',
    "  node cli.js is-palindrome racecar",
  ];
  return lines.join("\n");
}

function list(style) {
  const width = Math.max(...Object.keys(commands).map((n) => n.length));
  const rows = [style.bold("Available commands"), ""];
  let topic = "";
  for (const [name, cmd] of Object.entries(commands)) {
    if (cmd.topic !== topic) {
      topic = cmd.topic;
      rows.push(style.cyan(topic));
    }
    rows.push(`  ${style.green(name.padEnd(width))}  ${cmd.args}`);
  }
  return rows.join("\n");
}

/**
 * Runs the CLI logic and returns the exit code and text output.
 * Kept separate from process I/O so it can be unit tested.
 * @param {string[]} argv
 * @param {{ color?: boolean }} [options]
 * @returns {{ code: number, output: string }}
 */
function run(argv, options = {}) {
  const wrap = (open, close) => (s) => (options.color ? `\x1b[${open}m${s}\x1b[${close}m` : s);
  const style = {
    bold: wrap(1, 22),
    cyan: wrap(36, 39),
    green: wrap(32, 39),
    red: wrap(31, 39),
  };

  const [name, ...rest] = argv;
  if (!name || name === "help" || name === "--help") return { code: 0, output: usage(style) };
  if (name === "list") return { code: 0, output: list(style) };

  const command = commands[name];
  if (!command) {
    return {
      code: 1,
      output: `${style.red("Unknown command:")} ${name}\nRun "node cli.js list" to see all commands.`,
    };
  }

  try {
    const result = command.fn(...rest.map(parseArg));
    return { code: 0, output: JSON.stringify(result) };
  } catch (err) {
    return { code: 1, output: `${style.red("Error:")} ${err.message}` };
  }
}

if (require.main === module) {
  const { code, output } = run(process.argv.slice(2), { color: process.stdout.isTTY });
  console.log(output);
  process.exitCode = code;
}

module.exports = { run, commands };
