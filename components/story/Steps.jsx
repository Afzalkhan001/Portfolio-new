"use client";

import { useEffect, useState } from "react";
import { world } from "@/lib/world";
import { Fade, Rise } from "./bits";

const HOLD = 3200; // ms on each step

/* Which step is showing. It walks through once when the section arrives,
   then rests; choosing a step stops the walk. */
export function useSteps(count, live) {
  const [at, setAt] = useState(0);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (!live) return;
    setAt(0);
    setPlaying(!world.calm);
    return () => setPlaying(false);
  }, [live]);

  useEffect(() => {
    if (!playing) return;
    const t = setTimeout(() => (at < count - 1 ? setAt(at + 1) : setPlaying(false)), HOLD);
    return () => clearTimeout(t);
  }, [playing, at, count]);

  const pick = (i) => {
    setPlaying(false);
    setAt(i);
  };
  const toggle = () => {
    if (!playing && at === count - 1) setAt(0);
    setPlaying(!playing);
  };
  return { at, playing, pick, toggle, last: at === count - 1 };
}

/* A list on the left; the dots draw the current line on the right. */
export default function Steps({ title, items, steps, note, numbered = true }) {
  const { at, playing, pick, toggle, last } = steps;
  return (
    <div className="pane">
      <div className="copy">
        <Rise className="t-chapter">{title}</Rise>
        <Fade i={2}>
          <ol className={`steps ${numbered ? "" : "plain"} ${items.length > 6 ? "many" : ""} ${playing ? "playing" : ""}`} style={{ "--hold": `${HOLD}ms` }}>
            {items.map((s, i) => (
              <li key={s.text} className={i < at ? "done" : i === at ? "at" : ""}>
                <button type="button" aria-current={i === at ? "step" : undefined} onClick={() => pick(i)}>
                  <i aria-hidden="true">{numbered ? i + 1 : ""}</i>
                  <span>{s.text}</span>
                </button>
              </li>
            ))}
          </ol>
        </Fade>
        {note && <Fade i={4} as="p" className="t-body mt-5">{note}</Fade>}
      </div>
      <Fade i={4} className="demo low">
        <button type="button" className="chip" onClick={toggle}>{playing ? "Pause" : last ? "Play again" : "Play"}</button>
      </Fade>
    </div>
  );
}
