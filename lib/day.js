/* ============================================================
   One day, sunrise to sunrise.
   Every stage of the story is a time of day: its sky, its sun,
   how high the camera looks, and the ink the text is set in.

   Coordinates: the view is always 10 units tall, y = 0 in the middle.
   sun: [x as a share of half the width, y in units, radius]
   ============================================================ */

export const STAGES = [
  {
    key: "sunrise", name: "Sunrise",
    top: "#8fbccf", mid: "#dfdccb", low: "#ffb488",
    sun: "#ee4128", far: "#8aa3ab", near: "#17324a", water: "#c9b7a6",
    ink: "#0f2438", accent: "#c22f18", dot: "#17324a", dotB: "#ee4128", dotC: "#fff3df",
    sunAt: [0.5, -2.1, 1.6], horizon: -3.3, windows: 0,
  },
  {
    key: "morning", name: "Morning",
    top: "#74b2d8", mid: "#bfdfe8", low: "#fbe6c8",
    sun: "#ff9145", far: "#9dbfc9", near: "#2b5670", water: "#a9cfdb",
    ink: "#0d263d", accent: "#b03a10", dot: "#0d263d", dotB: "#e8501f", dotC: "#ffffff",
    sunAt: [0.86, 2.6, 0.8], horizon: -4.1, windows: 0,
  },
  {
    key: "noon", name: "Noon",
    top: "#58b0dd", mid: "#a5d8ea", low: "#e6f3ee",
    sun: "#fffbe8", far: "#a7cfdb", near: "#3a7790", water: "#8dcbe0",
    ink: "#07233a", accent: "#07233a", dot: "#07233a", dotB: "#ffffff", dotC: "#0b6b4f",
    sunAt: [0.04, 3.45, 0.56], horizon: -4.25, windows: 0,
  },
  {
    key: "afternoon", name: "Afternoon",
    top: "#f3bd45", mid: "#f8d681", low: "#fdeec6",
    sun: "#fffdf0", far: "#e0bd72", near: "#8f5a24", water: "#f0cf83",
    ink: "#2c1a08", accent: "#8a2c0a", dot: "#5b2b0c", dotB: "#e4481c", dotC: "#1f6f8b",
    sunAt: [-0.9, 3.72, 0.5], horizon: -4.25, windows: 0,
  },
  {
    key: "golden", name: "Golden hour",
    top: "#e9793a", mid: "#f6a457", low: "#ffd596",
    sun: "#fff3cd", far: "#d88a4c", near: "#5a2413", water: "#f0a45c",
    ink: "#2a0f06", accent: "#2a0f06", dot: "#3a1409", dotB: "#fff7e2", dotC: "#fffaf0",
    sunAt: [-0.62, -2.75, 1.0], horizon: -4.1, windows: 0.05,
  },
  {
    key: "dusk", name: "Dusk",
    top: "#1a2747", mid: "#63304c", low: "#de6439",
    sun: "#ff5a2c", far: "#6e3a50", near: "#141a30", water: "#5a3450",
    ink: "#fff0df", accent: "#ffc48a", dot: "#ffe3c2", dotB: "#ff8a4f", dotC: "#ffffff",
    sunAt: [-0.5, -3.75, 1.35], horizon: -3.95, windows: 1,
  },
  {
    key: "night", name: "Night",
    top: "#050d1c", mid: "#0b1d33", low: "#1d3c52",
    sun: "#f3ecd8", far: "#122a3f", near: "#050c17", water: "#0d2236",
    ink: "#eaf1f5", accent: "#ff8168", dot: "#b8d6e2", dotB: "#ff4a30", dotC: "#ffffff",
    sunAt: [0.9, 3.4, 0.42], horizon: -4.1, windows: 1,
  },
  {
    key: "late", name: "Late night",
    top: "#030812", mid: "#071425", low: "#0f2a3d",
    sun: "#f3ecd8", far: "#0c2032", near: "#030812", water: "#081827",
    ink: "#eaf1f5", accent: "#ffc48a", dot: "#dcebf0", dotB: "#ffc48a", dotC: "#ffffff",
    sunAt: [0.1, 6.4, 0.42], horizon: -7.6, windows: 0.5,
  },
  {
    key: "small-hours", name: "Before dawn",
    top: "#071425", mid: "#12304a", low: "#2f5a6d",
    sun: "#f3ecd8", far: "#234a5e", near: "#071425", water: "#12304a",
    ink: "#eaf1f5", accent: "#ffc48a", dot: "#dcebf0", dotB: "#ffc48a", dotC: "#ffffff",
    sunAt: [-0.7, 6.4, 0.42], horizon: -7.7, windows: 0.25,
  },
  {
    key: "sunrise-again", name: "Sunrise",
    top: "#8fbccf", mid: "#dfdccb", low: "#ffb488",
    sun: "#ee4128", far: "#8aa3ab", near: "#17324a", water: "#c9b7a6",
    ink: "#0f2438", accent: "#c22f18", dot: "#ee4128", dotB: "#ee4128", dotC: "#fff3df",
    sunAt: [0.5, -7.5, 1.55], horizon: -3.75, windows: 0,
  },
];

