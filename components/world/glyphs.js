/* ============================================================
   Small pictures for the dots to draw, one per step.
   Each is drawn on a 100 × 100 board. `v` is how big the dots are
   (0 rubs out, about 0.15 is a pale panel, 1 is solid) and `hot`
   sets them in the time of day's second colour.
   ============================================================ */
const PALE = 0.15;

function pen(g) {
  const ink = (v, hot) => `rgb(${Math.round(v * 255)},0,${hot ? 255 : 0})`;
  const p = {
    path(fn, v = 1, hot) {
      g.fillStyle = ink(v, hot);
      g.beginPath();
      fn(g);
      g.fill();
    },
    box: (x, y, w, h, r = 3, v = 1, hot) => p.path(() => g.roundRect(x, y, w, h, r), v, hot),
    disc: (x, y, r, v = 1, hot) => p.path(() => g.arc(x, y, r, 0, 7), v, hot),
    poly: (pts, v = 1, hot) => p.path(() => (pts.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))), g.closePath()), v, hot),
    trace(fn, width, v = 1, hot) {
      g.strokeStyle = ink(v, hot);
      g.lineWidth = width;
      g.lineCap = g.lineJoin = "round";
      g.beginPath();
      fn(g);
      g.stroke();
    },
    line: (pts, width, v = 1, hot) => p.trace(() => pts.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))), width, v, hot),
    arc: (x, y, r, a, b, width, v = 1, hot) => p.trace(() => g.arc(x, y, r, a, b), width, v, hot),
    rows(x, y, w, n, gap, h = 3.4, v = 1) {
      for (let i = 0; i < n; i++) p.box(x, y + i * gap, i === n - 1 && n > 1 ? w * 0.62 : w, h, h / 2, v);
    },
    // a panel: pale inside, solid edge
    panel(x, y, w, h, r = 4, edge = 4) {
      p.box(x, y, w, h, r, 1);
      p.box(x + edge, y + edge, w - edge * 2, h - edge * 2, Math.max(1, r - 2), 0);
      p.box(x + edge, y + edge, w - edge * 2, h - edge * 2, Math.max(1, r - 2), PALE);
    },
    turn(deg, x, y, fn) {
      g.save();
      g.translate(x, y);
      g.rotate((deg * Math.PI) / 180);
      g.translate(-x, -y);
      fn();
      g.restore();
    },
    person(x, y, k, v = 1, hot) {
      p.disc(x, y, 13 * k, v, hot);
      p.path(() => g.roundRect(x - 23 * k, y + 18 * k, 46 * k, 36 * k, [21 * k, 21 * k, 4 * k, 4 * k]), v, hot);
    },
    arrow(x, y, k) {
      const a = [[0, 0], [0, 35], [9, 27], [15, 41], [23, 37.5], [17, 24], [29, 24]].map(([u, w]) => [x + u * k, y + w * k]);
      p.line([...a, a[0]], 9, 0);
      p.poly(a, 1, true);
    },
    star(x, y, r, v = 1, hot) {
      p.path(() => {
        for (let i = 0; i < 4; i++) {
          const a = (i * Math.PI) / 2 - Math.PI / 2;
          const b = a + Math.PI / 2;
          if (!i) g.moveTo(x + Math.cos(a) * r, y + Math.sin(a) * r);
          g.quadraticCurveTo(x + Math.cos(a + Math.PI / 4) * r * 0.16, y + Math.sin(a + Math.PI / 4) * r * 0.16, x + Math.cos(b) * r, y + Math.sin(b) * r);
        }
      }, v, hot);
    },
  };
  return p;
}

const tee = (x, y, k) =>
  [[34, 10], [42, 17], [58, 17], [66, 10], [95, 28], [84, 50], [73, 44], [73, 92], [27, 92], [27, 44], [16, 50], [5, 28]].map(([u, w]) => [x + (u - 50) * k, y + (w - 50) * k]);

