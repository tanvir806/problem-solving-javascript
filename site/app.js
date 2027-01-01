"use strict";

const sortingEngine =
  (typeof window !== "undefined" && window.SortingTraces) ||
  (typeof require === "function" ? require("./sorting") : null);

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

const SPEED_DELAYS = {
  1: 480,
  2: 310,
  3: 185,
  4: 100,
  5: 42,
};

function randomBars(count = 12) {
  if (sortingEngine && typeof sortingEngine.buildSample === "function") {
    return sortingEngine.buildSample(count, "random");
  }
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
    size: 12,
    preset: "random",
    sampleBars: [42, 76, 23, 58, 91, 34, 65, 19, 83, 49, 28, 70],
    frames: [],
    stepIndex: 0,
    timerId: null,
    maxBarValue: 96,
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
    metricWrites: doc.getElementById("metric-writes"),
    sortingControls: doc.getElementById("sorting-controls"),
    presetSelect: doc.getElementById("preset-select"),
    sizeSelect: doc.getElementById("size-select"),
    progressTrack: doc.getElementById("progress-track"),
    progressFill: doc.getElementById("progress-fill"),
    btnRun: doc.getElementById("btn-run"),
    btnBack: doc.getElementById("btn-back"),
    btnStep: doc.getElementById("btn-step"),
    btnReset: doc.getElementById("btn-reset"),
    btnSample: doc.getElementById("btn-sample"),
  };

  function getSelected() {
    return ALGORITHMS.find((a) => a.id === state.selectedId) || ALGORITHMS[0];
  }

  function isSortingActive() {
    return Boolean(sortingEngine && getSelected().category === "sorting");
  }

  function stopPlayback() {
    if (state.timerId !== null) {
      clearInterval(state.timerId);
      state.timerId = null;
    }
    els.btnRun.textContent = "Run";
    els.btnRun.classList.remove("is-running");
  }

  function updateProgressUI(current, total) {
    const pct = total > 0 ? Math.round((current / total) * 100) : 0;
    if (els.progressFill) els.progressFill.style.width = `${pct}%`;
    if (els.progressTrack) els.progressTrack.setAttribute("aria-valuenow", String(pct));
  }

  function renderSortingFrame(frame) {
    const count = frame.array.length;
    let wrap = els.stage.querySelector(".preview-bars");

    if (!wrap || wrap.children.length !== count) {
      els.stage.innerHTML = "";
      wrap = doc.createElement("div");
      wrap.className = "preview-bars" + (count >= 20 ? " is-compact" : "");
      for (let i = 0; i < count; i++) {
        const bar = doc.createElement("div");
        bar.className = "bar";
        wrap.appendChild(bar);
      }
      els.stage.appendChild(wrap);
    } else {
      wrap.classList.toggle("is-compact", count >= 20);
    }

    const activeSet = new Set(frame.active);
    const compareSet = new Set(frame.comparing);
    const sortedSet = new Set(frame.sorted);
    const max = state.maxBarValue;
    const bars = wrap.children;

    for (let idx = 0; idx < count; idx++) {
      const val = frame.array[idx];
      const bar = bars[idx];
      let cls = "bar";

      if (activeSet.has(idx)) cls += " is-active";
      else if (compareSet.has(idx)) cls += " is-compare";
      else if (sortedSet.has(idx)) cls += " is-done";

      if (frame.range && !sortedSet.has(idx) && (idx < frame.range[0] || idx > frame.range[1])) {
        cls += " is-dimmed";
      }

      bar.className = cls;
      bar.style.height = `${Math.max(14, Math.round((val / max) * 100))}%`;
      bar.textContent = String(val);
    }

    const totalSteps = Math.max(0, state.frames.length - 1);
    els.metricSteps.textContent = `${state.stepIndex} / ${totalSteps}`;
    els.metricComparisons.textContent = String(frame.comparisons);
    if (els.metricWrites) els.metricWrites.textContent = String(frame.writes);
    updateProgressUI(state.stepIndex, totalSteps);
    els.statusBanner.textContent = frame.message;

    if (els.btnBack) els.btnBack.disabled = state.stepIndex <= 0;
    els.btnStep.disabled = state.stepIndex >= totalSteps;
  }

  function renderNonSortingPreview(algo) {
    els.stage.innerHTML = "";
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

    els.metricSteps.textContent = "0";
    els.metricComparisons.textContent = "0";
    if (els.metricWrites) els.metricWrites.textContent = "0";
    updateProgressUI(0, 0);
    if (els.btnBack) els.btnBack.disabled = true;
    els.btnStep.disabled = false;
    els.statusBanner.textContent = `Ready — ${algo.title} preview loaded. Interactive walkthrough arrives in S10–S11.`;
  }

  function loadActiveTrace() {
    stopPlayback();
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

    const sorting = isSortingActive();
    if (els.sortingControls) els.sortingControls.hidden = !sorting;

    if (sorting) {
      state.maxBarValue = Math.max(1, ...state.sampleBars);
      state.frames = sortingEngine.getSortingTrace(algo.id, state.sampleBars) || [];
      state.stepIndex = 0;
      if (state.frames.length) {
        renderSortingFrame(state.frames[0]);
      }
    } else {
      state.frames = [];
      state.stepIndex = 0;
      renderNonSortingPreview(algo);
    }
  }

  function startTimer() {
    const delay = SPEED_DELAYS[state.speed] || 185;
    if (state.timerId !== null) clearInterval(state.timerId);
    state.timerId = setInterval(() => {
      if (state.stepIndex < state.frames.length - 1) {
        state.stepIndex++;
        renderSortingFrame(state.frames[state.stepIndex]);
      }
      if (state.stepIndex >= state.frames.length - 1) {
        stopPlayback();
      }
    }, delay);
  }

  function toggleRun() {
    if (!isSortingActive()) {
      const algo = getSelected();
      els.statusBanner.textContent = `Run selected for ${algo.title} (${SPEED_LABELS[state.speed]}). Walkthrough lands in S10–S11.`;
      return;
    }

    if (state.timerId !== null) {
      stopPlayback();
      return;
    }

    if (state.stepIndex >= state.frames.length - 1) {
      state.stepIndex = 0;
      renderSortingFrame(state.frames[0]);
    }

    els.btnRun.textContent = "Pause";
    els.btnRun.classList.add("is-running");
    startTimer();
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
        loadActiveTrace();
      });
      li.appendChild(btn);
      els.algoList.appendChild(li);
    }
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
      loadActiveTrace();
    });
  }

  els.speedSlider.addEventListener("input", () => {
    state.speed = Number(els.speedSlider.value);
    els.speedLabel.textContent = SPEED_LABELS[state.speed] || "1.0x";
    if (state.timerId !== null) {
      startTimer();
    }
  });

  function regenerateSample() {
    state.sampleBars = sortingEngine
      ? sortingEngine.buildSample(state.size, state.preset)
      : randomBars(state.size);
    loadActiveTrace();
  }

  els.btnSample.addEventListener("click", regenerateSample);

  if (els.presetSelect) {
    els.presetSelect.addEventListener("change", () => {
      state.preset = els.presetSelect.value;
      regenerateSample();
    });
  }

  if (els.sizeSelect) {
    els.sizeSelect.addEventListener("change", () => {
      state.size = Number(els.sizeSelect.value) || 12;
      regenerateSample();
    });
  }

  els.btnReset.addEventListener("click", () => {
    stopPlayback();
    if (isSortingActive() && state.frames.length) {
      state.stepIndex = 0;
      renderSortingFrame(state.frames[0]);
    } else {
      loadActiveTrace();
    }
  });

  els.btnRun.addEventListener("click", toggleRun);

  els.btnStep.addEventListener("click", () => {
    if (!isSortingActive()) {
      const algo = getSelected();
      els.statusBanner.textContent = `Single step selected for ${algo.title}. Walkthrough lands in S10–S11.`;
      return;
    }
    stopPlayback();
    if (state.stepIndex < state.frames.length - 1) {
      state.stepIndex++;
      renderSortingFrame(state.frames[state.stepIndex]);
    }
  });

  if (els.btnBack) {
    els.btnBack.addEventListener("click", () => {
      if (!isSortingActive()) return;
      stopPlayback();
      if (state.stepIndex > 0) {
        state.stepIndex--;
        renderSortingFrame(state.frames[state.stepIndex]);
      }
    });
  }

  if (els.progressTrack) {
    els.progressTrack.addEventListener("click", (evt) => {
      if (!isSortingActive() || state.frames.length <= 1) return;
      const rect = els.progressTrack.getBoundingClientRect();
      if (!rect.width) return;
      const ratio = Math.max(0, Math.min(1, (evt.clientX - rect.left) / rect.width));
      stopPlayback();
      state.stepIndex = Math.round(ratio * (state.frames.length - 1));
      renderSortingFrame(state.frames[state.stepIndex]);
    });
  }

  renderSidebar();
  loadActiveTrace();
}

if (typeof document !== "undefined") {
  initVisualizerApp(document);
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = { ALGORITHMS, SPEED_LABELS, SPEED_DELAYS, randomBars, initVisualizerApp };
}
