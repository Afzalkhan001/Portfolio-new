/* ============================================================
   What the dots become. Counts are exact, because each dot stands
   for something:
     letter / readers  5,000   one per newsletter subscriber
     bubble            1,000   one per person who uses NIA
     wall              200 cards, one per story in a day
     stack             20,000  one per 100 vouchers, 1 lakh a sheet
     sphere            51 red dots, one per built-in attack

   A shape: { n, w, h, base, size, tint, cur, csize, ctint, update?, rot? }
   base/cur are xyz in units. size is a radius. tint runs 0 → 0.5 → 1
   across the stage's three dot colours.
   ============================================================ */
import { CONSTELLATIONS, clamp, lerp, smooth } from "@/lib/day";
import { emit, world } from "@/lib/world";
import { drawGlyph } from "./glyphs";

export const N = 20000;

function rng(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function finish(name, w, h, pts, extra = {}) {
  const n = pts.length;
  const base = new Float32Array(n * 3);
  const size = new Float32Array(n);
  const tint = new Float32Array(n);
  pts.forEach(([x, y, z, r, t = 0], i) => {
    base[i * 3] = x;
    base[i * 3 + 1] = y;
    base[i * 3 + 2] = z;
    size[i] = r;
    tint[i] = t;
  });
  return { name, n, w, h, base, size, tint, cur: base.slice(), csize: size.slice(), ctint: tint.slice(), ...extra };
}

/* ── halftone: draw something, get exactly `count` printed dots ── */
function halftone({ w, h, count, gap, draw, floor = 0.1, dot = 0.52, tintOf, res = 48 }) {
  const K = res; // canvas pixels per unit
  const c = document.createElement("canvas");
  c.width = Math.ceil(w * K);
  c.height = Math.ceil(h * K);
  const g = c.getContext("2d", { willReadFrequently: true });
  g.fillStyle = "#000";
  g.fillRect(0, 0, c.width, c.height);
  g.scale(K, K);
  draw(g, w, h);
  const d = g.getImageData(0, 0, c.width, c.height).data;
  const at = (x, y, ch = 0) => {
    const X = Math.min(c.width - 1, Math.max(0, Math.round(x * K)));
    const Y = Math.min(c.height - 1, Math.max(0, Math.round(y * K)));
    return d[(Y * c.width + X) * 4 + ch] / 255;
  };
  const sample = (s) => {
    const out = [];
    const row = s * 0.866;
    const rows = Math.floor(h / row);
    for (let j = 0; j <= rows; j++) {
      const y = j * row;
      for (let x = j % 2 ? s / 2 : 0; x <= w; x += s) {
        const v = at(x, y);
        if (v > floor) out.push([x, y, v]);
      }
    }
    return out;
  };
  let lo = 0.01;
  let hi = 0.6;
  for (let i = 0; i < 26 && !gap; i++) {
    const mid = (lo + hi) / 2;
    if (sample(mid).length >= count) lo = mid;
    else hi = mid;
  }
  const s = gap || lo;
  const pts = sample(s);
  const r = rng(count || 1);
  while (count && pts.length > count) pts.splice(Math.floor(r() * pts.length), 1);
  return pts.map(([x, y, v]) => [x - w / 2, h / 2 - y, 0, s * dot * Math.sqrt(v), tintOf ? tintOf(x, y, v, at(x, y, 2)) : 0]);
}

const fontOf = (variable, fallback = "sans-serif") => {
  const v = getComputedStyle(document.documentElement).getPropertyValue(variable).trim();
  return v ? `${v}, ${fallback}` : fallback;
};

/* ── the opening: my name, in the sky before dawn ─────────── */
function name() {
  const lines = world.narrow ? ["Afzal", "Khan"] : ["Afzal Khan"];
  const w = Math.min(10.4, (world.halfW || 8) * (world.narrow ? 1.66 : 1.3));
  const g0 = document.createElement("canvas").getContext("2d");
  g0.font = `700 100px ${fontOf("--font-anek")}`;
  const size = w / (Math.max(...lines.map((l) => g0.measureText(l).width)) / 100);
  const lead = size * 0.86;
  const h = size * 1.02 + lead * (lines.length - 1);
  const up = world.narrow ? 0.9 : 1.0;
  const pts = halftone({
    w, h, count: 8000, floor: 0.5, dot: 0.47, res: 110,
    draw: (g) => {
      g.fillStyle = "#fff";
      g.textAlign = "center";
      g.textBaseline = "alphabetic";
      g.font = `700 ${size * 100}px ${fontOf("--font-anek")}`;
      lines.forEach((l, i) => {
        g.save();
        g.translate(w / 2, size * 0.78 + i * lead);
        g.scale(0.01, 0.01);
        g.fillText(l, 0, 0);
        g.restore();
      });
    },
  }).map(([x, y, z, r]) => [x, y + up, z, r, 0]);
  return finish("name", w, h, pts, { full: true, twinkle: 0.35, rot: (t, p) => [-p.y * 0.05, p.x * 0.07] });
}

/* ── morning: today's issue ───────────────────────────────── */
function letter() {
  const w = 3.7;
  const h = 4.9;
  const photo = { x: 0.24, y: 1.78, w: 3.22, h: 1.42 };
  const pts = halftone({
    w, h, count: 5000, floor: 0.02, dot: 0.5,
    tintOf: (x, y) => {
      const cx = photo.x + photo.w * 0.66;
      const cy = photo.y + photo.h * 0.62;
      return Math.hypot(x - cx, y - cy) < 0.42 && y < photo.y + photo.h * 0.72 ? 0.5 : 0;
    },
    draw: (g) => {
      g.fillStyle = "rgb(20,20,20)";
      g.fillRect(0, 0, w, h);
      g.fillStyle = "#fff";
      g.textAlign = "center";
      g.textBaseline = "alphabetic";
      const fit = (text, y, size, weight = 800) => {
        g.font = `${weight} ${size * 100}px ${fontOf("--font-anek")}`; // set big, scaled down: tiny sizes round badly
        const m = g.measureText(text).width;
        g.save();
        g.translate(w / 2, y);
        g.scale((w - 0.5) / m, 0.01);
        g.fillText(text, 0, 0);
        g.restore();
      };
      fit("GOOD", 0.86, 0.92);
      fit("MORNING", 1.58, 0.84);
      // the picture: a sun over hills
      const p = photo;
      const sky = g.createLinearGradient(0, p.y, 0, p.y + p.h);
      sky.addColorStop(0, "rgb(120,120,120)");
      sky.addColorStop(1, "rgb(34,34,34)");
      g.fillStyle = sky;
      g.fillRect(p.x, p.y, p.w, p.h);
      g.save();
      g.beginPath();
      g.rect(p.x, p.y, p.w, p.h);
      g.clip();
      g.fillStyle = "#fff";
      g.beginPath();
      g.arc(p.x + p.w * 0.66, p.y + p.h * 0.62, 0.36, 0, 7);
      g.fill();
      g.fillStyle = "rgb(225,225,225)";
      g.beginPath();
      g.moveTo(p.x, p.y + p.h);
      g.lineTo(p.x, p.y + p.h * 0.66);
      g.quadraticCurveTo(p.x + p.w * 0.22, p.y + p.h * 0.42, p.x + p.w * 0.46, p.y + p.h * 0.76);
      g.quadraticCurveTo(p.x + p.w * 0.72, p.y + p.h * 0.95, p.x + p.w, p.y + p.h * 0.68);
      g.lineTo(p.x + p.w, p.y + p.h);
      g.fill();
      g.restore();
      // two columns of copy
      g.fillStyle = "rgb(190,190,190)";
      [0.24, 1.95].forEach((x, c) => {
        for (let i = 0; i < 6; i++) {
          const ww = i === 5 ? (c ? 0.8 : 1.1) : 1.51;
          g.fillRect(x, 3.46 + i * 0.215, ww, 0.085);
        }
      });
    },
  });
  return finish("letter", w, h, pts, { rot: (t, p) => [-p.y * 0.12, -0.16 + p.x * 0.22 + Math.sin(t * 0.5) * 0.03] });
}

/* …and the people it reaches */
function readers() {
  const pts = [];
  const n = 5000;
  const R = 2.45;
  for (let i = 0; i < n; i++) {
    const k = Math.sqrt((i + 0.5) / n);
    const a = i * 2.399963;
    pts.push([Math.cos(a) * k * R, Math.sin(a) * k * R, 0, 0.0145 + 0.007 * k, 0]);
  }
  const s = finish("readers", R * 2, R * 2, pts);
  s.rot = (t, p) => [-p.y * 0.14, p.x * 0.16];
  // a slow ring of light: today's issue arriving
  s.update = ({ since }) => {
    const wave = ((since * 0.34) % 1.35) * R;
    for (let i = 0; i < n; i++) {
      const d = Math.sqrt((i + 0.5) / n) * R - wave;
      const hit = Math.exp(-d * d * 14);
      s.ctint[i] = 0.5 * hit;
      s.csize[i] = s.size[i] * (1 + 0.55 * hit);
    }
  };
  return s;
}

/* ── noon: a question, in eight languages ─────────────────── */
export const LANGS = [
  { id: "en", name: "English", word: "True?", font: "--font-anek" },
  { id: "hi", name: "Hindi", word: "सच है?", font: "--font-deva", tag: "हिन्दी" },
  { id: "te", name: "Telugu", word: "నిజమా?", font: "--font-telu", tag: "తెలుగు" },
  { id: "ta", name: "Tamil", word: "உண்மையா?", font: "--font-taml", tag: "தமிழ்" },
  { id: "kn", name: "Kannada", word: "ನಿಜವೇ?", font: "--font-knda", tag: "ಕನ್ನಡ" },
  { id: "ml", name: "Malayalam", word: "സത്യമോ?", font: "--font-mlym", tag: "മലയാളം" },
  { id: "mr", name: "Marathi", word: "खरं आहे?", font: "--font-deva", tag: "मराठी" },
  { id: "bn", name: "Bengali", word: "সত্যি?", font: "--font-beng", tag: "বাংলা" },
];

const HELLO = { id: "hello", word: "Hello!", font: "--font-anek" };

function bubble(langId) {
  const lang = langId === "hello" ? HELLO : LANGS.find((l) => l.id === langId) || LANGS[0];
  const w = 5.4;
  const h = 3.9;
  // the outline: 220 evenly spaced dots around a speech bubble
  const path = [];
  const R = 0.72;
  const L = -w / 2;
  const T = h / 2;
  const B = -h / 2 + 0.72;
  const corner = (cx, cy, a0) => {
    for (let i = 0; i <= 14; i++) {
      const a = a0 - (i / 14) * (Math.PI / 2);
      path.push([cx + Math.cos(a) * R, cy + Math.sin(a) * R]);
    }
  };
  corner(L + R, T - R, Math.PI);
  corner(-L - R, T - R, Math.PI / 2);
  corner(-L - R, B + R, 0);
  path.push([L + 1.95, B], [L + 0.95, -h / 2], [L + 1.15, B]);
  corner(L + R, B + R, -Math.PI / 2);
  path.push(path[0]);
  const seg = [];
  let total = 0;
  for (let i = 1; i < path.length; i++) {
    const len = Math.hypot(path[i][0] - path[i - 1][0], path[i][1] - path[i - 1][1]);
    seg.push([path[i - 1], path[i], len, total]);
    total += len;
  }
  const outline = [];
  const m = 220;
  for (let i = 0; i < m; i++) {
    const d = (i / m) * total;
    const s = seg.find((q) => d <= q[3] + q[2]) || seg[seg.length - 1];
    const k = s[2] ? (d - s[3]) / s[2] : 0;
    outline.push([lerp(s[0][0], s[1][0], k), lerp(s[0][1], s[1][1], k), 0, 0.026, 0]);
  }
  // the word: 780 dots
  const tw = w - 0.9;
  const th = B * -1 + T - 0.5;
  const word = halftone({
    w: tw, h: th, count: 1000 - m, floor: 0.5, dot: 0.46,
    draw: (g) => {
      g.fillStyle = "#fff";
      g.textAlign = "center";
      g.textBaseline = "alphabetic";
      const fam = fontOf(lang.font);
      g.scale(0.01, 0.01); // set big, scaled down: tiny sizes round badly
      let size = 200;
      g.font = `700 ${size}px ${fam}`;
      let b = g.measureText(lang.word);
      const bw = b.actualBoundingBoxLeft + b.actualBoundingBoxRight;
      const bh = b.actualBoundingBoxAscent + b.actualBoundingBoxDescent;
      size *= Math.min((tw * 100) / bw, (th * 80) / bh);
      g.font = `700 ${size}px ${fam}`;
      b = g.measureText(lang.word);
      g.fillText(
        lang.word,
        tw * 50 + (b.actualBoundingBoxLeft - b.actualBoundingBoxRight) / 2,
        th * 50 + (b.actualBoundingBoxAscent - b.actualBoundingBoxDescent) / 2
      );
    },
  }).map(([x, y, z, r]) => [x, y + (T + B) / 2, z, Math.min(r, 0.042), 0]);
  return finish(`bubble-${lang.id}`, w, h, [...outline, ...word], {
    rot: (t, p) => [-p.y * 0.12, 0.1 + p.x * 0.2 + Math.sin(t * 0.6) * 0.03],
  });
}

/* ── afternoon: 200 finished posts ────────────────────────── */
function wall() {
  const cols = 20;
  const rows = 10;
  const cw = 0.312;
  const ch = 0.56;
  const r = rng(5);
  const pts = [];
  const cards = [];
  const loose = [];
  const s0 = 0.06;
  for (let j = 0; j < rows; j++)
    for (let i = 0; i < cols; i++) {
      const x = (i - (cols - 1) / 2) * cw;
      const y = ((rows - 1) / 2 - j) * ch;
      const z = -0.05 * x * x * 0.55 + 0.35;
      const k = r();
      const tone = k < 0.42 ? 0 : k < 0.74 ? 0.5 : 1;
      const card = cards.length;
      cards.push([x, y, z]);
      // where the raw article lies before it's a post: a loose drift of text
      const ax = (r() - 0.5) * cols * cw * 1.04;
      const ay = (r() - 0.5) * rows * ch * 1.0;
      const az = (r() - 0.5) * 1.6;
      const rot = (r() - 0.5) * 1.5;
      for (let q = 0; q < 28; q++) {
        const a = q % 4;
        const b = Math.floor(q / 4);
        const image = b < 4;
        pts.push([x + (a - 1.5) * s0, y + (3 - b) * s0, z, image ? 0.0285 : b === 6 && a > 1 ? 0.003 : 0.0165, image ? tone : 0, card]);
        // 28 dots as two short lines of raw text
        const lx = ((q % 14) - 6.5) * 0.036;
        const ly = q < 14 ? 0.035 : -0.035;
        loose.push([ax + lx * Math.cos(rot) - ly * Math.sin(rot), ay + lx * Math.sin(rot) + ly * Math.cos(rot), az]);
      }
    }
  const s = finish("wall", cols * cw, rows * ch, pts);
  s.rot = (t, p) => [-p.y * 0.1, p.x * 0.24];
  let mix = 1;
  const lift = new Float32Array(cards.length);
  s.update = ({ dt, pointer, world, calm }) => {
    const goal = world.posts ? 1 : 0;
    mix = calm ? goal : mix + clamp(goal - mix, -dt * 0.85, dt * 0.85);
    for (let c = 0; c < cards.length; c++) {
      const [x, y] = cards[c];
      const d2 = pointer ? (x - pointer.x) ** 2 + (y - pointer.y) ** 2 : 99;
      const g = Math.exp(-d2 / 0.2) * mix;
      lift[c] += (g - lift[c]) * Math.min(1, dt * 9);
    }
    for (let i = 0; i < s.n; i++) {
      const c = (i / 28) | 0;
      const [x, y] = cards[c];
      const late = ((c % 20) / 20) * 0.45; // left to right, like a press run
      const m = smooth(clamp((mix * 1.45 - late) / 1));
      const up = lift[c];
      const k = 1 + up * 0.62;
      const L = loose[i];
      const j = i * 3;
      s.cur[j] = lerp(L[0], x + (s.base[j] - x) * k, m);
      s.cur[j + 1] = lerp(L[1], y + (s.base[j + 1] - y) * k, m);
      s.cur[j + 2] = lerp(L[2], s.base[j + 2] + up * 1.5, m);
      s.csize[i] = lerp(0.0125, s.size[i] * k, m);
      s.ctint[i] = s.tint[i] * m;
    }
  };
  return s;
}

/* ── golden hour: a timeline that reviews itself ──────────── */
export const CLIPS = 8;
const BAD = 4;
function wave() {
  const r = rng(12);
  const cw = 0.72;
  const gap = 0.1;
  const W = CLIPS * cw + (CLIPS - 1) * gap;
  const pts = [];
  const clip = [];
  const add = (c, ...p) => {
    pts.push(p);
    clip.push(c);
  };
  for (let c = 0; c < CLIPS; c++) {
    const x0 = -W / 2 + c * (cw + gap);
    // the frame: a tiny picture of the day going by
    const fy = 1.52;
    const fh = 0.9;
    const cols = 12;
    const rows = 15;
    const sx = cw / (cols - 1);
    const sy = fh / (rows - 1);
    const sunX = 0.14 + (c / (CLIPS - 1)) * 0.72;
    const sunY = 0.3 + Math.sin((c / (CLIPS - 1)) * Math.PI) * 0.45;
    for (let j = 0; j < rows; j++)
      for (let i = 0; i < cols; i++) {
        const u = i / (cols - 1);
        const v = 1 - j / (rows - 1);
        const edge = i === 0 || j === 0 || i === cols - 1 || j === rows - 1;
        const hill = v < 0.24 + 0.1 * Math.sin(u * 5 + c * 0.8);
        const sun = Math.hypot((u - sunX) * cw, (v - sunY) * fh) < 0.135;
        const size = edge ? 0.02 : sun ? 0.031 : hill ? 0.027 : 0.0085;
        add(c, x0 + i * sx, fy - fh / 2 + v * fh, 0, size, sun && !hill ? 0.5 : 0);
      }
    // its sound: thin bars, grouped like words
    const bars = 13;
    let word = 0;
    for (let b = 0; b < bars; b++) {
      if (word <= 0) word = 2 + Math.floor(r() * 4);
      word--;
      const loud = word === 0 ? 0.12 : 0.35 + r() * 0.95;
      const n = Math.max(1, Math.round(loud / 0.062));
      for (let q = -n; q <= n; q++) add(c, x0 + (b / (bars - 1)) * cw, -0.62 + q * 0.062, 0, 0.0225 * (1 - (Math.abs(q) / (n + 1)) * 0.45), 0);
    }
  }
  // the playhead
  const head = pts.length;
  for (let i = 0; i < 74; i++) add(-1, -W / 2, 2.2 - i * 0.058, 0.12, 0.021, 0.5);

  const s = finish("wave", W, 4.3, pts, { snap: head }); // the playhead moves like a machine, not a flock
  const chaos = new Float32Array(s.n * 3);
  for (let i = 0; i < s.n * 3; i++) chaos[i] = r() - 0.5;
  s.rot = (t, p) => [-p.y * 0.12, -0.1 + p.x * 0.2];
  const badX = -W / 2 + BAD * (cw + gap) + cw / 2;
  let t0 = 0;
  let run = 0;
  let said = "";
  const say = (m) => {
    if (m !== said) emit("review", (said = m));
  };
  s.reset = () => {
    t0 = 0;
    said = "";
  };
  s.update = ({ dt, world, calm }) => {
    if (run !== world.review) {
      run = world.review;
      t0 = 0;
    }
    t0 += dt;
    const t = calm ? 99 : t0;
    const SWEEP = 0.62; // seconds a clip
    const tBad = 0.9 + (BAD + 0.5) * SWEEP;
    const tFix = tBad + 1.1;
    const tOn = tFix + 1.2;
    const tEnd = tOn + (CLIPS - BAD - 0.5) * SWEEP;
    let hx;
    if (t < 0.9) hx = -W / 2;
    else if (t < tBad) hx = lerp(-W / 2, badX, (t - 0.9) / (tBad - 0.9));
    else if (t < tOn) hx = badX;
    else hx = lerp(badX, W / 2, clamp((t - tOn) / (tEnd - tOn)));
    const at = Math.min(CLIPS - 1, Math.floor((hx + W / 2) / (cw + gap)));
    if (t < 0.9) say("Ready to review 8 clips");
    else if (t < tBad) say(`Watching clip ${at + 1} of ${CLIPS}`);
    else if (t < tFix) say(`Clip ${BAD + 1} is out of line`);
    else if (t < tOn) say(`Re-rendering clip ${BAD + 1}`);
    else if (t < tEnd) say(`Watching clip ${at + 1} of ${CLIPS}`);
    else say("All 8 clips pass");

    const wrong = 1 - smooth(clamp((t - tFix - 0.45) / 0.6)); // 1 until it's fixed
    const burst = smooth(clamp((t - tFix) / 0.35)) * wrong;
    const flag = clamp((t - tBad) / 0.2) * wrong;
    for (let i = 0; i < s.n; i++) {
      const j = i * 3;
      const c = clip[i];
      let x = s.base[j];
      let y = s.base[j + 1];
      let z = s.base[j + 2];
      let tint = s.tint[i];
      if (c === BAD) {
        const dx = x - badX;
        const a = 0.1 * wrong;
        x = badX + 0.05 * wrong + dx * Math.cos(a) - y * Math.sin(a) + chaos[j] * burst * 1.7;
        y = y + 0.34 * wrong + dx * Math.sin(a) + chaos[j + 1] * burst * 1.7;
        z += chaos[j + 2] * burst * 2.2;
        tint = lerp(tint, 1, flag);
      } else if (c === -1) {
        x = hx;
      }
      s.cur[j] = x;
      s.cur[j + 1] = y;
      s.cur[j + 2] = z;
      s.ctint[i] = tint;
      s.csize[i] = i >= head && t > tEnd ? 0.008 : s.size[i];
    }
  };
  return s;
}

/* ── dusk: 20 sheets of 1,000 dots, each dot 100 vouchers ─── */
function stack() {
  const pts = [];
  const cols = 40;
  const rows = 25;
  const layers = 20;
  const sp = 0.112;
  for (let l = 0; l < layers; l++)
    for (let j = 0; j < rows; j++)
      for (let i = 0; i < cols; i++) {
        const edge = i === 0 || j === 0 || i === cols - 1 || j === rows - 1;
        pts.push([(i - (cols - 1) / 2) * sp, l - (layers - 1) / 2, (j - (rows - 1) / 2) * sp, edge ? 0.0185 : l === layers - 1 ? 0.0165 : 0.0068, l === layers - 1 ? 0.5 : 0]);
      }
  const s = finish("stack", 5.3, 5.0, pts);
  let gap = 0.09;
  s.rot = (t, p) => [0.46 - p.y * 0.14, 0.52 + Math.sin(t * 0.16) * 0.34 + p.x * 0.3];
  s.update = ({ dt, world, calm }) => {
    const goal = 0.09 + world.spread * 0.19;
    gap = calm ? goal : gap + (goal - gap) * Math.min(1, dt * 5);
    for (let i = 0; i < s.n; i++) s.cur[i * 3 + 1] = s.base[i * 3 + 1] * gap;
  };
  return s;
}

/* ── night: one model, 51 attacks ─────────────────────────── */
export const ATTACKS = 51;
function sphere() {
  const n = 5200;
  const R = 1.72;
  const pts = [];
  for (let i = 0; i < n; i++) {
    const y = 1 - ((i + 0.5) / n) * 2;
    const q = Math.sqrt(1 - y * y);
    const a = i * 2.399963;
    pts.push([Math.cos(a) * q * R, y * R, Math.sin(a) * q * R, 0.0165, 0]);
  }
  const home = [];
  const r = rng(51);
  for (let i = 0; i < ATTACKS; i++) {
    const y = 1 - ((i + 0.5) / ATTACKS) * 2;
    const q = Math.sqrt(1 - y * y);
    const a = i * 2.399963 + 0.4;
    const k = 2.62 + r() * 0.34;
    home.push([Math.cos(a) * q * k, y * k, Math.sin(a) * q * k]);
    pts.push([...home[i], 0.052, 0.5]);
  }
  const s = finish("sphere", 5.6, 5.6, pts);
  s.rot = (t, p) => [0.18 - p.y * 0.2, t * 0.11 + p.x * 0.35];
  const fly = new Float32Array(ATTACKS).fill(-1); // seconds in flight, -1 at rest
  const hits = [];
  let seen = 0;
  let auto = 1.6;
  let next = 0;
  let count = 0;
  s.reset = () => {
    count = 0;
    auto = 1.6;
    emit("attacks", 0);
  };
  const launch = () => {
    for (let k = 0; k < ATTACKS; k++) {
      const i = (next + k * 20) % ATTACKS;
      if (fly[i] < 0) {
        fly[i] = 0;
        next = (i + 20) % ATTACKS;
        return;
      }
    }
  };
  s.update = ({ dt, world, calm }) => {
    if (calm) return;
    if (seen !== world.attack) {
      const burst = Math.min(6, world.attack - seen);
      seen = world.attack;
      for (let k = 0; k < burst; k++) launch();
      auto = 2.4;
    }
    auto -= dt;
    if (auto <= 0) {
      launch();
      auto = 1.5;
    }
    for (let i = 0; i < ATTACKS; i++) {
      const j = (n + i) * 3;
      const h = home[i];
      let k = 1;
      if (fly[i] >= 0) {
        const before = fly[i];
        fly[i] += dt;
        const t = fly[i];
        const len = Math.hypot(h[0], h[1], h[2]);
        const inner = (R + 0.05) / len;
        if (t < 0.5) k = lerp(1, inner, (t / 0.5) ** 2.4);
        else {
          k = lerp(inner, 1, 1 - (1 - clamp((t - 0.5) / 1.1)) ** 3);
          if (before < 0.5) {
            hits.push([h[0] / len, h[1] / len, h[2] / len, 0]);
            if (hits.length > 5) hits.shift();
            count = Math.min(ATTACKS, count + 1);
            emit("attacks", count);
          }
          if (t > 1.6) fly[i] = -1;
        }
      }
      s.cur[j] = h[0] * k;
      s.cur[j + 1] = h[1] * k;
      s.cur[j + 2] = h[2] * k;
      s.csize[n + i] = fly[i] >= 0 ? 0.075 : 0.052;
    }
    for (let q = hits.length - 1; q >= 0; q--) {
      hits[q][3] += dt;
      if (hits[q][3] > 1.7) hits.splice(q, 1);
    }
    for (let i = 0; i < n; i++) {
      const j = i * 3;
      const x = s.base[j] / R;
      const y = s.base[j + 1] / R;
      const z = s.base[j + 2] / R;
      let push = 0;
      let red = 0;
      for (let q = 0; q < hits.length; q++) {
        const h = hits[q];
        const d = Math.sqrt(Math.max(0, 2 - 2 * (x * h[0] + y * h[1] + z * h[2]))); // chord
        const ring = d - h[3] * 1.25;
        if (ring > 0.5 || ring < -0.7) continue;
        const fade = 1 - h[3] / 1.7;
        const e = Math.exp(-ring * ring * 26) * fade;
        push += e * 0.24;
        red += Math.exp(-d * d * 9) * fade * fade + e * 0.4;
      }
      const k = 1 + push;
      s.cur[j] = s.base[j] * k;
      s.cur[j + 1] = s.base[j + 1] * k;
      s.cur[j + 2] = s.base[j + 2] * k;
      s.ctint[i] = Math.min(0.5, red * 0.5);
      s.csize[i] = s.size[i] * (1 + Math.min(1, push * 5));
    }
  };
  return s;
}

/* ── late night: every dot a star ─────────────────────────── */
function stars() {
  const r = rng(404);
  const pts = [];
  const g = () => (r() + r() + r() - 1.5) / 1.5;
  for (let i = 0; i < N; i++) {
    let x;
    let y;
    if (i < N * 0.55) {
      // the milky way: a soft slanted band
      const u = (r() - 0.5) * 30;
      const v = g() * (1.5 + 0.5 * Math.sin(u * 0.6));
      x = u * 0.92 - v * 0.38;
      y = u * 0.38 + v * 0.92 + 0.4;
    } else {
      x = (r() - 0.5) * 27;
      y = (r() - 0.5) * 12;
    }
    const m = r();
    const size = m > 0.9975 ? 0.026 : m > 0.975 ? 0.016 : 0.0045 + r() * 0.0065;
    pts.push([x, y, (r() - 0.5) * 3, size, m > 0.9965 ? 0.5 : 0]);
  }
  return finish("stars", 10, 10, pts, { full: true, twinkle: 1, rot: (t, p) => [-p.y * 0.012, p.x * 0.02] });
}

/* ── sunrise again: all 20,000 dots make the sun ──────────── */
function sun() {
  const pts = [];
  const R = 2.55;
  for (let i = 0; i < N; i++) {
    const k = Math.sqrt((i + 0.5) / N);
    const a = i * 2.399963;
    pts.push([Math.cos(a) * k * R, Math.sin(a) * k * R, 0, 0.0128 + 0.0012 * k, 0]);
  }
  const s = finish("sun", R * 2, R * 2, pts);
  s.rot = (t, p) => [-p.y * 0.1, p.x * 0.12];
  s.update = ({ t, calm }) => {
    if (calm) return;
    for (let i = 0; i < N; i++) {
      const k = Math.sqrt((i + 60) / (N + 60));
      const b = 1 + 0.018 * Math.sin(t * 1.1 - k * 7);
      s.cur[i * 3] = s.base[i * 3] * b;
      s.cur[i * 3 + 1] = s.base[i * 3 + 1] * b;
    }
  };
  return s;
}

/* ── the other seven projects, as constellations of dots ──── */
function icon(slug) {
  const c = CONSTELLATIONS[slug];
  const S = 4.9 / 100;
  const P = ([x, y]) => [(x - 50) * S, (50 - y) * S];
  const r = rng(slug.length * 77);
  const pts = [];
  c.lines.forEach(([a, b]) => {
    const [x1, y1] = P(c.pts[a]);
    const [x2, y2] = P(c.pts[b]);
    const len = Math.hypot(x2 - x1, y2 - y1);
    const m = Math.round(len / 0.052);
    for (let i = 0; i <= m; i++)
      for (let q = 0; q < 3; q++) {
        const off = (r() + r() - 1) * 0.055;
        pts.push([
          lerp(x1, x2, i / m) + (off * (y2 - y1)) / len,
          lerp(y1, y2, i / m) - (off * (x2 - x1)) / len,
          (r() - 0.5) * 0.5,
          0.009 + r() * 0.013,
          0,
        ]);
      }
  });
  c.pts.forEach((p) => {
    const [x, y] = P(p);
    for (let i = 0; i < 46; i++) {
      const k = Math.sqrt(i / 46) * 0.105;
      const a = i * 2.399963;
      pts.push([x + Math.cos(a) * k, y + Math.sin(a) * k, 0.1, 0.0125, 0.5]);
    }
  });
  return finish(`icon-${slug}`, 4.9, 4.9, pts, { rot: (t, p) => [-p.y * 0.16, Math.sin(t * 0.35) * 0.16 + p.x * 0.26] });
}

/* ── a slow wave of light, so still pictures stay alive ───── */
const shimmer = (s) => {
  const reach = s.w + s.h;
  s.update = ({ since, calm }) => {
    if (calm) return;
    const front = ((since * 1.5) % (reach + 5)) - reach / 2 - 1;
    for (let i = 0; i < s.n; i++) {
      const d = s.base[i * 3] - s.base[i * 3 + 1] * 0.6 - front;
      s.csize[i] = s.size[i] * (1 + 0.42 * Math.exp(-d * d * 3));
    }
  };
  s.rot = (t, p) => [-p.y * 0.12, -0.08 + p.x * 0.22 + Math.sin(t * 0.5) * 0.04];
  return s;
};

/* ── a number, as big as it will go ───────────────────────── */
function num(text) {
  const font = `700 200px ${fontOf("--font-anek")}`;
  const g0 = document.createElement("canvas").getContext("2d");
  g0.font = font;
  const b = g0.measureText(text);
  const bw = b.actualBoundingBoxLeft + b.actualBoundingBoxRight;
  const bh = b.actualBoundingBoxAscent + b.actualBoundingBoxDescent;
  const k = Math.min(5.7 / bw, 2.6 / bh);
  const w = bw * k + 0.1;
  const h = bh * k + 0.1;
  const pts = halftone({
    w, h, gap: 0.066, floor: 0.5, dot: 0.47, res: 80,
    draw: (g) => {
      g.fillStyle = "#fff";
      g.font = font;
      g.translate(0.05, 0.05);
      g.scale(k, k);
      g.fillText(text, b.actualBoundingBoxLeft, b.actualBoundingBoxAscent);
    },
  });
  return shimmer(finish(`num-${text}`, w, h, pts));
}

/* ── one picture per step, drawn in glyphs.js ─────────────── */
function glyph(key) {
  const S = 4.5;
  const pts = halftone({
    w: S, h: S, gap: 0.064, res: 80,
    tintOf: (x, y, v, blue) => (blue > 0.5 ? 0.5 : 0),
    draw: (g) => {
      g.scale(S / 100, S / 100);
      drawGlyph(g, key);
    },
  });
  return shimmer(finish(`g-${key}`, S, S, pts));
}

/* ── birds: a loose flock turning over the city ───────────── */
function flock() {
  const n = 640;
  const r = rng(77);
  const g = () => r() + r() + r() - 1.5;
  const pts = Array.from({ length: n }, () => [g(), g(), g(), 0.014 + r() * 0.015, 0]);
  const s = finish("flock", 10, 4, pts, { full: true });
  s.update = ({ t, world, calm }) => {
    const time = calm ? 8 : t;
    const wide = (world.halfW || 8) * 0.62;
    for (let i = 0; i < n; i++) {
      const j = i * 3;
      const [u, v, w] = [s.base[j], s.base[j + 1], s.base[j + 2]];
      const q = time * 0.15 - u * 0.62; // each bird follows the ones ahead
      const roll = Math.sin(time * 0.31 + u * 0.9) * 1.3;
      const thick = 0.62 + 0.34 * Math.sin(time * 0.4 + u * 2.1);
      s.cur[j] = Math.sin(q) * wide + (v * Math.cos(roll) - w * Math.sin(roll)) * thick;
      s.cur[j + 1] = -2.25 - world.tilt * 4.4 + Math.sin(q * 2.3) * 0.3 + (v * Math.sin(roll) + w * Math.cos(roll)) * thick * 0.8;
      s.cur[j + 2] = w;
      s.csize[i] = s.size[i] * (0.75 + 0.35 * Math.sin(time * 9 + i)); // wingbeats
    }
  };
  return s;
}

const lake = () => finish("lake", 1, 1, []);

const BUILD = { lake, flock, name, letter, readers, wall, wave, stack, sphere, stars, sun };
const cache = {};
export function getShape(key) {
  if (cache[key]) return cache[key];
  if (key.startsWith("bubble-")) return (cache[key] = bubble(key.slice(7)));
  if (key.startsWith("num-")) return (cache[key] = num(key.slice(4)));
  if (key.startsWith("g-")) return (cache[key] = glyph(key.slice(2)));
  if (key.startsWith("icon-")) return (cache[key] = icon(key.slice(5)));
  return (cache[key] = (BUILD[key] || lake)());
}
export const forgetShape = (key) => delete cache[key];
