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

/**
 * Produces step-by-step animation frames for Merge Sort (in-place auxiliary merge).
 * @param {number[]} input
 */
function traceMergeSort(input) {
  const arr = [...input];
  const n = arr.length;
  const sorted = new Set();
  const frames = [];
  let comparisons = 0;
  let writes = 0;

  frames.push(
    createSnapshot(arr, {
      message: `Ready to sort ${n} elements with Merge Sort.`,
    })
  );

  function mergeRange(lo, mid, hi) {
    const left = arr.slice(lo, mid + 1);
    const right = arr.slice(mid + 1, hi + 1);
    const isFinalPass = lo === 0 && hi === n - 1;
    let i = 0;
    let j = 0;
    let k = lo;

    while (i < left.length && j < right.length) {
      comparisons++;
      frames.push(
        createSnapshot(arr, {
          comparing: [lo + i, mid + 1 + j],
          range: [lo, hi],
          sorted,
          comparisons,
          writes,
          message: `Merge [${lo}..${hi}]: compare ${left[i]} and ${right[j]}.`,
        })
      );

      let chosen;
      if (left[i] <= right[j]) {
        chosen = left[i++];
      } else {
        chosen = right[j++];
      }

      arr[k] = chosen;
      writes++;
      if (isFinalPass) sorted.add(k);

      frames.push(
        createSnapshot(arr, {
          active: [k],
          range: [lo, hi],
          sorted,
          comparisons,
          writes,
          message: `Write ${chosen} into index ${k}.`,
        })
      );
      k++;
    }

    while (i < left.length) {
      const chosen = left[i++];
      arr[k] = chosen;
      writes++;
      if (isFinalPass) sorted.add(k);
      frames.push(
        createSnapshot(arr, {
          active: [k],
          range: [lo, hi],
          sorted,
          comparisons,
          writes,
          message: `Copy remaining left value ${chosen} into index ${k}.`,
        })
      );
      k++;
    }

    while (j < right.length) {
      const chosen = right[j++];
      arr[k] = chosen;
      writes++;
      if (isFinalPass) sorted.add(k);
      frames.push(
        createSnapshot(arr, {
          active: [k],
          range: [lo, hi],
          sorted,
          comparisons,
          writes,
          message: `Copy remaining right value ${chosen} into index ${k}.`,
        })
      );
      k++;
    }
  }

  function sortRange(lo, hi) {
    if (lo >= hi) return;
    const mid = Math.floor((lo + hi) / 2);
    sortRange(lo, mid);
    sortRange(mid + 1, hi);
    mergeRange(lo, mid, hi);
  }

  sortRange(0, n - 1);

  for (let idx = 0; idx < n; idx++) sorted.add(idx);
  frames.push(
    createSnapshot(arr, {
      sorted,
      comparisons,
      writes,
      message: `Merge Sort finished in ${comparisons} comparisons and ${writes} writes.`,
    })
  );

  return frames;
}

/**
 * Produces step-by-step animation frames for Quick Sort (Lomuto partition).
 * @param {number[]} input
 */
function traceQuickSort(input) {
  const arr = [...input];
  const n = arr.length;
  const sorted = new Set();
  const frames = [];
  let comparisons = 0;
  let writes = 0;

  frames.push(
    createSnapshot(arr, {
      message: `Ready to sort ${n} elements with Quick Sort.`,
    })
  );

  function quick(lo, hi) {
    if (lo > hi) return;
    if (lo === hi) {
      sorted.add(lo);
      frames.push(
        createSnapshot(arr, {
          sorted,
          comparisons,
          writes,
          message: `Single element ${arr[lo]} at index ${lo} is in final position.`,
        })
      );
      return;
    }

    const pivot = arr[hi];
    let store = lo;

    frames.push(
      createSnapshot(arr, {
        active: [hi],
        range: [lo, hi],
        sorted,
        comparisons,
        writes,
        message: `Partition [${lo}..${hi}] using pivot ${pivot} (index ${hi}).`,
      })
    );

    for (let j = lo; j < hi; j++) {
      comparisons++;
      frames.push(
        createSnapshot(arr, {
          comparing: [j, hi],
          active: [store],
          range: [lo, hi],
          sorted,
          comparisons,
          writes,
          message: `Compare ${arr[j]} (index ${j}) against pivot ${pivot}.`,
        })
      );

      if (arr[j] <= pivot) {
        if (store !== j) {
          const a = arr[store];
          const b = arr[j];
          arr[store] = b;
          arr[j] = a;
          writes += 2;

          frames.push(
            createSnapshot(arr, {
              active: [store, j],
              comparing: [hi],
              range: [lo, hi],
              sorted,
              comparisons,
              writes,
              message: `Swap ${b} and ${a} to move ≤ pivot left of boundary ${store + 1}.`,
            })
          );
        }
        store++;
      }
    }

    if (store !== hi) {
      const a = arr[store];
      arr[store] = arr[hi];
      arr[hi] = a;
      writes += 2;
    }

    sorted.add(store);
    frames.push(
      createSnapshot(arr, {
        active: [store],
        range: [lo, hi],
        sorted,
        comparisons,
        writes,
        message: `Pivot ${pivot} locked into its final index ${store}.`,
      })
    );

    quick(lo, store - 1);
    quick(store + 1, hi);
  }

  quick(0, n - 1);

  for (let idx = 0; idx < n; idx++) sorted.add(idx);
  frames.push(
    createSnapshot(arr, {
      sorted,
      comparisons,
      writes,
      message: `Quick Sort finished in ${comparisons} comparisons and ${writes} writes.`,
    })
  );

  return frames;
}

/**
 * Dispatches to the matching sorting trace generator by algorithm ID.
 * @param {string} algoId
 * @param {number[]} input
 */
function getSortingTrace(algoId, input) {
  if (algoId === "bubble-sort") return traceBubbleSort(input);
  if (algoId === "merge-sort") return traceMergeSort(input);
  if (algoId === "quick-sort") return traceQuickSort(input);
  return null;
}

const SortingTraces = {
  buildSample,
  traceBubbleSort,
  traceMergeSort,
  traceQuickSort,
  getSortingTrace,
};

if (typeof window !== "undefined") {
  window.SortingTraces = SortingTraces;
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = SortingTraces;
}
