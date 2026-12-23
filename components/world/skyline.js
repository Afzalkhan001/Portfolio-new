/* ============================================================
   Hyderabad, drawn as two flat silhouettes on one canvas.
   R channel: the near city (Old City roofs, Charminar, the cable
              bridge, HITEC City)
   G and A:   windows. Each has its own id, so they can light up
              one by one at dusk. There are exactly 50.
   B channel: the far Deccan ridge with its balanced boulders.
   ============================================================ */

export const SKY_W = 30; // units across
export const SKY_H = 3.2; // units tall
const PX = 160; // pixels per unit

function rng(seed) {
  let s = seed;
  return () => {
    s = (s * 1664525 + 1013904223) % 4294967296;
    return s / 4294967296;
  };
}

export function drawSkyline() {
  const W = SKY_W * PX;
  const H = Math.round(SKY_H * PX);
  const make = () => {
    const c = document.createElement("canvas");
    c.width = W;
    c.height = H;
    const g = c.getContext("2d", { willReadFrequently: true });
    g.fillStyle = "#fff";
    g.strokeStyle = "#fff";
    g.lineCap = "round";
    // origin at the horizon's centre, y up, in units
    g.setTransform(PX, 0, 0, -PX, W / 2, H);
    return [c, g];
  };
  const [near, n] = make();
  const [win, w] = make();
  const [far, f] = make();

  const rect = (g, x, y, a, b) => g.fillRect(x, y, a, b);
  const poly = (g, pts) => {
    g.beginPath();
    pts.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y)));
    g.closePath();
    g.fill();
  };
  const oval = (g, x, y, a, b = a, r = 0) => {
    g.beginPath();
    g.ellipse(x, y, a, b, r, 0, Math.PI * 2);
    g.fill();
  };

  /* an onion dome with a finial: x centre, y base, r half-width */
  const dome = (g, x, y, r, tall = 1.25) => {
    g.beginPath();
    g.moveTo(x - r * 0.82, y);
    g.bezierCurveTo(x - r * 1.25, y + r * 0.62, x - r * 0.7, y + r * tall, x, y + r * (tall + 0.42));
    g.bezierCurveTo(x + r * 0.7, y + r * tall, x + r * 1.25, y + r * 0.62, x + r * 0.82, y);
    g.closePath();
    g.fill();
    rect(g, x - r * 0.05, y + r * (tall + 0.3), r * 0.1, r * 0.5);
  };

  /* a minaret with balconies: x centre, h to the dome's base */
  const minaret = (g, x, y, h, t, rings) => {
    poly(g, [[x - t, y], [x + t, y], [x + t * 0.72, y + h], [x - t * 0.72, y + h]]);
    rings.forEach((k) => {
      const yy = y + h * k;
      poly(g, [[x - t * 0.9, yy - t * 0.55], [x + t * 0.9, yy - t * 0.55], [x + t * 1.6, yy], [x - t * 1.6, yy]]);
      rect(g, x - t * 1.6, yy, t * 3.2, t * 0.5);
    });
    dome(g, x, y + h, t * 1.12, 1.2);
  };

  /* a pointed (Indo-Persian) arch, cut out of what's already drawn */
  const archCut = (g, x, y, half, spring, peak) => {
    g.save();
    g.globalCompositeOperation = "destination-out";
    g.beginPath();
    g.moveTo(x - half, y - 0.02);
    g.lineTo(x - half, y + spring);
    g.bezierCurveTo(x - half, y + spring + (peak - spring) * 0.62, x - half * 0.42, y + peak * 0.93, x, y + peak);
    g.bezierCurveTo(x + half * 0.42, y + peak * 0.93, x + half, y + spring + (peak - spring) * 0.62, x + half, y + spring);
    g.lineTo(x + half, y - 0.02);
    g.closePath();
    g.fill();
    g.restore();
  };

  /* ── far: the Deccan ridge ──────────────────────────────── */
  {
    const r = rng(7);
    f.beginPath();
    f.moveTo(-SKY_W / 2, 0);
    for (let x = -SKY_W / 2; x <= SKY_W / 2; x += 0.1) {
      const y =
        0.62 +
        0.3 * Math.sin(x * 0.42 + 1.1) +
        0.16 * Math.sin(x * 0.95 + 0.3) +
        0.05 * Math.sin(x * 2.7) +
        0.03 * Math.sin(x * 6.1);
      f.lineTo(x, Math.max(0.22, y));
    }
    f.lineTo(SKY_W / 2, 0);
    f.closePath();
    f.fill();
    // piles of granite boulders resting on the high points
    const ridge = (x) => Math.max(0.22, 0.62 + 0.3 * Math.sin(x * 0.42 + 1.1) + 0.16 * Math.sin(x * 0.95 + 0.3) + 0.05 * Math.sin(x * 2.7));
    const rock = (x, y, a, b, tilt) => {
      const c = Math.cos(tilt);
      const s = Math.sin(tilt);
      const pts = [];
      for (let i = 0; i < 9; i++) {
        const t = (i / 9) * Math.PI * 2 + r() * 0.35;
        const k = 0.88 + r() * 0.2;
        const u = Math.sign(Math.cos(t)) * Math.abs(Math.cos(t)) ** 0.7 * a * k;
        const v = Math.sign(Math.sin(t)) * Math.abs(Math.sin(t)) ** 0.7 * b * k;
        pts.push([x + u * c - v * s, y + u * s + v * c]);
      }
      f.beginPath();
      pts.forEach((q, i) => {
        const n2 = pts[(i + 1) % pts.length];
        const mx = (q[0] + n2[0]) / 2;
        const my = (q[1] + n2[1]) / 2;
        if (!i) f.moveTo((pts[pts.length - 1][0] + q[0]) / 2, (pts[pts.length - 1][1] + q[1]) / 2);
        f.quadraticCurveTo(q[0], q[1], mx, my);
      });
      f.closePath();
      f.fill();
    };
    [-13.2, -11.4, -8.6, -5.1, 1.5, 3.0, 6.6, 13.4].forEach((cx) => {
      const base = ridge(cx);
      rock(cx - 0.2, base + 0.03, 0.2, 0.12, -0.12);
      rock(cx + 0.2, base + 0.02, 0.24, 0.13, 0.1);
      rock(cx + 0.03, base + 0.21, 0.23, 0.09, 0.16);
      if (r() > 0.35) rock(cx - 0.07, base + 0.36, 0.1, 0.07, -0.2);
    });
    // hazy towers of the western suburbs
    for (let i = 0; i < 15; i++) {
      const x = 8.4 + i * 0.44 + r() * 0.1;
      rect(f, x, 0, 0.2 + r() * 0.16, 0.6 + r() * 0.55);
    }
  }

  /* ── near: the Old City's flat roofs ────────────────────── */
  const windows = [];
  {
    const r = rng(23);
    let x = -SKY_W / 2;
    while (x < SKY_W / 2) {
      const ww = 0.34 + r() * 0.52;
      const charminar = x > 0.4 && x < 6.0;
      const h = charminar ? 0.14 + r() * 0.12 : 0.22 + r() * 0.26;
      rect(n, x, 0, ww + 0.02, h);
      rect(n, x - 0.02, h - 0.015, ww + 0.06, 0.035); // parapet
      const k = r();
      if (!charminar) {
        if (k < 0.3) {
          // a rooftop water tank on legs
          const tx = x + ww * 0.55;
          rect(n, tx - 0.055, h, 0.015, 0.08);
          rect(n, tx + 0.04, h, 0.015, 0.08);
          n.beginPath();
          n.roundRect(tx - 0.075, h + 0.075, 0.15, 0.115, 0.03);
          n.fill();
        } else if (k < 0.48) {
          rect(n, x + ww * 0.3, h, 0.17, 0.12); // stair head
        } else if (k < 0.58) {
          rect(n, x + ww * 0.4, h, 0.012, 0.3); // aerial
          rect(n, x + ww * 0.4 - 0.06, h + 0.22, 0.132, 0.01);
          rect(n, x + ww * 0.4 - 0.04, h + 0.27, 0.092, 0.01);
        }
      }
      const cols = Math.floor(ww / 0.15);
      for (let c = 0; c < cols; c++)
        for (let q = 0; q < Math.floor((h - 0.08) / 0.15); q++)
          windows.push([x + 0.07 + c * 0.15, 0.06 + q * 0.15, 0.05, 0.065]);
      x += ww;
    }

    // coconut palms
    const palm = (px, h, s) => {
      n.lineWidth = 0.028 * s;
      n.beginPath();
      n.moveTo(px, 0);
      n.quadraticCurveTo(px + 0.05 * s, h * 0.5, px + 0.12 * s, h);
      n.stroke();
      n.lineWidth = 0.022 * s;
      for (let i = 0; i < 9; i++) {
        const a = -0.35 + (i / 8) * (Math.PI + 0.7);
        const len = 0.3 * s;
        const ex = px + 0.12 * s + Math.cos(a) * len;
        const ey = h + Math.sin(a) * len * 0.62 - 0.08 * s;
        n.beginPath();
        n.moveTo(px + 0.12 * s, h);
        n.quadraticCurveTo(px + 0.12 * s + Math.cos(a) * len * 0.55, h + Math.sin(a) * len * 0.8 + 0.06 * s, ex, ey);
        n.stroke();
      }
    };
    palm(-9.6, 0.95, 1);
    palm(-9.25, 0.74, 0.85);
    palm(-0.35, 0.86, 0.95);
    palm(-0.02, 0.66, 0.78);
    palm(5.5, 0.84, 0.92);
    palm(5.86, 0.62, 0.74);

    // a small neighbourhood mosque
    rect(n, -2.35, 0, 0.9, 0.42);
    dome(n, -1.9, 0.42, 0.2, 1.15);
    minaret(n, -2.37, 0, 0.8, 0.04, [0.55, 0.86]);
    minaret(n, -1.43, 0, 0.8, 0.04, [0.55, 0.86]);

    // a Qutb Shahi tomb: one great dome on a cube
    const qx = 1.62;
    rect(n, qx - 0.66, 0, 1.32, 0.17);
    rect(n, qx - 0.44, 0.17, 0.88, 0.42);
    for (let i = 0; i < 6; i++) rect(n, qx - 0.44 + i * 0.162, 0.59, 0.07, 0.045);
    dome(n, qx, 0.6, 0.35, 1.18);
    [-0.46, 0.46].forEach((d) => minaret(n, qx + d, 0.17, 0.52, 0.03, [0.86]));

    // the cable-stayed bridge
    const bx = [-13.0, -11.1];
    rect(n, -14.6, 0.32, 5.1, 0.045);
    bx.forEach((px) => {
      poly(n, [[px - 0.055, 0], [px + 0.055, 0], [px + 0.02, 1.75], [px - 0.02, 1.75]]);
      n.lineWidth = 0.011;
      for (let i = 1; i <= 7; i++) {
        const top = 1.72 - i * 0.09;
        [-1, 1].forEach((s) => {
          n.beginPath();
          n.moveTo(px, top + 0.09);
          n.lineTo(px + s * i * 0.135, 0.35);
          n.stroke();
        });
      }
    });

    // HITEC City
    const tower = (tx, tw, th, cut = 0) => {
      poly(n, [[tx, 0], [tx + tw, 0], [tx + tw, th - cut], [tx, th]]);
      for (let c = 0; c < Math.floor(tw / 0.12) - 1; c++)
        for (let q = 0; q < Math.floor((th - 0.45) / 0.17); q++)
          windows.push([tx + 0.08 + c * 0.12, 0.36 + q * 0.17, 0.05, 0.075]);
    };
    tower(12.5, 0.5, 1.05, 0.14);
    tower(13.12, 0.4, 1.6);
    tower(13.62, 0.56, 1.2, -0.12);
    tower(14.28, 0.46, 1.8, 0.2);
    rect(n, 13.3, 1.6, 0.018, 0.3);
  }

  /* ── Charminar ──────────────────────────────────────────── */
  {
    const cx = 3.9;
    const hw = 0.62; // half the body's width
    const clear = (x, y, a, b) => {
      n.save();
      n.globalCompositeOperation = "destination-out";
      rect(n, x, y, a, b);
      n.restore();
    };
    // rear minarets, slightly inside
    minaret(n, cx - 0.33, 0.6, 1.36, 0.052, [0.52, 0.74, 0.93]);
    minaret(n, cx + 0.33, 0.6, 1.36, 0.052, [0.52, 0.74, 0.93]);
    // the body, and its great arch
    clear(cx - hw + 0.06, 0, hw * 2 - 0.12, 0.4);
    rect(n, cx - hw, 0, hw * 2, 1.06);
    archCut(n, cx, 0, 0.36, 0.42, 0.88);
    rect(n, cx - hw - 0.05, 1.02, hw * 2 + 0.1, 0.05); // cornice
    rect(n, cx - hw, 1.06, hw * 2, 0.23); // arcade storey
    for (let i = 0; i < 7; i++) archCut(n, cx - 0.42 + i * 0.14, 1.1, 0.036, 0.07, 0.145);
    rect(n, cx - hw - 0.03, 1.28, hw * 2 + 0.06, 0.04);
    rect(n, cx - hw + 0.04, 1.31, hw * 2 - 0.08, 0.17); // upper gallery
    for (let i = 0; i < 9; i++) archCut(n, cx - 0.44 + i * 0.11, 1.33, 0.026, 0.05, 0.105);
    rect(n, cx - hw + 0.02, 1.47, hw * 2 - 0.04, 0.03);
    for (let i = 0; i < 13; i++) rect(n, cx - 0.56 + i * 0.0905, 1.5, 0.034, 0.045);
    // front minarets
    minaret(n, cx - hw - 0.03, 0, 2.2, 0.088, [0.475, 0.59, 0.74, 0.92]);
    minaret(n, cx + hw + 0.03, 0, 2.2, 0.088, [0.475, 0.59, 0.74, 0.92]);
    windows.push([cx - 0.02, 1.36, 0.04, 0.07]);
  }

  /* ── 50 windows ─────────────────────────────────────────── */
  {
    const r = rng(91);
    // spread evenly across the middle of the picture, where people will see them
    const pool = windows.filter(([x]) => x > -4.6 && x < 11.6);
    for (let i = pool.length - 1; i > 0; i--) {
      const j = Math.floor(r() * (i + 1));
      [pool[i], pool[j]] = [pool[j], pool[i]];
    }
    const lit = [];
    for (const p of pool) {
      if (lit.length >= 50) break;
      if (lit.every((q) => Math.hypot(q[0] - p[0], (q[1] - p[1]) * 1.5) > 0.2)) lit.push(p);
    }
    lit.forEach(([x, y, a, b], i) => {
      const v = 60 + Math.round((i / 49) * 190);
      w.fillStyle = `rgb(${v},${v},${v})`;
      rect(w, x, y, a, b);
    });
  }

  /* pack the three drawings into one texture */
  const out = n.getImageData(0, 0, W, H);
  const wd = w.getImageData(0, 0, W, H).data;
  const fd = f.getImageData(0, 0, W, H).data;
  const d = out.data;
  for (let i = 0; i < d.length; i += 4) {
    d[i] = d[i + 3];
    // id × mask in green, mask in alpha: dividing gives a clean id even on soft edges
    d[i + 1] = (wd[i] * wd[i + 3]) / 255;
    d[i + 2] = fd[i + 3];
    d[i + 3] = wd[i + 3];
  }
  return { data: d, width: W, height: H };
}