export const stageIndex = (key) => STAGES.findIndex((s) => s.key === key);

/* Which time of day each project belongs to, used by its case-study page. */
export const PROJECT_STAGE = {
  "dailymattr-newsletter": "morning",
  nia: "noon",
  pixie: "afternoon",
  cutroom: "golden",
  dash: "dusk",
  "sentinel-ai": "night",
  "daily-mattr": "morning",
  kiwikoo: "afternoon",
  hypercut: "golden",
  "nori-ai-browser": "noon",
  "72-cold": "golden",
  stride: "dusk",
  pikoos: "night",
};

/* Which dot-shape each project turns into. */
export const PROJECT_SHAPE = {
  "dailymattr-newsletter": "letter",
  nia: "bubble-en",
  pixie: "wall",
  cutroom: "wave",
  dash: "stack",
  "sentinel-ai": "sphere",
};

/* The small constellations. Points sit in a 100 × 100 box. */
export const CONSTELLATIONS = {
  "daily-mattr": {
    pts: [[12, 18], [88, 18], [88, 84], [12, 84], [26, 36], [74, 36], [26, 54], [48, 54], [26, 68], [48, 68], [60, 54], [74, 54], [74, 70], [60, 70]],
    lines: [[0, 1], [1, 2], [2, 3], [3, 0], [4, 5], [6, 7], [8, 9], [10, 11], [11, 12], [12, 13], [13, 10]],
  },
  kiwikoo: {
    pts: [[36, 16], [50, 26], [64, 16], [92, 32], [80, 50], [70, 44], [70, 86], [30, 86], [30, 44], [20, 50], [8, 32]],
    lines: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8], [8, 9], [9, 10], [10, 0]],
  },
  hypercut: {
    pts: [[10, 26], [90, 26], [90, 74], [10, 74], [30, 26], [30, 74], [70, 26], [70, 74], [43, 38], [61, 50], [43, 62]],
    lines: [[0, 1], [1, 2], [2, 3], [3, 0], [4, 5], [6, 7], [8, 9], [9, 10], [10, 8]],
  },
  "nori-ai-browser": {
    pts: [[8, 20], [92, 20], [92, 80], [8, 80], [8, 36], [92, 36], [46, 48], [74, 60], [60, 63], [54, 76]],
    lines: [[0, 1], [1, 2], [2, 3], [3, 0], [4, 5], [6, 7], [7, 8], [8, 9], [9, 6]],
  },
  "72-cold": {
    pts: [[24, 26], [76, 26], [69, 88], [31, 88], [18, 26], [82, 26], [27, 48], [73, 48], [54, 26], [64, 6], [76, 4]],
    lines: [[4, 5], [0, 3], [3, 2], [2, 1], [6, 7], [8, 9], [9, 10]],
  },
  stride: {
    pts: [[8, 78], [92, 78], [26, 78], [30, 58], [50, 46], [70, 58], [74, 78], [50, 30], [50, 16], [22, 42], [12, 34], [78, 42], [88, 34]],
    lines: [[0, 1], [2, 3], [3, 4], [4, 5], [5, 6], [7, 8], [9, 10], [11, 12]],
  },
  pikoos: {
    pts: [[8, 14], [92, 14], [92, 70], [8, 70], [40, 70], [60, 70], [64, 88], [36, 88], [22, 28], [56, 28], [56, 52], [22, 52], [66, 38], [80, 38], [80, 56], [66, 56]],
    lines: [[0, 1], [1, 2], [2, 3], [3, 0], [4, 7], [5, 6], [6, 7], [8, 9], [9, 10], [10, 11], [11, 8], [12, 13], [13, 14], [14, 15], [15, 12]],
  },
};

/* ── colour helpers ───────────────────────────────────────── */
export const hexToRgb = (hex) => {
  const n = parseInt(hex.slice(1), 16);
  return [(n >> 16) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
};
export const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const lerp = (a, b, t) => a + (b - a) * t;
export const smooth = (t) => t * t * (3 - 2 * t);
