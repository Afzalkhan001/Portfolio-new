"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { clamp, lerp } from "@/lib/day";
import { world } from "@/lib/world";

/* Phones and tall windows stack the words above the picture. Same rule as globals.css. */
export const STACKED = "(max-aspect-ratio: 95/100)";

/* Ties a page's sections to the scene behind it. Each <section data-stage>
   has one entry in `views`:
     sky   time of day, an index into STAGES
     tilt  0 the city is in view, 1 only sky (sections taller than the screen look up by themselves)
     pan   how far along the city the camera stands
     lift  1 moves a high sun out of the way, for sections with words right across
   and whatever useDots needs. */
export default function useScenes(root, views) {
  const [now, setNow] = useState(0);
  const parts = useRef([]);
  const latest = useRef(views);
  latest.current = views;

  useEffect(() => {
    world.driven = true;
    const els = [...root.current.querySelectorAll("[data-stage]")];
    let vh = window.innerHeight;
    let current = -1;

    // the sky holds still while a section is on screen and turns between sections
    const update = () => {
      const y = window.scrollY;
      const list = parts.current;
      let i = list.length - 1;
      let k = 0;
      for (let q = 0; q < list.length; q++) {
        if (y > list[q].end) continue;
        i = q;
        if (y < list[q].start && q) {
          i = q - 1;
          k = clamp((y - list[i].end) / Math.max(1, list[q].start - list[i].end));
        }
        break;
      }
      const at = latest.current;
      const a = at[i];
      const b = at[Math.min(i + 1, at.length - 1)];
      const tiltOf = (q) => (list[q].tall ? 1 : Math.max(list[q].crowd, at[q].tilt || 0));
      const j = Math.min(i + 1, list.length - 1);
      world.goal = lerp(a.sky, b.sky, k);
      world.tilt = lerp(tiltOf(i), tiltOf(j), k);
      world.pan = lerp(a.pan || 0, b.pan || 0, k);
      world.lift = lerp(a.lift || 0, b.lift || 0, k);
      const near = k > 0.5 ? j : i;
      if (near !== current) setNow((current = near));
      list.forEach((p) => p.el.classList.toggle("on", y > p.start - vh * 0.5 && y < p.end + vh * 0.3));
      document.documentElement.classList.toggle("reading", list[near].tall && y > list[near].start + 8);
    };
    const measure = () => {
      vh = window.innerHeight;
      parts.current = els.map((el) => {
        const start = el.getBoundingClientRect().top + window.scrollY;
        const h = el.offsetHeight;
        // columns that reach down to the rooftops push the city out of their way
        const low = [...el.querySelectorAll(vh < 500 ? "[data-low], .copy" : "[data-low]")].reduce((m, c) => Math.max(m, c.getBoundingClientRect().bottom + window.scrollY - start), 0);
        const crowd = clamp((low / vh - 0.68) / 0.3);
        return { el, start, end: Math.max(start, start + h - vh), crowd, tall: !el.classList.contains("pinned") && h > vh * 1.06 };
      });
      update();
    };

    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(root.current);
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", measure);
      document.documentElement.classList.remove("reading");
      world.driven = false;
    };
  }, [root]);

  const goTo = useCallback((i) => {
    const p = parts.current[i];
    if (!p) return;
    const y = p.el.classList.contains("pinned") ? (p.start + p.end) / 2 : p.start;
    if (window.__lenis) window.__lenis.scrollTo(y, { duration: 1.2, force: true });
    else window.scrollTo(0, y);
  }, []);

  return { now, goTo };
}

/* What the dots draw: `shape`, at `placement`. On stacked layouts `small`
   replaces the shape where there's no room beside the words. */
export function useDots({ shape, small, placement = "story" }) {
  const [stacked, setStacked] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia(STACKED);
    const on = () => setStacked(mq.matches);
    on();
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);
  const drawn = stacked && small ? small : shape;
  useEffect(() => void Object.assign(world, { shape: drawn, placement }), [drawn, placement]);
}
