import Link from "next/link";
import { Fade, Rise } from "./bits";

/* A moon lit to `phase` (0 new, 1 full), drawn as one path. */
export function Moon({ phase, className = "" }) {
  const r = 46;
  const k = r * Math.abs(1 - 2 * phase);
  const sweep = phase > 0.5 ? 1 : 0;
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
      <circle cx="50" cy="50" r={r} fill="currentColor" opacity="0.1" />
      {phase >= 1 ? (
        <circle cx="50" cy="50" r={r} fill="#f3ecd8" />
      ) : (
        <path d={`M50 ${50 - r} A${r} ${r} 0 0 1 50 ${50 + r} A${k} ${r} 0 0 ${sweep} 50 ${50 - r}Z`} fill="#f3ecd8" />
      )}
    </svg>
  );
}

const PHASE = [1, 0.55, 0.2]; // the current job is the full moon

export default function Moons({ items, full }) {
  return (
    <div className="stack">
      <Rise className="t-chapter">Experience</Rise>
      <ol className={`moons ${full ? "full" : ""}`}>
        {items.map((e, i) => (
          <Fade as="li" key={e.n} i={i * 3 + 2} >
            <Moon phase={PHASE[i]} className="moon" />
            <div>
              <p className="t-small">{e.period.replace("—", "to")}</p>
              <h3 className="mt-1 text-[1.35rem] font-[620] leading-tight tracking-[-0.01em]">{e.role}</h3>
              <p className="mt-1 text-[1.04rem] font-[500] leading-snug">{e.company}</p>
              {full && e.official && <p className="t-small mt-1">Official title: {e.official}</p>}
              {full ? (
                <ul className="dots t-body mt-4">{e.points.map((x) => <li key={x}>{x}</li>)}</ul>
              ) : (
                <p className="t-body mt-3">{e.line}</p>
              )}
            </div>
          </Fade>
        ))}
      </ol>
      {!full && (
        <Fade i={11} className="mt-10">
          <Link href="/about" className="btn line">More about me</Link>
        </Fade>
      )}
    </div>
  );
}
