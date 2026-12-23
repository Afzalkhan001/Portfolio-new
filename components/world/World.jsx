"use client";

import { useEffect, useRef } from "react";
import { world } from "@/lib/world";
import { STAGES } from "@/lib/day";

/* Mounts the scene once, behind every page, so moving between pages
   moves the sky instead of reloading it. */
export default function World() {
  const ref = useRef(null);

  useEffect(() => {
    let stop = false;
    let api;
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    world.calm = media.matches;
    const onMedia = () => (world.calm = media.matches);
    media.addEventListener("change", onMedia);

    (async () => {
      // the first letters the dots draw need the right font
      const fam = getComputedStyle(document.documentElement).getPropertyValue("--font-anek");
      await Promise.race([
        document.fonts.load(`800 100px ${fam}`, "Afzal Khan GOOD MORNING True? Hello! 0123456789,+× lakh sec ms st").catch(() => {}),
        new Promise((r) => setTimeout(r, 1200)),
      ]);
      const { start } = await import("./engine");
      if (stop) return;
      try {
        api = start(ref.current);
        world.api = api;
        // draw the heavier shapes while nothing else is happening
        const idle = window.requestIdleCallback || ((f) => setTimeout(f, 200));
        const warm = ["letter", "readers", "bubble-en", "wall", "wave", "stack", "sphere", "stars", "sun"];
        const next = () => {
          if (stop || !warm.length) return;
          api.warm(warm.shift());
          idle(next);
        };
        setTimeout(() => idle(next), 1200);
      } catch {
        // no WebGL: the page still reads, on a plain sky
        document.documentElement.classList.remove("opening");
        const s = STAGES[0];
        const root = document.documentElement.style;
        root.setProperty("--ink", s.ink);
        root.setProperty("--sky-top", s.top);
        root.setProperty("--sky-low", s.low);
        world.plain = true;
      }
    })();

    return () => {
      stop = true;
      media.removeEventListener("change", onMedia);
      api?.stop();
      world.api = undefined;
      world.ready = false;
    };
  }, []);

  return <canvas ref={ref} className="world" aria-hidden="true" />;
}
