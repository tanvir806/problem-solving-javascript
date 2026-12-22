"use strict";

const REPO_BASE = "https://github.com/tanvir806/problem-solving-javascript/blob/main/";

const ALGORITHMS = [
  {
    id: "bubble-sort",
    title: "Bubble Sort",
    category: "sorting",
    categoryLabel: "Sorting",
    previewType: "bars",
    sourcePath: "src/sorting-and-searching/15-bubble-and-quick-sort.js",
    summary:
      "Repeatedly steps through the array, compares adjacent elements, and swaps them when they are out of order. Stops early if a pass makes no swaps.",
    complexity: { best: "O(n)", avg: "O(n²)", worst: "O(n²)", space: "O(1)" },
  },
  {
    id: "merge-sort",
    title: "Merge Sort",
    category: "sorting",
    categoryLabel: "Sorting",
    previewType: "bars",
    sourcePath: "src/sorting-and-searching/05-merge-sort.js",
    summary:
      "Splits the array in half recursively until each piece has one item, then merges sorted halves back together in linear time per level.",
    complexity: { best: "O(n log n)", avg: "O(n log n)", worst: "O(n log n)", space: "O(n)" },
  },
  {
    id: "quick-sort",
    title: "Quick Sort",
    category: "sorting",
    categoryLabel: "Sorting",
    previewType: "bars",
    sourcePath: "src/sorting-and-searching/15-bubble-and-quick-sort.js",
    summary:
      "Chooses a pivot element, partitions smaller values to the left and larger values to the right, then recursively sorts both partitions.",
    complexity: { best: "O(n log n)", avg: "O(n log n)", worst: "O(n²)", space: "O(log n)" },
  },
  {
    id: "binary-search",
    title: "Binary Search",
    category: "searching",
    categoryLabel: "Searching",
    previewType: "cells",
    sourcePath: "src/sorting-and-searching/02-binary-search.js",
    summary:
      "Halves the search interval on a sorted array each step by comparing the middle element against the target value.",
    complexity: { best: "O(1)", avg: "O(log n)", worst: "O(log n)", space: "O(1)" },
  },
  {
    id: "valid-parentheses",
    title: "Valid Parentheses",
    category: "stacks",
    categoryLabel: "Stacks & Queues",
    previewType: "brackets",
    sourcePath: "src/stacks-and-queues/04-valid-parentheses.js",
    summary:
      "Pushes opening brackets onto a LIFO stack and verifies that every closing bracket matches the most recent unclosed opener.",
    complexity: { best: "O(n)", avg: "O(n)", worst: "O(n)", space: "O(n)" },
  },
  {
    id: "min-stack",
    title: "Min Stack",
    category: "stacks",
    categoryLabel: "Stacks & Queues",
    previewType: "stack",
    sourcePath: "src/stacks-and-queues/07-min-stack.js",
    summary:
      "Pairs a primary stack with an auxiliary stack of running minimums so push, pop, top, and getMin all run in constant time.",
    complexity: { best: "O(1)", avg: "O(1)", worst: "O(1)", space: "O(n)" },
  },
];

const SPEED_LABELS = {
  1: "0.5x",
  2: "0.75x",
  3: "1.0x",
  4: "1.5x",
  5: "2.5x",
};

function randomBars(count = 12) {
  const values = [];
  for (let i = 0; i < count; i++) {
    values.push(12 + Math.floor(Math.random() * 84));
  }
  return values;
}

