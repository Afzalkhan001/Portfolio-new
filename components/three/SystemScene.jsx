"use client";

/* ============================================================
   Light, minimal 3D system scenes.
   Each system is drawn on the page itself: stages are white chips with
   their name printed on the lid, inputs/outputs are small connectors,
   and thin blue lines carry one moving dot of data between them.
   ============================================================ */

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import * as THREE from "three";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { RoundedBox, Environment, Lightformer, ContactShadows } from "@react-three/drei";

const INK = "#1a1a1d";
const BLUE = "#1f45d8";

/* footprint of each kind: [width, depth] */
const SIZE = {
  hub: [2.7, 2.0],
  stage: [1.95, 1.25],
  tile: [2.4, 1.45],
  source: [0.9, 0.9],
  out: [1.3, 0.8],
  core: [3.0, 3.0],
};

/* ── shared materials ───────────────────────────────────────── */
function useMaterials() {
  return useMemo(
    () => ({
      body: new THREE.MeshPhysicalMaterial({ color: "#f4f3ef", roughness: 0.55, clearcoat: 0.3 }),
      lid: new THREE.MeshPhysicalMaterial({ color: "#e9e8e3", roughness: 0.45, clearcoat: 0.5 }),
      lidBlue: new THREE.MeshPhysicalMaterial({ color: "#dde4fb", roughness: 0.4, clearcoat: 0.6 }),
      pin: new THREE.MeshStandardMaterial({ color: "#cfcfca", metalness: 0.6, roughness: 0.35 }),
      line: new THREE.MeshBasicMaterial({ color: "#b9c5f0" }),
      lineLoop: new THREE.MeshBasicMaterial({ color: "#c9bdf5" }),
      blue: new THREE.MeshBasicMaterial({ color: BLUE }),
      dot: new THREE.MeshBasicMaterial({ color: BLUE }),
      dotLoop: new THREE.MeshBasicMaterial({ color: "#6d4fe0" }),
    }),
    []
  );
}

/* ── printed text (canvas texture) ──────────────────────────── */
function wrapLines(ctx, text, maxW) {
  if (ctx.measureText(text).width <= maxW) return [text];
  const words = text.split(" ");
  let best = null;
  let bestW = Infinity;
  for (let i = 1; i < words.length; i++) {
    const a = words.slice(0, i).join(" ");
    const b = words.slice(i).join(" ");
    const w = Math.max(ctx.measureText(a).width, ctx.measureText(b).width);
    if (w < bestW) { bestW = w; best = [a, b]; }
  }
  return best || [text];
}

function useTextTexture(text, w, d, { color = INK, sub = null, weight = 600, maxFrac = 0.5 } = {}) {
  return useMemo(() => {
    if (!text || typeof document === "undefined") return null;
    const W = 1024;
    const H = Math.max(64, Math.round((W * d) / w));
    const c = document.createElement("canvas");
    c.width = W;
    c.height = H;
    const ctx = c.getContext("2d");
    const family = getComputedStyle(document.body).fontFamily || "sans-serif";
    let size = Math.min(H * (sub ? 0.42 : maxFrac), 220);
    let lines = [text];
    for (;;) {
      ctx.font = `${weight} ${size}px ${family}`;
      lines = wrapLines(ctx, text, W * 0.9);
      const widest = Math.max(...lines.map((l) => ctx.measureText(l).width));
      const tall = lines.length * size * 1.12 + (sub ? size * 0.7 : 0);
      if ((widest <= W * 0.9 && tall <= H * 0.86) || size < 18) break;
      size *= 0.92;
    }
    ctx.fillStyle = color;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    const block = lines.length * size * 1.12 + (sub ? size * 0.8 : 0);
    let y = H / 2 - block / 2 + size * 0.58;
    for (const l of lines) {
      ctx.font = `${weight} ${size}px ${family}`;
      ctx.fillText(l, W / 2, y);
      y += size * 1.12;
    }
    if (sub) {
      ctx.font = `500 ${size * 0.36}px ${family}`;
      ctx.fillStyle = "#6b6a66";
      ctx.fillText(sub.toUpperCase(), W / 2, y);
    }
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 8;
    return tex;
  }, [text, w, d, color, sub, weight, maxFrac]);
}

