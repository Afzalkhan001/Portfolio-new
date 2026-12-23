"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { STACKED } from "@/components/story/useScenes";
import { PROJECT_SHAPE, PROJECT_STAGE, stageIndex } from "@/lib/day";
import { world } from "@/lib/world";

const shapeOf = (slug) => PROJECT_SHAPE[slug] || `icon-${slug}`;
const LATE = stageIndex("late");
const SMALL = ["g-bot", "g-papers", "g-people", "g-photo", "g-sound", "g-chat"]; // one per smaller build, in order

/* All the work, as one plain list. A day goes by as you read down the main
   projects. The dots draw whichever row you point at, or the one mid-screen. */
export default function WorkList({ main, more, small }) {
  const list = useRef(null);
  const [shape, setShape] = useState(shapeOf(main[0].slug));
  const [wide, setWide] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia(STACKED);
    const onMq = () => setWide(!mq.matches);
    onMq();
    mq.addEventListener("change", onMq);
    const rows = [...list.current.querySelectorAll("[data-shape]")];
    const onScroll = () => {
      const mid = window.innerHeight * 0.46;
      let best = rows[0];
      let low = Infinity;
      for (const r of rows) {
        const b = r.getBoundingClientRect();
        const d = Math.abs((b.top + b.bottom) / 2 - mid);
        if (d < low) [low, best] = [d, r];
      }
      if (window.scrollY < 60) best = rows[0];
      setShape(best.dataset.shape);
      world.goal = +best.dataset.sky;
      document.documentElement.classList.toggle("reading", window.scrollY > 40);
    };
    Object.assign(world, { driven: false, placement: "list", tilt: 1, pan: 0, lift: 0 });
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      mq.removeEventListener("change", onMq);
      window.removeEventListener("scroll", onScroll);
      document.documentElement.classList.remove("reading");
    };
  }, [main]);
  useEffect(() => void (world.shape = wide ? shape : "lake"), [wide, shape]);

  const group = (title, items, sky) => (
    <section className="mt-14">
      <h2 className="t-title">{title}</h2>
      <ul className="rows">
        {items.map((p) => (
          <li key={p.slug}>
            <Link
              href={`/work/${p.slug}`}
              data-shape={shapeOf(p.slug)}
              data-sky={sky ?? stageIndex(PROJECT_STAGE[p.slug])}
              className={wide && shape === shapeOf(p.slug) ? "at" : ""}
              onPointerEnter={() => setShape(shapeOf(p.slug))}
              onFocus={() => setShape(shapeOf(p.slug))}
            >
              <span className="name">{p.name}</span>
              <span className="what">{p.tagline}</span>
              {p.result && <span className="num">{p.result}</span>}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );

  return (
    <div ref={list} className="worklist">
      <h1 className="t-chapter">Work</h1>
      <p className="t-lead mt-4">AI products I’ve built or led. Open one to see how it works.</p>
      {group("Main projects", main)}
      {group("More projects", more, LATE)}
      <section className="mt-14">
        <h2 className="t-title">Smaller builds</h2>
        <ul className="rows">
          {small.map((p, i) => (
            <li key={p.name}>
              <div data-shape={SMALL[i]} data-sky={LATE} className={wide && shape === SMALL[i] ? "at" : ""} onPointerEnter={() => setShape(SMALL[i])}>
                <span className="name">{p.name}</span>
                <span className="what">{p.summary}</span>
                <span className="num">{p.context}, {p.year}</span>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