function initVisualizerApp(doc) {
  const state = {
    filter: "all",
    selectedId: ALGORITHMS[0].id,
    speed: 3,
    sampleBars: [42, 76, 23, 58, 91, 34, 65, 19, 83, 49, 28, 70],
  };

  const els = {
    algoCount: doc.getElementById("algo-count"),
    algoList: doc.getElementById("algo-list"),
    filterChips: Array.from(doc.querySelectorAll(".chip[data-filter]")),
    activeCategory: doc.getElementById("active-category"),
    activeTitle: doc.getElementById("active-title"),
    stage: doc.getElementById("stage"),
    statusBanner: doc.getElementById("status-banner"),
    summary: doc.getElementById("algo-summary"),
    sourceLink: doc.getElementById("algo-source"),
    compBest: doc.getElementById("comp-best"),
    compAvg: doc.getElementById("comp-avg"),
    compWorst: doc.getElementById("comp-worst"),
    compSpace: doc.getElementById("comp-space"),
    speedSlider: doc.getElementById("speed-slider"),
    speedLabel: doc.getElementById("speed-label"),
    metricSteps: doc.getElementById("metric-steps"),
    metricComparisons: doc.getElementById("metric-comparisons"),
    btnRun: doc.getElementById("btn-run"),
    btnStep: doc.getElementById("btn-step"),
    btnReset: doc.getElementById("btn-reset"),
    btnSample: doc.getElementById("btn-sample"),
  };

  function getSelected() {
    return ALGORITHMS.find((a) => a.id === state.selectedId) || ALGORITHMS[0];
  }

  function renderSidebar() {
    const visible =
      state.filter === "all" ? ALGORITHMS : ALGORITHMS.filter((a) => a.category === state.filter);

    els.algoCount.textContent = String(visible.length);
    els.algoList.innerHTML = "";

    for (const algo of visible) {
      const li = doc.createElement("li");
      const btn = doc.createElement("button");
      btn.type = "button";
      btn.className = "algo-btn" + (algo.id === state.selectedId ? " is-selected" : "");
      btn.innerHTML = `<span>${algo.title}</span><span class="algo-meta">${algo.complexity.avg}</span>`;
      btn.addEventListener("click", () => {
        state.selectedId = algo.id;
        renderSidebar();
        renderActiveAlgorithm();
      });
      li.appendChild(btn);
      els.algoList.appendChild(li);
    }
  }

  function renderPreviewStage(algo) {
    els.stage.innerHTML = "";

    if (algo.previewType === "bars") {
      const wrap = doc.createElement("div");
      wrap.className = "preview-bars";
      const max = Math.max(...state.sampleBars);
      state.sampleBars.forEach((val, idx) => {
        const bar = doc.createElement("div");
        bar.className = "bar" + (idx === 3 || idx === 4 ? " is-compare" : "");
        bar.style.height = `${Math.max(18, Math.round((val / max) * 100))}%`;
        bar.textContent = String(val);
        wrap.appendChild(bar);
      });
      els.stage.appendChild(wrap);
      return;
    }

    const row = doc.createElement("div");
    row.className = "cell-row";
    const items =
      algo.previewType === "cells"
        ? ["-4", "1", "3", "7", "9", "14", "18", "25"]
        : algo.previewType === "brackets"
          ? ["{", "[", "(", ")", "]", "}"]
          : ["push(5)", "push(2)", "min → 2"];

    items.forEach((item, idx) => {
      const cell = doc.createElement("div");
      const highlight =
        algo.previewType === "cells" && idx === 3
          ? " is-done"
          : algo.previewType === "brackets" && (idx === 2 || idx === 3)
            ? " is-compare"
            : "";
      cell.className = "cell" + highlight;
      cell.textContent = item;
      row.appendChild(cell);
    });
    els.stage.appendChild(row);
  }

  function renderActiveAlgorithm() {
    const algo = getSelected();
    els.activeCategory.textContent = algo.categoryLabel;
    els.activeTitle.textContent = algo.title;
    els.summary.textContent = algo.summary;
    els.sourceLink.href = REPO_BASE + algo.sourcePath;
    els.sourceLink.textContent = `View ${algo.sourcePath} ↗`;

    els.compBest.textContent = algo.complexity.best;
    els.compAvg.textContent = algo.complexity.avg;
    els.compWorst.textContent = algo.complexity.worst;
    els.compSpace.textContent = algo.complexity.space;

    els.metricSteps.textContent = "0";
    els.metricComparisons.textContent = "0";

    renderPreviewStage(algo);
    els.statusBanner.textContent = `Ready — ${algo.title} preview loaded. Step-by-step playback connects in upcoming visualizer sessions.`;
  }

  for (const chip of els.filterChips) {
    chip.addEventListener("click", () => {
      state.filter = chip.dataset.filter;
      for (const c of els.filterChips) c.classList.toggle("is-active", c === chip);
      const visible =
        state.filter === "all" ? ALGORITHMS : ALGORITHMS.filter((a) => a.category === state.filter);
      if (visible.length && !visible.some((a) => a.id === state.selectedId)) {
        state.selectedId = visible[0].id;
      }
      renderSidebar();
      renderActiveAlgorithm();
    });
  }

  els.speedSlider.addEventListener("input", () => {
    state.speed = Number(els.speedSlider.value);
    els.speedLabel.textContent = SPEED_LABELS[state.speed] || "1.0x";
  });

  els.btnSample.addEventListener("click", () => {
    state.sampleBars = randomBars(12);
    renderActiveAlgorithm();
    els.statusBanner.textContent = "Generated a fresh 12-element sample.";
  });

  els.btnReset.addEventListener("click", () => {
    renderActiveAlgorithm();
  });

  const notifyUpcoming = (action) => {
    const algo = getSelected();
    els.statusBanner.textContent = `${action} selected for ${algo.title} (${SPEED_LABELS[state.speed]}). Playback engine lands in S9–S11.`;
  };

  els.btnRun.addEventListener("click", () => notifyUpcoming("Run"));
  els.btnStep.addEventListener("click", () => notifyUpcoming("Single step"));

  renderSidebar();
  renderActiveAlgorithm();
}

if (typeof document !== "undefined") {
  initVisualizerApp(document);
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = { ALGORITHMS, SPEED_LABELS, randomBars, initVisualizerApp };
}