function Printed({ text, w, d, y, color, sub, weight, maxFrac }) {
  const tex = useTextTexture(text, w, d, { color, sub, weight, maxFrac });
  if (!tex) return null;
  return (
    <mesh position={[0, y, 0]} rotation={[-Math.PI / 2, 0, 0]}>
      <planeGeometry args={[w, d]} />
      <meshBasicMaterial map={tex} transparent toneMapped={false} depthWrite={false} />
    </mesh>
  );
}

/* ── chips ──────────────────────────────────────────────────── */
function Pins({ w, d, m }) {
  const pins = useMemo(() => {
    const out = [];
    const step = 0.3;
    const nx = Math.max(3, Math.floor((w - 0.6) / step));
    for (let i = 0; i < nx; i++) {
      const x = -((nx - 1) * step) / 2 + i * step;
      out.push([x, d / 2 + 0.06], [x, -d / 2 - 0.06]);
    }
    return out;
  }, [w, d]);
  return pins.map(([x, z], i) => (
    <mesh key={i} position={[x, 0.03, z]} material={m.pin}>
      <boxGeometry args={[0.06, 0.04, 0.12]} />
    </mesh>
  ));
}

function Chip({ node, w, d, m, hot }) {
  const lidW = w - 0.26;
  const lidD = d - 0.26;
  const main = node.kind === "hub" || node.kind === "core";
  return (
    <group>
      <Pins w={w} d={d} m={m} />
      <RoundedBox args={[w, 0.18, d]} radius={0.07} smoothness={5} position={[0, 0.09, 0]} material={m.body} />
      <RoundedBox
        args={[lidW, 0.06, lidD]}
        radius={0.028}
        smoothness={4}
        position={[0, 0.2, 0]}
        material={main || hot ? m.lidBlue : m.lid}
      />
      {/* a single blue mark: the chip's "pin 1" dot */}
      <mesh position={[-lidW / 2 + 0.16, 0.235, -lidD / 2 + 0.16]} rotation={[-Math.PI / 2, 0, 0]} material={m.blue}>
        <circleGeometry args={[0.05, 24]} />
      </mesh>
      <Printed
        text={node.kind === "core" ? "AK-1" : node.label}
        sub={node.kind === "core" ? "AI Engineer" : null}
        w={lidW - 0.1}
        d={lidD - 0.1}
        y={0.236}
        color={main ? BLUE : INK}
        weight={node.kind === "core" ? 700 : 600}
      />
    </group>
  );
}

function Connector({ node, m }) {
  if (node.kind === "source") {
    return (
      <group>
        <mesh position={[0, 0.07, 0]} material={m.body}>
          <cylinderGeometry args={[0.42, 0.45, 0.14, 48]} />
        </mesh>
        <mesh position={[0, 0.142, 0]} rotation={[-Math.PI / 2, 0, 0]} material={m.blue}>
          <circleGeometry args={[0.12, 32]} />
        </mesh>
      </group>
    );
  }
  return (
    <group>
      <RoundedBox args={[1.3, 0.16, 0.8]} radius={0.06} smoothness={4} position={[0, 0.08, 0]} material={m.body} />
      <RoundedBox args={[0.8, 0.03, 0.12]} radius={0.015} position={[0, 0.165, 0]} material={m.blue} />
    </group>
  );
}

