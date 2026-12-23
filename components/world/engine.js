/* ============================================================
   The scene: one full-screen sky shader and 20,000 dots on springs.
   Dots with nothing to do rest on the lake. When a chapter needs
   them they rise straight up and take their place.
   ============================================================ */
import * as THREE from "three";
import { STAGES, clamp, hexToRgb, lerp, smooth } from "@/lib/day";
import { emit, world } from "@/lib/world";
import { drawSkyline } from "./skyline";
import { N, forgetShape, getShape } from "./shapes";
import { DOT_FRAG, DOT_VERT, SKY_FRAG, SKY_VERT } from "./shaders";

const CAM = 22;
const COLORS = ["top", "mid", "low", "sun", "far", "near", "water", "ink", "accent", "dot", "dotB", "dotC"];
const PAL = STAGES.map((s) => Object.fromEntries(COLORS.map((k) => [k, hexToRgb(s[k])])));

const mix3 = (a, b, t) => [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)];
const lum = (c) => 0.2126 * c[0] ** 2.2 + 0.7152 * c[1] ** 2.2 + 0.0722 * c[2] ** 2.2;
const contrast = (a, b) => (Math.max(lum(a), lum(b)) + 0.05) / (Math.min(lum(a), lum(b)) + 0.05);
const css = (c) => `rgb(${c.map((v) => Math.round(v * 255)).join(" ")})`;

