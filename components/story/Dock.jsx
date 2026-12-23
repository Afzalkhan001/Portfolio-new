"use client";

import { useEffect, useRef } from "react";

/* The menu along the bottom: every section by name, with the current one filled in. */
export default function Dock({ items, now, goTo }) {
  const bar = useRef(null);

  // on small screens the menu scrolls sideways; keep the current name in view
  useEffect(() => {
    const el = bar.current;
    const on = el.querySelector("[aria-current]");
    if (!on || el.scrollWidth <= el.clientWidth) return;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollTo({ left: on.offsetLeft - (el.clientWidth - on.offsetWidth) / 2, behavior: calm ? "auto" : "smooth" });
  }, [now]);

  return (
    <nav aria-label="On this page" className="dock">
      <div ref={bar}>
        {items.map((it) => (
          <button key={it.stage} type="button" aria-current={now === it.stage ? "true" : undefined} onClick={() => goTo(it.stage)}>
            {it.label}
          </button>
        ))}
      </div>
    </nav>
  );
}