function NodeMesh({ node, m, onOpen, vertical }) {
  const [hover, setHover] = useState(false);
  const g = useRef();
  const [x, z] = node.p;
  const [w, d] = SIZE[node.kind];
  const clickable = Boolean(node.href && onOpen);
  const isPort = node.kind === "source" || node.kind === "out";

  useFrame(() => {
    if (!g.current) return;
    const target = hover ? 0.16 : 0;
    g.current.position.y += (target - g.current.position.y) * 0.15;
  });

  // the connector's name goes on a side that no line uses
  const labelPos =
    node.labelSide === "above" ? [0, 0, -(d / 2 + 0.38)]
    : node.labelSide === "right" ? [w / 2 + (vertical ? 1.05 : 1.55), 0, 0]
    : [0, 0, d / 2 + 0.38];

  return (
    <group position={[x, 0, z]}>
      <group
        ref={g}
        onPointerOver={clickable ? (e) => { e.stopPropagation(); setHover(true); document.body.style.cursor = "pointer"; } : undefined}
        onPointerOut={clickable ? () => { setHover(false); document.body.style.cursor = ""; } : undefined}
        onClick={clickable ? (e) => { e.stopPropagation(); document.body.style.cursor = ""; onOpen(node.href); } : undefined}
      >
        {isPort ? <Connector node={node} m={m} /> : <Chip node={node} w={w} d={d} m={m} hot={hover} />}
      </group>
      {isPort && node.label && (
        <group position={labelPos}>
          <Printed text={node.label} w={vertical ? 1.7 : 2.8} d={0.46} y={0.005} color="#5f5d58" weight={500} maxFrac={0.62} />
        </group>
      )}
    </group>
  );
}

/* ── lines (right-angle routing) with one moving dot ────────── */
function route(a, b, loop, vertical) {
  const [ax, az] = a.p;
  const [bx, bz] = b.p;
  if (loop) {
    if (vertical) {
      const off = Math.max(ax, bx) + 2.0;
      return [[ax, az], [off, az], [off, bz], [bx, bz]];
    }
    const off = Math.max(az, bz) + 1.8;
    return [[ax, az], [ax, off], [bx, off], [bx, bz]];
  }
  if (Math.abs(ax - bx) < 0.01 || Math.abs(az - bz) < 0.01) return [[ax, az], [bx, bz]];
  if (Math.abs(bx - ax) >= Math.abs(bz - az)) {
    const mx = (ax + bx) / 2;
    return [[ax, az], [mx, az], [mx, bz], [bx, bz]];
  }
  const mz = (az + bz) / 2;
  return [[ax, az], [ax, mz], [bx, mz], [bx, bz]];
}

function Line({ pts, loop, m, speed = 0.9 }) {
  const segs = useMemo(() => {
    const list = [];
    let total = 0;
    for (let i = 0; i < pts.length - 1; i++) {
      const [x1, z1] = pts[i];
      const [x2, z2] = pts[i + 1];
      const len = Math.hypot(x2 - x1, z2 - z1);
      list.push({ x1, z1, x2, z2, len, start: total });
      total += len;
    }
    return { list, total: total || 1 };
  }, [pts]);

  const dot = useRef();
  const off = useMemo(() => Math.random() * 10, []);

  useFrame(({ clock }) => {
    if (!dot.current) return;
    const dist = (clock.getElapsedTime() * speed + off) % segs.total;
    const s = segs.list.find((sg) => dist <= sg.start + sg.len) || segs.list[segs.list.length - 1];
    const k = s.len ? (dist - s.start) / s.len : 0;
    dot.current.position.set(s.x1 + (s.x2 - s.x1) * k, 0.05, s.z1 + (s.z2 - s.z1) * k);
  });

  return (
    <group>
      {segs.list.map((s, i) => {
        const horizontal = Math.abs(s.z2 - s.z1) < 0.001;
        return (
          <mesh key={i} position={[(s.x1 + s.x2) / 2, 0.006, (s.z1 + s.z2) / 2]} material={loop ? m.lineLoop : m.line}>
            <boxGeometry args={horizontal ? [s.len + 0.045, 0.008, 0.045] : [0.045, 0.008, s.len + 0.045]} />
          </mesh>
        );
      })}
      <mesh ref={dot} material={loop ? m.dotLoop : m.dot}>
        <sphereGeometry args={[0.07, 20, 20]} />
      </mesh>
    </group>
  );
}