export function start(canvas) {
  const gl = new THREE.WebGLRenderer({ canvas, antialias: false, alpha: false, powerPreference: "high-performance" });
  gl.autoClear = false;
  const maxDpr = Math.min(window.devicePixelRatio || 1, 2);
  let dpr = maxDpr;

  const camera = new THREE.PerspectiveCamera((2 * Math.atan(5 / CAM) * 180) / Math.PI, 1, 0.1, 100);
  camera.position.z = CAM;

  /* sky */
  const city = drawSkyline();
  const tex = new THREE.DataTexture(city.data, city.width, city.height, THREE.RGBAFormat);
  tex.minFilter = THREE.LinearMipmapLinearFilter;
  tex.magFilter = THREE.LinearFilter;
  tex.generateMipmaps = true;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  const v3 = () => ({ value: new THREE.Vector3() });
  const sky = {
    uRes: { value: new THREE.Vector2(1, 1) }, uTime: { value: 0 }, uSeed: { value: 0 },
    uHorizon: { value: -3 }, uWindows: { value: 0 }, uShift: { value: 0 }, uScale: { value: 1 },
    uTop: v3(), uMid: v3(), uLow: v3(), uSunC: v3(), uFar: v3(), uNear: v3(), uWater: v3(),
    uSun: v3(), uLook: { value: new THREE.Vector2() }, uCity: { value: tex },
  };
  const skyScene = new THREE.Scene();
  const quad = new THREE.Mesh(
    new THREE.PlaneGeometry(2, 2),
    new THREE.ShaderMaterial({ uniforms: sky, vertexShader: SKY_VERT, fragmentShader: SKY_FRAG, depthTest: false, depthWrite: false })
  );
  quad.frustumCulled = false;
  skyScene.add(quad);

  /* dots */
  const P = new Float32Array(N * 3);
  const V = new Float32Array(N * 3);
  const T = new Float32Array(N * 3); // where each dot is heading
  const S = new Float32Array(N * 3); // lit, tint, radius
  const seed = new Float32Array(N);
  const lakeU = new Float32Array(N);
  const lakeD = new Float32Array(N);
  const stiff = new Float32Array(N);
  const wait = new Float32Array(N);
  const map = new Int32Array(N).fill(-1);
  // the lake: rows of dots in perspective, tight at the far shore, open near us
  {
    const ROWS = 58;
    const gaps = Array.from({ length: ROWS }, (_, r) => 1 / lerp(1, 3.6, r / (ROWS - 1)));
    const total = gaps.reduce((a, b) => a + b, 0);
    let i = 0;
    let carry = 0;
    for (let r = 0; r < ROWS; r++) {
      const want = (gaps[r] / total) * N + carry;
      const n = r === ROWS - 1 ? N - i : Math.round(want);
      carry = want - n;
      for (let c = 0; c < n; c++, i++) {
        lakeU[i] = ((c + (r % 2 ? 0.25 : 0.75)) / n) * 2 - 1;
        lakeD[i] = r / (ROWS - 1);
      }
    }
    // shuffled, so any chapter borrows evenly from the whole lake
    for (let k = N - 1; k > 0; k--) {
      const q = Math.floor(Math.random() * (k + 1));
      [lakeU[k], lakeU[q]] = [lakeU[q], lakeU[k]];
      [lakeD[k], lakeD[q]] = [lakeD[q], lakeD[k]];
    }
    for (let k = 0; k < N; k++) {
      seed[k] = Math.random();
      stiff[k] = 24 + Math.random() * 26;
    }
  }
  const geo = new THREE.BufferGeometry();
  const aPos = new THREE.BufferAttribute(P, 3).setUsage(THREE.DynamicDrawUsage);
  const aState = new THREE.BufferAttribute(S, 3).setUsage(THREE.DynamicDrawUsage);
  geo.setAttribute("position", aPos);
  geo.setAttribute("aState", aState);
  geo.setAttribute("aSeed", new THREE.BufferAttribute(seed, 1));
  const dotU = {
    uTime: sky.uTime, uPx: { value: 100 }, uTwinkle: { value: 0 }, uSun: sky.uSun,
    uA: v3(), uB: v3(), uC: v3(), uLakeDot: v3(), uGlint: v3(), uLakeAlpha: { value: 0.4 }, uDim: { value: 1 },
  };
  const points = new THREE.Points(
    geo,
    new THREE.ShaderMaterial({ uniforms: dotU, vertexShader: DOT_VERT, fragmentShader: DOT_FRAG, transparent: true, depthTest: false, depthWrite: false })
  );
  points.frustumCulled = false;
  const dotScene = new THREE.Scene();
  dotScene.add(points);

  /* view */
  let W = 1;
  let H = 1;
  let halfW = 8;
  let narrow = false;
  const resize = () => {
    W = window.innerWidth;
    // on phones the address bar comes and goes; follow the canvas, not the window
    H = canvas.clientHeight || window.innerHeight;
    halfW = (5 * W) / H;
    narrow = W / H < 0.95;
    gl.setPixelRatio(dpr);
    gl.setSize(W, H, false);
    camera.aspect = W / H;
    camera.updateProjectionMatrix();
    sky.uRes.value.set(gl.domElement.width, gl.domElement.height);
    dotU.uPx.value = gl.domElement.height / 10;
    world.halfW = halfW;
    world.narrow = narrow;
  };
  resize();
  const ro = new ResizeObserver(resize);
  ro.observe(canvas);

  /* cursor */
  const ptr = { x: 0, y: 0, sx: 0, sy: 0, vx: 0, vy: 0, on: false };
  const move = (e) => {
    ptr.x = ((e.clientX / W) * 2 - 1) * halfW;
    ptr.y = (1 - (e.clientY / H) * 2) * 5;
    ptr.on = e.pointerType !== "touch" || e.type !== "pointerup";
  };
  const gone = () => (ptr.on = false);
  const tap = (e) => {
    move(e);
    // a poke on the night sphere throws an attack
    if (shape.name === "sphere" && Math.hypot(ptr.x - place.x, ptr.y - place.y) < 2.1 * place.s && !e.target.closest?.("a,button,input")) world.attack++;
    if (e.pointerType === "touch") setTimeout(gone, 500);
  };
  window.addEventListener("pointermove", move, { passive: true });
  window.addEventListener("pointerdown", tap, { passive: true });
  document.documentElement.addEventListener("pointerleave", gone);

  /* where a shape sits on screen */
  const place = { x: 0, y: 0, s: 1 };
  const placeFor = (sh) => {
    if (sh.full) return { x: 0, y: 0, s: 1 };
    if (world.placement === "finale") {
      return narrow
        ? { x: 0, y: -1.7, s: Math.min((halfW * 1.4) / sh.w, 2.9 / sh.h) }
        : { x: halfW * 0.5, y: 0.1, s: Math.min(1.12, (halfW * 0.84) / sh.w) };
    }
    if (!narrow && world.placement === "hero") return { x: halfW * 0.48, y: 0.55, s: Math.min(1.2, (halfW * 0.82) / sh.w, 5.4 / sh.h) };
    if (!narrow && world.placement === "list") return { x: halfW * 0.6, y: 0, s: Math.min(1.1, (halfW * 0.62) / sh.w, 5.4 / sh.h) };
    if (narrow && world.placement === "hero") return { x: 0, y: -2.1, s: Math.min((halfW * 1.4) / sh.w, 2.5 / sh.h) };
    if (narrow && world.placement === "steps") return { x: 0, y: -1.45, s: Math.min((halfW * 1.5) / sh.w, 2.6 / sh.h) };
    if (narrow) return { x: 0, y: -1.0, s: Math.min((halfW * 1.6) / sh.w, 2.5 / sh.h) };
    return { x: halfW * 0.465, y: 1.0, s: Math.min(1.12, (halfW * 0.8) / sh.w, 4.7 / sh.h) };
  };

  /* changing shape: dots are matched left-to-right, so nothing has to cross */
  let shape = getShape("lake");
  let shapeKey = "lake";
  let since = 0;
  let clock = 0;
  const setShape = (key) => {
    const prev = shape;
    shapeKey = key;
    shape = getShape(key);
    shape.reset?.();
    since = 0;
    Object.assign(place, placeFor(shape));
    const n = shape.n;
    map.fill(-1);
    if (n) {
      const a = new Uint32Array(n);
      for (let i = 0; i < n; i++) a[i] = i;
      const b = a.slice();
      a.sort((p, q) => P[p * 3] - P[q * 3]);
      if (!shape.order) shape.order = b.sort((p, q) => shape.base[p * 3] - shape.base[q * 3]);
      for (let i = 0; i < n; i++) map[a[i]] = shape.order[i];
    }
    const rising = prev.n === 0;
    for (let i = 0; i < N; i++) wait[i] = clock + (i < n || i < prev.n ? Math.random() * (rising ? 0.75 : 0.4) : 0);
    if (key === "readers" && prev.name === "letter" && !world.calm) {
      // sending the issue: a push outward before they settle
      for (let i = 0; i < n; i++) {
        const j = i * 3;
        const dx = P[j] - place.x;
        const dy = P[j + 1] - place.y;
        const k = 3.5 + Math.random() * 8;
        const d = Math.hypot(dx, dy) + 0.2;
        V[j] += (dx / d) * k;
        V[j + 1] += (dy / d) * k;
        V[j + 2] += (Math.random() - 0.3) * 7;
        wait[i] = clock + 0.15 + Math.random() * 0.5;
      }
    }
  };

  /* the day */
  const pal = {};
  let horizon = STAGES[0].horizon;
  let inked = null; // the colours the page has now
  let seen = null; // the colours the sky had last frame
  const apart = (a, b) => (b ? a.reduce((d, v, i) => Math.max(d, Math.abs(v - b[i])), 0) : 1);
  let intro = world.calm ? 1 : 0;
  let lift = world.lift; // 1 sends a high sun off the top, clear of the words
  let tilt = world.tilt; // 1 looks up, until the city has dropped out of view
  let pan = world.pan; // units along the city

  /* the opening: before dawn, the dots write a name; then the sun comes up,
     they settle on the lake and the page appears. Any input skips ahead. */
  const root = document.documentElement;
  const NIGHT = PAL[STAGES.findIndex((s) => s.key === "small-hours")];
  const HOLD = 2.5; // seconds until the dots let go
  let open = root.classList.contains("opening") && !world.calm ? 0 : -1;
  let night = open < 0 ? 0 : 1;
  let dawn = 1.5; // seconds the sunrise takes
  const skip = () => {
    if (open >= 0 && open < HOLD) {
      open = HOLD;
      dawn = 0.8;
    }
  };
  const SKIPS = ["pointerdown", "keydown", "wheel", "touchmove"];
  clearTimeout(window.__opening); // we're running, so the page's own fallback isn't needed
  if (open >= 0) SKIPS.forEach((e) => window.addEventListener(e, skip, { passive: true }));
  else root.classList.remove("opening");
  const opening = (real) => {
    open += Math.min(real, 0.06);
    const t = open - HOLD;
    night = 1 - smooth(clamp(t / dawn));
    if (t > dawn * 0.66) root.classList.remove("opening"); // the page comes in with the light
    if (t < dawn + 0.1) return;
    open = -1;
    night = 0;
    forgetShape("name");
    SKIPS.forEach((e) => window.removeEventListener(e, skip));
  };
  const LAST = STAGES.length - 1;
  const turn = (f) => smooth(clamp((f - 0.2) / 0.6)); // each time of day holds a while, then turns
  /* the sun's (then the moon's) place at any point in the day */
  // on phones the text fills the width, so a high sun keeps to the top right corner
  const spot = ([x, y, r]) => {
    if (!narrow) return [x, y, r];
    if (y > 2 && y < 5) return [0.82, 3.8, r * 0.52];
    return [clamp(x, -0.72, 0.72), y < -2.5 ? y - 0.35 : y, r * 0.8];
  };
  const sunAt = (st) => {
    const i = Math.min(LAST - 1, Math.floor(st));
    const k = turn(st - i);
    const a = STAGES[i];
    const b = STAGES[i + 1];
    const A = spot(a.sunAt);
    const B = spot(b.sunAt);
    let [x, y, r] = A.map((v, q) => lerp(v, B[q], k));
    let color = mix3(PAL[i].sun, PAL[i + 1].sun, k);
    if (a.key === "dusk") {
      // the sun goes under before the moon comes up
      if (k < 0.45) {
        [x, y, r] = A;
        y -= (k / 0.45) * 3;
        color = PAL[i].sun;
      } else {
        [x, y, r] = B;
        y = lerp(-6, y, smooth((k - 0.45) / 0.55));
        color = PAL[i + 1].sun;
      }
    }
    if (a.key === "small-hours") y = 9; // the dots are the sun now
    return { x: x * halfW, y, r, color };
  };
  const applyDay = () => {
    const st = clamp(world.stage, 0, LAST);
    const i = Math.min(LAST - 1, Math.floor(st));
    const k = turn(st - i);
    const a = STAGES[i];
    const b = STAGES[i + 1];
    COLORS.forEach((c) => (pal[c] = mix3(PAL[i][c], PAL[i + 1][c], k)));
    const breathe = smooth(clamp(intro));
    horizon = lerp(a.horizon, b.horizon, k) - tilt * 4.4;
    const s = sunAt(st);
    pal.sun = s.color;
    if (night) COLORS.forEach((c) => (pal[c] = mix3(pal[c], c === "sun" ? pal.sun : NIGHT[c], night)));
    const { x, r } = s;
    let { y } = s;
    y -= (1 - breathe) * 3.1;
    y += y > 0 ? Math.max(lift, smooth(clamp(tilt * 2 - 1))) * 3.6 : tilt * -4.4; // a high sun leaves over the top, a low one sinks with the city
    sky.uSun.value.set(x, y, r);
    sky.uHorizon.value = horizon;
    // the camera pans along the city: Charminar stands by the sun at sunrise,
    // and mid-frame, between the words and the dots, for the rest of the day
    const ends = (q) => q === 0 || q === LAST;
    const big = (q) => (!narrow ? 1 : ends(q) ? 0.72 : 0.5);
    const edge = (q) => (ends(q) ? 0.5 * halfW - 0.74 * big(q) : narrow ? 0.78 * halfW : -0.62);
    const cs = lerp(big(i), big(i + 1), k);
    sky.uScale.value = cs;
    sky.uShift.value = lerp(edge(i), edge(i + 1), k) - 3.9 * cs + pan;
    // stars stay quiet behind the words
    dotU.uDim.value += ((shapeKey === "stars" ? 0.5 : 1) - dotU.uDim.value) * 0.08;
    sky.uWindows.value = lerp(a.windows, b.windows, k);
    sky.uTop.value.set(...pal.top);
    sky.uMid.value.set(...pal.mid);
    sky.uLow.value.set(...pal.low);
    sky.uSunC.value.set(...pal.sun);
    sky.uFar.value.set(...pal.far);
    sky.uNear.value.set(...pal.near);
    sky.uWater.value.set(...pal.water);
    dotU.uA.value.set(...pal.dot);
    dotU.uB.value.set(...pal.dotB);
    dotU.uC.value.set(...pal.dotC);
    dotU.uLakeDot.value.set(...mix3(pal.near, pal.water, 0.25));
    // no sun on the water, and none on the falling stars, until it's up
    dotU.uGlint.value.set(...mix3(mix3(pal.sun, [1, 1, 1], 0.45), mix3(pal.near, pal.water, 0.25), night));
    /* Recolouring the page restyles every word on it, so it moves in steps too
       small to see, and lands on the exact colour once the sky holds still. */
    const now = [...pal.ink, ...pal.accent, ...pal.top, ...pal.low];
    const off = apart(now, inked);
    const still = apart(now, seen) < 0.0006;
    seen = now;
    if (off > (root.classList.contains("reading") ? 0.016 : 0.045) || (still && off > 0.0006)) {
      inked = now;
      const vars = root.style;
      vars.setProperty("--ink", css(pal.ink));
      vars.setProperty("--accent", css(pal.accent));
      // text on an ink-filled button takes whichever end of the sky reads better
      vars.setProperty("--on-ink", css(contrast(pal.ink, pal.top) > contrast(pal.ink, pal.low) ? pal.top : pal.low));
      vars.setProperty("--sky-top", css(pal.top));
      vars.setProperty("--sky-low", css(pal.low));
    }
  };

  const m = { a: 1, b: 0, c: 0, d: 0, e: 1, f: 0, g: 0, h: 0, i: 1 };
  const spinTo = (rx, ry) => {
    const cx = Math.cos(rx), sx = Math.sin(rx), cy = Math.cos(ry), sy = Math.sin(ry);
    m.a = cy; m.b = 0; m.c = sy;
    m.d = sx * sy; m.e = cx; m.f = -sx * cy;
    m.g = -cx * sy; m.h = sx; m.i = cx * cy;
  };

  let prevTime = performance.now();
  let raf = 0;
  let slow = 0;
  let frames = 0;
  let firstFrame = true;

  const frame = (now) => {
    raf = requestAnimationFrame(frame);
    const real = Math.max(0, (now - prevTime) / 1000); // the first frame can be stamped before we started
    prevTime = now;
    if (document.hidden) return;
    const dt = Math.min(real, 1 / 20);
    const calm = world.calm;
    if (!calm) clock += dt;
    since += dt;
    if (open >= 0) opening(real);
    if (intro < 1 && (open < 0 || open > HOLD)) intro = Math.min(1, intro + dt / (dawn + 0.6));

    // drift towards the time of day we've been asked for
    const gap = world.goal - world.stage;
    if (calm) world.stage = world.goal;
    else if (world.driven) world.stage += gap * (1 - Math.exp(-dt * 7));
    else world.stage += clamp(gap * (1 - Math.exp(-dt * 3.2)), -dt * 5, dt * 5);
    if (Math.abs(world.goal - world.stage) < 0.0008) world.stage = world.goal;
    const glide = calm ? 1 : 1 - Math.exp(-dt * 4);
    lift += (world.lift - lift) * glide;
    tilt += (world.tilt - tilt) * glide;
    pan += (world.pan - pan) * glide;
    applyDay();

    if (firstFrame && open >= 0) {
      // begin as a sky full of stars
      for (let i = 0; i < N; i++) {
        const j = i * 3;
        P[j] = T[j] = (Math.random() * 2 - 1) * (halfW + 0.6);
        P[j + 1] = T[j + 1] = Math.random() * 8.6 - 3.3;
        S[j] = 1;
        S[j + 2] = 0.005 + Math.random() ** 6 * 0.016;
      }
      firstFrame = false;
    }
    const asked = open >= 0 && open < HOLD ? "name" : world.shape;
    if (asked !== shapeKey) {
      setShape(asked);
      if (asked === "name") for (let i = 0; i < N; i++) wait[i] = clock + 0.15 + Math.random() * 0.5;
    }

    ptr.sx += ((ptr.on ? ptr.x : 0) - ptr.sx) * Math.min(1, dt * 4);
    ptr.sy += ((ptr.on ? ptr.y : 0) - ptr.sy) * Math.min(1, dt * 4);
    const look = calm ? { x: 0, y: 0 } : { x: clamp(ptr.sx / halfW, -1, 1), y: clamp(ptr.sy / 5, -1, 1) };
    sky.uLook.value.set(look.x, look.y);
    sky.uTime.value = clock;
    sky.uSeed.value = calm ? 0 : (now * 0.06) % 97;

    // report the sun, so the page can put a handle on it
    const su = sky.uSun.value;
    world.sun.x = ((su.x / halfW + 1) / 2) * W;
    world.sun.y = ((1 - su.y / 5) / 2) * H;
    world.sun.r = (su.z / 10) * H;
    world.sun.visible = su.y + su.z * 0.4 > horizon && su.y - su.z < 5;
    world.ring = { x: ((place.x / halfW + 1) / 2) * W, y: ((1 - place.y / 5) / 2) * H };
    emit("frame", now);

    // place eases, so resizes and route changes glide
    const want = placeFor(shape);
    const pe = calm ? 1 : Math.min(1, dt * 5);
    place.x += (want.x - place.x) * pe;
    place.y += (want.y - place.y) * pe;
    place.s += (want.s - place.s) * pe;

    const [rx, ry] = shape.rot ? shape.rot(clock, look) : [0, 0];
    spinTo(rx, ry);
    const local = ptr.on && !calm ? { x: (ptr.x - place.x) / place.s, y: (ptr.y - place.y) / place.s } : null;
    shape.update?.({ t: clock, dt, since, pointer: local, world, calm });

    const { cur, csize, ctint } = shape;
    const n = shape.n;
    const depth = horizon + 5.25;
    const spanX = Math.max(halfW + 1, 7);
    const ease = calm ? 1 : 1 - Math.exp(-dt * 6);
    const reach = 0.85;
    const reach2 = reach * reach;
    const mx = ptr.x;
    const my = ptr.y;
    const poke = ptr.on && !calm && shapeKey !== "stars";
    const damp = Math.exp(-dt * 8.2);

    for (let i = 0; i < N; i++) {
      const j = i * 3;
      const k = map[i];
      const free = clock >= wait[i];
      let lit = 0;
      let tint = 0;
      let rad;
      if (k >= 0) {
        if (free || calm) {
          const q = k * 3;
          const x = cur[q] * place.s;
          const y = cur[q + 1] * place.s;
          const z = cur[q + 2] * place.s;
          T[j] = m.a * x + m.b * y + m.c * z + place.x;
          T[j + 1] = m.d * x + m.e * y + m.f * z + place.y;
          T[j + 2] = m.g * x + m.h * y + m.i * z;
          lit = 1;
          tint = ctint[k];
        } else {
          lit = S[j];
          tint = S[j + 1];
        }
        rad = csize[k] * (shape.full ? 1 : place.s);
      } else {
        const d = lakeD[i];
        if (free || calm) {
          T[j] = lakeU[i] * spanX;
          T[j + 1] = horizon - 0.05 - Math.pow(d, 1.5) * depth;
          T[j + 2] = 0;
        }
        rad = 0.0075 + 0.019 * d;
      }
      const fixed = k >= 0 && shape.snap && k >= shape.snap && since > 1.6;
      if (calm || firstFrame || fixed) {
        P[j] = T[j];
        P[j + 1] = T[j + 1];
        P[j + 2] = T[j + 2];
        if (firstFrame && !calm) P[j + 1] -= 2.5;
        V[j] = V[j + 1] = V[j + 2] = 0;
      } else {
        const dx = T[j] - P[j];
        const dy = T[j + 1] - P[j + 1];
        const dz = T[j + 2] - P[j + 2];
        const kk = stiff[i];
        let ax = dx * kk;
        let ay = dy * kk;
        const az = dz * kk;
        const far = dx * dx + dy * dy;
        if (far > 0.35) {
          // on the move: drift a little, like starlings
          const g = Math.min(9, far * 1.6);
          ax += Math.sin(P[j + 1] * 1.6 + clock * 1.5 + seed[i] * 2) * g;
          ay += Math.cos(P[j] * 1.4 - clock * 1.2 + seed[i] * 2) * g;
        }
        if (poke) {
          const ex = P[j] - mx;
          const ey = P[j + 1] - my;
          const e2 = ex * ex + ey * ey;
          if (e2 < reach2) {
            const e = Math.sqrt(e2) + 0.001;
            const f = (1 - e / reach) ** 2 * 62;
            ax += (ex / e) * f;
            ay += (ey / e) * f;
          }
        }
        V[j] = (V[j] + ax * dt) * damp;
        V[j + 1] = (V[j + 1] + ay * dt) * damp;
        V[j + 2] = (V[j + 2] + az * dt) * damp;
        P[j] += V[j] * dt;
        P[j + 1] += V[j + 1] * dt;
        P[j + 2] += V[j + 2] * dt;
      }
      S[j] += (lit - S[j]) * ease;
      S[j + 1] += (tint - S[j + 1]) * ease;
      S[j + 2] += (rad - S[j + 2]) * ease;
    }
    firstFrame = false;
    aPos.needsUpdate = true;
    aState.needsUpdate = true;
    dotU.uTwinkle.value += ((shape.twinkle || 0) - dotU.uTwinkle.value) * ease;

    gl.render(skyScene, camera);
    gl.render(dotScene, camera);

    if (!world.ready) {
      world.ready = true;
      document.documentElement.classList.add("world-ready");
      emit("ready", true);
    }

    // slower machines get fewer pixels, never fewer dots
    frames++;
    if (frames > 50 && real < 0.25) {
      slow = slow * 0.95 + real * 0.05;
      if (frames % 45 === 0 && slow > 0.024 && dpr > 0.8) {
        dpr = Math.max(0.8, dpr * 0.8);
        resize();
        slow = 0.016;
      }
    }
  };
  raf = requestAnimationFrame(frame);

  // the word shapes depend on fonts that load late
  const onFont = (key) => {
    forgetShape(key);
    if (shapeKey === key) shapeKey = "";
  };

  return {
    onFont,
    // the point in the day whose sun is closest to a spot on screen, near where we are now
    stageNear: (cx, cy) => {
      const X = ((cx / W) * 2 - 1) * halfW;
      const Y = (1 - (cy / H) * 2) * 5;
      const from = Math.max(0, world.stage - 0.7);
      const to = Math.min(LAST, world.stage + 0.7);
      let best = world.stage;
      let low = Infinity;
      for (let q = from; q <= to; q += 0.01) {
        const s = sunAt(q);
        const d = Math.hypot(s.x - X, s.y - Y) + Math.abs(q - world.stage) * 0.15;
        if (d < low) {
          low = d;
          best = q;
        }
      }
      return best;
    },
    warm: (key) => getShape(key),
    debug: () => ({ shapeKey, n: shape.n, dpr, slow, stage: world.stage, W, H }),
    stop: () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      SKIPS.forEach((e) => window.removeEventListener(e, skip));
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerdown", tap);
      document.documentElement.removeEventListener("pointerleave", gone);
      geo.dispose();
      tex.dispose();
      points.material.dispose();
      quad.material.dispose();
      quad.geometry.dispose();
      gl.dispose();
    },
  };
}