const DRAW = {
  papers(p) {
    p.turn(-13, 40, 60, () => p.box(12, 18, 48, 64, 3, 0.4));
    p.turn(11, 60, 60, () => (p.box(40, 13, 52, 68, 4, 0), p.box(43, 16, 46, 62, 3, 0.4)));
    p.box(23, 6, 56, 85, 5, 0); // nothing peeks out above the front page
    p.box(26, 20, 50, 68, 3, PALE);
    p.box(31, 25, 40, 10, 1.5);
    p.box(31, 40, 18, 20, 1.5, 1, true);
    p.rows(53, 40, 18, 3, 7.6);
    p.rows(31, 66, 40, 3, 7);
  },
  search(p) {
    p.box(10, 8, 60, 78, 4, PALE);
    p.rows(18, 17, 44, 8, 8.4, 3.6);
    p.disc(62, 56, 26, 0);
    p.line([[78, 72], [91, 86]], 15, 0);
    p.disc(62, 56, 15, PALE);
    p.arc(62, 56, 19, 0, 7, 7, 1, true);
    p.line([[77, 71], [91, 86]], 9, 1, true);
  },
  write(p) {
    p.box(8, 12, 64, 78, 4, PALE);
    p.rows(17, 24, 44, 2, 11, 4.4);
    p.rows(17, 49, 26, 3, 11, 4.4);
    p.line([[88, 22], [52, 62]], 20, 0);
    p.line([[87, 23], [61, 52]], 12, 1, true);
    p.poly([[56, 48.5], [64.5, 56.5], [50, 64]]);
  },
  check(p) {
    p.person(38, 26, 1.22);
    p.disc(70, 68, 27, 0);
    p.disc(70, 68, 22, 1, true);
    p.line([[59.5, 68.5], [67, 76], [81, 60]], 6.5, 0);
  },
  mail(p) {
    p.panel(6, 22, 88, 60, 6, 5);
    p.line([[10, 27], [50, 58], [90, 27]], 6);
    p.disc(86, 22, 16, 0);
    p.disc(86, 22, 11.5, 1, true);
  },
  chat(p) {
    p.box(6, 8, 74, 50, 13);
    p.poly([[20, 52], [20, 76], [42, 56]]);
    p.rows(19, 21, 48, 3, 9.6, 4.6, 0);
    p.box(45, 60, 52, 33, 14, 0);
    p.box(48.5, 63.5, 45, 26, 11, 1, true);
    [59.5, 71, 82.5].forEach((x) => p.disc(x, 76.5, 3.4, 0));
  },
  split(p) {
    [18, 50, 82].forEach((y) => p.line([[36, 50], [48, 50], [54, y], [64, y]], 3.6, 0.6));
    p.box(4, 26, 34, 48, 4);
    p.rows(10, 34, 22, 5, 7.6, 3.4, 0);
    [18, 50, 82].forEach((y, i) => (p.box(61, y - 13, 35, 26, 4, 1, i === 1), p.rows(67, y - 6, 23, 2, 8.4, 3.6, 0)));
  },
  join(p) {
    [18, 50, 82].forEach((y) => p.line([[36, y], [46, y], [52, 50], [64, 50]], 3.6, 0.6));
    [18, 50, 82].forEach((y) => (p.box(4, y - 13, 35, 26, 4), p.rows(10, y - 6, 23, 2, 8.4, 3.6, 0)));
    p.box(62, 26, 34, 48, 4, 1, true);
    p.rows(68, 34, 22, 5, 7.6, 3.4, 0);
  },
  gauge(p) {
    const a = Math.PI * 1.78;
    p.arc(50, 64, 39, Math.PI, Math.PI * 2, 12, 0.3);
    p.arc(50, 64, 39, Math.PI, a, 12);
    p.line([[50, 64], [50 + Math.cos(a) * 27, 64 + Math.sin(a) * 27]], 6, 1, true);
    p.disc(50, 64, 8, 1, true);
    p.box(28, 82, 44, 6, 3);
  },
  photo(p) {
    p.panel(5, 13, 90, 74, 5, 4.5);
    p.disc(68, 37, 10, 1, true);
    p.poly([[9, 83], [9, 66], [33, 38], [54, 64], [66, 52], [91, 74], [91, 83]]);
  },
  phone(p) {
    p.box(26, 2, 48, 96, 9);
    p.box(31, 9, 38, 79, 3, 0);
    p.box(31, 9, 38, 79, 3, PALE);
    p.box(35, 13, 30, 36, 2.5, 1, true);
    p.rows(35, 55, 30, 4, 7.6, 3.8);
  },
  film(p) {
    p.box(3, 16, 94, 68, 5);
    for (let i = 0; i < 7; i++) (p.box(9.5 + i * 12.4, 20.5, 6.6, 6, 1.5, 0), p.box(9.5 + i * 12.4, 73.5, 6.6, 6, 1.5, 0));
    p.box(10, 32, 80, 36, 2, 0);
    p.box(10, 32, 80, 36, 2, PALE);
    p.poly([[42, 37.5], [42, 62.5], [64, 50]], 1, true);
  },
  strip(p) {
    [0.22, 0.55, 1].forEach((v, i) => p.box(3 + i * 33, 22, 28, 40, 3, v, i === 2));
    p.box(3, 76, 94, 5, 2.5, 0.35);
    p.box(3, 76, 66, 5, 2.5);
    p.disc(69, 78.5, 7);
  },
  sound(p) {
    [18, 34, 22, 52, 74, 44, 30, 62, 88, 56, 34, 48, 70, 38, 20, 12].forEach((h, i) => p.box(3 + i * 6, 50 - h / 2, 4, h, 2, 1, i > 5 && i < 11));
  },
  plan(p) {
    [58, 44, 52, 36].forEach((w, i) => {
      const y = 9 + i * 22;
      p.box(8, y, 16, 16, 4, 1, i < 2);
      if (i < 2) p.line([[12, y + 8.4], [15.2, y + 11.6], [20.4, y + 5]], 2.8, 0);
      else p.box(12, y + 4, 8, 8, 1.5, 0);
      p.box(34, y + 4, w, 8, 4);
    });
  },
  eye(p) {
    const lid = (k) => (g) => {
      g.moveTo(50 - 47 * k, 50);
      g.quadraticCurveTo(50, 50 - 66 * k, 50 + 47 * k, 50);
      g.quadraticCurveTo(50, 50 + 66 * k, 50 - 47 * k, 50);
    };
    p.path(lid(1));
    p.path(lid(0.83), 0);
    p.path(lid(0.83), PALE);
    p.disc(50, 50, 17, 1, true);
    p.disc(50, 50, 7, 0);
  },
  play(p) {
    p.disc(50, 50, 44);
    p.poly([[37, 24], [37, 76], [80, 50]], 0);
    p.poly([[42, 32], [42, 68], [71, 50]], 1, true);
  },
  invoice(p) {
    const edge = [[18, 4], [82, 4], [82, 92], [71.3, 84], [60.6, 92], [50, 84], [39.3, 92], [28.6, 84], [18, 92]];
    p.poly(edge, PALE);
    p.line([...edge, edge[0]], 4);
    p.line([[38, 17], [62, 17]], 5, 1, true);
    p.line([[38, 27], [62, 27]], 5, 1, true);
    p.trace((g) => (g.moveTo(38, 17), g.lineTo(45, 17), g.arc(45, 27, 10, -Math.PI / 2, Math.PI / 2), g.lineTo(38, 37), g.lineTo(57, 53)), 5, 1, true);
    p.rows(30, 63, 40, 2, 9, 4);
  },
  devices(p) {
    p.panel(3, 14, 70, 50, 5, 4.5);
    p.box(30, 64, 16, 9, 0);
    p.box(20, 73, 36, 5.5, 2.5);
    p.rows(13, 25, 34, 4, 8, 3.8);
    p.box(58, 32, 40, 62, 9, 0);
    p.box(62, 36, 32, 54, 6, 1, true);
    p.box(66.5, 42, 23, 38, 2, 0);
    p.rows(69.5, 47, 17, 4, 7.6, 3.6);
  },
  people(p) {
    p.person(22, 34, 0.86, 0.5);
    p.person(78, 34, 0.86, 0.5);
    p.disc(50, 32, 20, 0);
    p.box(20, 48, 60, 50, 27, 0);
    p.person(50, 32, 1.12, 1, true);
  },
  bolt: (p) => p.poly([[60, 3], [18, 57], [46, 57], [36, 97], [82, 40], [54, 40], [68, 3]], 1, true),
  send(p) {
    p.poly([[4, 48], [96, 8], [70, 92], [45, 64]]);
    p.line([[96, 8], [45, 64]], 4.5, 0);
    p.poly([[45, 68], [47, 95], [61, 81]], 1, true);
  },
  grid(p) {
    for (let i = 0; i < 9; i++) p.box(7 + (i % 3) * 31, 7 + Math.floor(i / 3) * 31, 24, 24, 6, i % 4 === 2 ? 0.45 : 1, i === 4 || i === 6);
  },
  rank: (p) => [90, 70, 54, 38, 24].forEach((w, i) => p.box(5, 8 + i * 18, w, 12, 3, 1, i === 0)),
  shirt(p) {
    p.poly(tee(50, 50, 1));
    p.disc(50, 11, 10, 0);
    p.box(27, 55, 46, 9, 0, 1, true);
  },
  person(p) {
    p.person(50, 34, 1.12);
    [[6, 6, 1, 1], [94, 6, -1, 1], [6, 94, 1, -1], [94, 94, -1, -1]].forEach(([x, y, a, b]) => p.line([[x + 16 * a, y], [x, y], [x, y + 16 * b]], 5.5, 1, true));
  },
  wearing(p) {
    p.disc(50, 17, 14);
    p.poly(tee(50, 66, 0.72), 1, true);
    p.disc(50, 37.5, 8, 0);
  },
  spark(p) {
    p.star(42, 54, 41);
    p.star(80, 20, 18, 1, true);
    p.star(82, 80, 13, 1, true);
  },
  palette: (p) => [0.2, 0.42, 0.7, 1, 1].forEach((v, i) => p.box(4 + i * 19, 14 + (i % 2) * 6, 15.5, 66, 5, v, i === 4 || i === 1)),
  browser(p) {
    p.panel(4, 11, 92, 78, 6, 4);
    p.path((g) => g.roundRect(4, 11, 92, 17, [6, 6, 0, 0]));
    [13, 22, 31].forEach((x) => p.disc(x, 19.5, 2.9, 0));
    p.rows(14, 38, 34, 4, 10.4, 4.4);
    p.box(56, 38, 31, 38, 3, 1, true);
  },
  cursor(p) {
    p.box(5, 24, 90, 34, 17);
    p.rows(20, 36.2, 28, 1, 1, 5.6, 0);
    p.arrow(56, 42, 1.28);
  },
  cup(p) {
    p.box(28, 5, 44, 9, 3.5);
    p.box(22, 16, 56, 9, 3.5);
    p.poly([[26, 28.5], [74, 28.5], [67, 95], [33, 95]]);
    p.poly([[25, 43], [75, 43], [72, 72], [28, 72]], 0);
    p.poly([[27.8, 46], [72.2, 46], [69.8, 69], [30.2, 69]], 1, true);
  },
  data(p) {
    [66, 43, 20].forEach((y, i) => {
      p.path((g) => (g.ellipse(50, y + 15, 37, 12, 0, 0, Math.PI), g.lineTo(13, y), g.ellipse(50, y, 37, 12, 0, Math.PI, 0, true), g.lineTo(87, y + 15)));
      p.path((g) => g.ellipse(50, y - 3, 39, 13, 0, 0, 7), 0);
      if (i === 2) p.path((g) => g.ellipse(50, y - 4, 37, 11.5, 0, 0, 7), 1, true);
    });
  },
  tap(p) {
    p.arc(50, 50, 43, 0, 7, 5, 0.32);
    p.arc(50, 50, 30, 0, 7, 6, 0.62);
    p.disc(50, 50, 17, 1, true);
  },
  sunrise(p) {
    p.disc(50, 56, 24, 1, true);
    p.box(0, 60, 100, 40, 0, 0);
    for (let i = 0; i < 7; i++) {
      const a = Math.PI * (1 + (i + 0.5) / 7);
      p.line([[50 + Math.cos(a) * 32, 56 + Math.sin(a) * 32], [50 + Math.cos(a) * 43, 56 + Math.sin(a) * 43]], 5);
    }
    p.box(4, 64, 92, 5, 2.5);
    p.box(20, 75, 60, 5, 2.5, 0.7);
    p.box(33, 86, 34, 5, 2.5, 0.45);
  },
  windows(p) {
    p.panel(3, 6, 64, 54, 5, 4);
    p.path((g) => g.roundRect(3, 6, 64, 13, [5, 5, 0, 0]));
    p.rows(12, 27, 30, 3, 9, 4);
    p.box(26, 32, 74, 66, 8, 0);
    p.panel(30, 36, 66, 58, 5, 4);
    p.path((g) => g.roundRect(30, 36, 66, 14, [5, 5, 0, 0]), 1, true);
    p.rows(39, 59, 46, 3, 10, 4.4);
  },
  folder(p) {
    p.box(5, 14, 42, 26, 6);
    p.box(5, 24, 90, 40, 6);
    p.box(3, 38, 94, 54, 7, 0);
    p.box(5, 42, 90, 46, 6, 1, true);
  },
  bot(p) {
    p.line([[50, 10], [50, 24]], 5);
    p.disc(50, 8, 7, 1, true);
    p.box(3, 40, 7.5, 22, 3.5);
    p.box(89.5, 40, 7.5, 22, 3.5);
    p.box(14, 22, 72, 58, 15);
    [35, 65].forEach((x) => (p.disc(x, 46, 11, 0), p.disc(x, 46, 6.6, 1, true)));
    p.box(35, 64, 30, 5.6, 2.8, 0);
    p.path((g) => g.roundRect(30, 85, 40, 12, [9, 9, 0, 0]));
  },
  gear(p) {
    p.path((g) => {
      for (let i = 0; i < 32; i++) {
        const a = ((i - 0.5) / 32) * Math.PI * 2;
        const r = i % 4 < 2 ? 46 : 35;
        g.lineTo(50 + Math.cos(a) * r, 50 + Math.sin(a) * r);
      }
    });
    p.disc(50, 50, 19, 0);
    p.disc(50, 50, 12, 1, true);
  },
  shield(p) {
    const s = (k) => (g) => {
      const q = (x, y) => [50 + (x - 50) * k, 49 + (y - 49) * k];
      g.moveTo(...q(50, 3));
      g.quadraticCurveTo(...q(70, 15), ...q(89, 16));
      g.quadraticCurveTo(...q(92, 72), ...q(50, 97));
      g.quadraticCurveTo(...q(8, 72), ...q(11, 16));
      g.quadraticCurveTo(...q(30, 15), ...q(50, 3));
    };
    p.path(s(1));
    p.path(s(0.86), 0);
    p.path(s(0.86), PALE);
    p.line([[32, 50], [45, 63], [69, 36]], 9, 1, true);
  },
  cap(p) {
    p.poly([[23, 48], [23, 70], [50, 83], [77, 70], [77, 48], [50, 60]]);
    p.poly([[50, 10], [99, 33], [50, 58], [1, 33]], 0);
    p.poly([[50, 14], [95, 34], [50, 54], [5, 34]]);
    p.line([[90, 38], [90, 66]], 4, 1, true);
    p.disc(90, 72, 6, 1, true);
  },
  trophy(p) {
    p.arc(24, 26, 14, 0, 7, 5.5, 0.6);
    p.arc(76, 26, 14, 0, 7, 5.5, 0.6);
    p.path((g) => (g.moveTo(23, 6), g.lineTo(77, 6), g.quadraticCurveTo(76, 56, 50, 62), g.quadraticCurveTo(24, 56, 23, 6)));
    p.star(50, 30, 19, 0);
    p.star(50, 30, 14, 1, true);
    p.box(45, 60, 10, 18, 0);
    p.box(28, 78, 44, 8, 2);
    p.box(22, 88, 56, 8, 2);
  },
};

export function drawGlyph(g, key) {
  (DRAW[key] || DRAW.spark)(pen(g));
}