/* a few quiet lines leaving the home chip */
function FanOut({ m }) {
  const lines = useMemo(() => {
    const out = [];
    const ks = [-0.9, -0.3, 0.3, 0.9];
    ks.forEach((k, i) => {
      const L = 1.4 + (i % 2) * 0.7;
      out.push([[k, -1.6], [k, -1.6 - L]]);
      out.push([[k, 1.6], [k, 1.6 + L]]);
    });
    return out;
  }, []);
  return lines.map((pts, i) => <Line key={i} pts={pts} m={m} speed={0.5 + (i % 3) * 0.15} />);
}

/* ── camera framing that works at any width ─────────────────── */
function Fit({ bounds, elev }) {
  const { camera, size } = useThree();
  useEffect(() => {
    const { hw, hd } = bounds;
    const aspect = size.width / size.height;
    const vf = (camera.fov * Math.PI) / 180;
    const hf = 2 * Math.atan(Math.tan(vf / 2) * aspect);
    const projH = hd * Math.sin(elev) + 0.5 * Math.cos(elev);
    const dist = Math.max(hw / Math.tan(hf / 2), projH / Math.tan(vf / 2)) * 1.04 + hd * Math.cos(elev) * 0.5;
    camera.position.set(0, Math.sin(elev) * dist, Math.cos(elev) * dist);
    camera.lookAt(0, 0, 0);
    camera.updateProjectionMatrix();
  }, [bounds, elev, camera, size]);
  return null;
}

/* ── scene ──────────────────────────────────────────────────── */
function Rig({ scene, vertical, onOpen, fan }) {
  const m = useMaterials();
  const group = useRef();

  const { nodes, lines, bounds, center } = useMemo(() => {
    const nodes = scene.nodes.map((nd) => (vertical ? { ...nd, p: [nd.p[1] * 1.15, nd.p[0] * 1.05] } : { ...nd }));
    const byId = Object.fromEntries(nodes.map((nd) => [nd.id, nd]));
    const lines = scene.links.map(([a, b, loopLabel]) => ({
      key: `${a}-${b}`,
      a,
      b,
      loop: Boolean(loopLabel),
      loopLabel,
      pts: route(byId[a], byId[b], Boolean(loopLabel), vertical),
    }));

    // which sides of each node its lines leave from
    const used = {};
    lines.forEach((t) => {
      const mark = (id, from, to) => {
        const dx = to[0] - from[0];
        const dz = to[1] - from[1];
        const side = Math.abs(dz) > Math.abs(dx) ? (dz > 0 ? "below" : "above") : dx > 0 ? "right" : "left";
        (used[id] ||= new Set()).add(side);
      };
      mark(t.a, t.pts[0], t.pts[1]);
      mark(t.b, t.pts[t.pts.length - 1], t.pts[t.pts.length - 2]);
    });
    nodes.forEach((nd) => {
      const u = used[nd.id] || new Set();
      nd.labelSide = !u.has("below") ? "below" : !u.has("above") ? "above" : "right";
    });

    let minX = Infinity, maxX = -Infinity, minZ = Infinity, maxZ = -Infinity;
    const grow = (x, z) => { minX = Math.min(minX, x); maxX = Math.max(maxX, x); minZ = Math.min(minZ, z); maxZ = Math.max(maxZ, z); };
    nodes.forEach((nd) => {
      const [w, d] = SIZE[nd.kind];
      grow(nd.p[0] - w / 2 - 0.12, nd.p[1] - d / 2 - 0.12);
      grow(nd.p[0] + w / 2 + 0.12, nd.p[1] + d / 2 + 0.12);
      if ((nd.kind === "source" || nd.kind === "out") && nd.label) {
        const half = (vertical ? 1.7 : 2.8) / 2;
        if (nd.labelSide === "below") { grow(nd.p[0] - half, nd.p[1] + d / 2 + 0.7); grow(nd.p[0] + half, nd.p[1]); }
        if (nd.labelSide === "above") { grow(nd.p[0] - half, nd.p[1] - d / 2 - 0.7); grow(nd.p[0] + half, nd.p[1]); }
        if (nd.labelSide === "right") grow(nd.p[0] + w / 2 + (vertical ? 1.05 : 1.55) + half, nd.p[1]);
      }
    });
    lines.forEach((t) => t.pts.forEach(([x, z]) => grow(x + (t.loop && vertical ? 0.6 : 0), z + (t.loop && !vertical ? 0.6 : 0))));
    if (fan) { grow(0, -3.8); grow(0, 3.8); }
    return {
      nodes,
      lines,
      center: [(minX + maxX) / 2, (minZ + maxZ) / 2],
      bounds: { hw: (maxX - minX) / 2, hd: (maxZ - minZ) / 2 },
    };
  }, [scene, vertical, fan]);

  useFrame(({ clock, pointer }) => {
    const g = group.current;
    if (!g) return;
    const t = clock.getElapsedTime();
    const ty = Math.sin(t * 0.25) * 0.03 + pointer.x * 0.07;
    const tx = -pointer.y * 0.03;
    g.rotation.y += (ty - g.rotation.y) * 0.04;
    g.rotation.x += (tx - g.rotation.x) * 0.04;
  });

  return (
    <>
      <Fit bounds={bounds} elev={vertical ? 1.12 : fan ? 0.98 : 0.9} />
      <group ref={group}>
        <group position={[-center[0], 0, -center[1]]}>
          {fan && <FanOut m={m} />}
          {lines.map((t) => (
            <Line key={t.key} pts={t.pts} loop={t.loop} m={m} speed={t.loop ? 0.7 : 1.0} />
          ))}
          {lines.filter((t) => t.loop).map((t) => {
            const [p1, p2] = [t.pts[1], t.pts[2]];
            const mx = (p1[0] + p2[0]) / 2;
            const mz = (p1[1] + p2[1]) / 2;
            return (
              <group key={`ll-${t.key}`} position={vertical ? [mx + 0.4, 0, mz] : [mx, 0, mz + 0.38]} rotation={vertical ? [0, Math.PI / 2, 0] : [0, 0, 0]}>
                <Printed text={`↻ ${t.loopLabel}`} w={3.4} d={0.4} y={0.005} color="#6d4fe0" weight={500} maxFrac={0.6} />
              </group>
            );
          })}
          {nodes.map((nd) => (
            <NodeMesh key={nd.id} node={nd} m={m} onOpen={onOpen} vertical={vertical} />
          ))}
        </group>
      </group>
    </>
  );
}

