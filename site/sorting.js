"use strict";

/**
 * Generates an array of integer bar heights for the sorting visualizer.
 * @param {number} [count=12]
 * @param {"random" | "nearly-sorted" | "reversed" | "duplicates"} [preset="random"]
 * @returns {number[]}
 */
function buildSample(count = 12, preset = "random") {
  const n = Math.max(2, Math.min(40, Number(count) || 12));

  if (preset === "nearly-sorted") {
    const step = Math.floor(76 / n);
    const arr = Array.from({ length: n }, (_, i) => 14 + i * step + (i % 2));
    for (let i = 1; i < n - 1; i += 4) {
      const tmp = arr[i];
      arr[i] = arr[i + 1];
      arr[i + 1] = tmp;
    }
    return arr;
  }

  if (preset === "reversed") {
    const step = Math.max(2, Math.floor(78 / n));
    return Array.from({ length: n }, (_, i) => 92 - i * step);
  }

  if (preset === "duplicates") {
    const palette = [18, 34, 52, 70, 88];
    return Array.from(
      { length: n },
      (_, i) => palette[(i * 7 + Math.floor(Math.random() * 5)) % 5]
    );
  }

  return Array.from({ length: n }, () => 12 + Math.floor(Math.random() * 84));
}

function createSnapshot(arr, opts = {}) {
  return {
    array: [...arr],
    comparing: opts.comparing ? [...opts.comparing] : [],
    active: opts.active ? [...opts.active] : [],
    range: opts.range ? [...opts.range] : null,
    sorted: opts.sorted ? [...opts.sorted] : [],
    comparisons: opts.comparisons || 0,
    writes: opts.writes || 0,
    message: opts.message || "",
  };
}

/**
 * Produces step-by-step animation frames for Bubble Sort.
 * @param {number[]} input
 */
function traceBubbleSort(input) {
  const arr = [...input];
  const n = arr.length;
  const sorted = new Set();
  const frames = [];
  let comparisons = 0;
  let writes = 0;

  frames.push(
    createSnapshot(arr, {
      message: `Ready to sort ${n} elements with Bubble Sort.`,
    })
  );

  for (let pass = 0; pass < n - 1; pass++) {
    let swapped = false;

    for (let j = 0; j < n - 1 - pass; j++) {
      comparisons++;
      frames.push(
        createSnapshot(arr, {
          comparing: [j, j + 1],
          sorted,
          comparisons,
          writes,
          message: `Pass ${pass + 1}: compare ${arr[j]} and ${arr[j + 1]} at indices ${j}, ${j + 1}.`,
        })
      );

      if (arr[j] > arr[j + 1]) {
        const left = arr[j];
        const right = arr[j + 1];
        arr[j] = right;
        arr[j + 1] = left;
        writes += 2;
        swapped = true;

        frames.push(
          createSnapshot(arr, {
            active: [j, j + 1],
            sorted,
            comparisons,
            writes,
            message: `Swap ${left} and ${right} so the larger value bubbles right.`,
          })
        );
      }
    }

    sorted.add(n - 1 - pass);

    if (!swapped) {
      for (let k = 0; k < n - 1 - pass; k++) sorted.add(k);
      frames.push(
        createSnapshot(arr, {
          sorted,
          comparisons,
          writes,
          message: `No swaps in pass ${pass + 1} — early exit, array is sorted.`,
        })
      );
      break;
    }
  }

  for (let k = 0; k < n; k++) sorted.add(k);
  frames.push(
    createSnapshot(arr, {
      sorted,
      comparisons,
      writes,
      message: `Bubble Sort finished in ${comparisons} comparisons and ${writes} writes.`,
    })
  );

  return frames;
}

const SortingTraces = {
  buildSample,
  traceBubbleSort,
};

if (typeof window !== "undefined") {
  window.SortingTraces = SortingTraces;
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = SortingTraces;
}