export default function SystemScene({ scene, interactive = false, fan = false, className = "" }) {
  const wrap = useRef(null);
  const router = useRouter();
  const [visible, setVisible] = useState(false);
  const [vertical, setVertical] = useState(false);

  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { rootMargin: "150px" });
    io.observe(el);
    const ro = new ResizeObserver(([e]) => setVertical(!fan && e.contentRect.width < 640));
    ro.observe(el);
    return () => { io.disconnect(); ro.disconnect(); };
  }, [fan]);

  return (
    <div ref={wrap} className={className}>
      <Canvas
        frameloop={visible ? "always" : "never"}
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: true }}
        camera={{ position: [0, 8, 8], fov: 30, near: 0.1, far: 120 }}
      >
        <ambientLight intensity={0.45} />
        <directionalLight position={[-4, 10, 6]} intensity={1.0} />
        <Environment resolution={128}>
          <Lightformer intensity={0.9} position={[0, 6, -4]} scale={[14, 3, 1]} />
          <Lightformer intensity={0.5} position={[-8, 3, 2]} rotation-y={Math.PI / 2} scale={[10, 3, 1]} />
          <Lightformer intensity={0.5} position={[8, 3, 2]} rotation-y={-Math.PI / 2} scale={[10, 3, 1]} />
        </Environment>
        <Rig scene={scene} vertical={vertical} fan={fan} onOpen={interactive ? (href) => router.push(href) : null} />
        <ContactShadows position={[0, 0, 0]} scale={24} opacity={0.22} blur={2.2} far={1.5} resolution={1024} color="#2a2a30" />
      </Canvas>
    </div>
  );
}
