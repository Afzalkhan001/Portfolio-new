import Link from "next/link";
import { CONSTELLATIONS } from "@/lib/day";
import { getProject } from "@/lib/data";
import { Fade, Rise } from "./bits";

const MORE = ["nori-ai-browser", "daily-mattr", "kiwikoo", "hypercut", "72-cold", "stride", "pikoos"];

function Figure({ slug }) {
  const { pts, lines } = CONSTELLATIONS[slug];
  return (
    <svg viewBox="0 0 100 100" className="block w-[104px] lg:w-[min(132px,15vh)]" aria-hidden="true">
      {lines.map(([a, b], i) => (
        <line key={i} pathLength="1" x1={pts[a][0]} y1={pts[a][1]} x2={pts[b][0]} y2={pts[b][1]} style={{ "--i": i }} />
      ))}
      {pts.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={1.3 + ((i * 7) % 4) * 0.28} />
      ))}
    </svg>
  );
}

export default function Constellations() {
  return (
    <div className="stack">
      <Rise className="t-chapter">More projects</Rise>
      <ul className="mt-9 grid grid-cols-2 gap-x-5 gap-y-8 sm:grid-cols-3 lg:mt-[min(3rem,5vh)] lg:grid-cols-4 lg:gap-x-10 lg:gap-y-[min(2.5rem,4vh)]">
        {MORE.map((slug, i) => {
          const p = getProject(slug);
          return (
            <li key={slug} className="fade" style={{ "--i": i + 1 }}>
              <Link href={`/work/${slug}`} className="constellation block">
                <Figure slug={slug} />
                <span className="mt-1 block text-[1.2rem] font-[620] leading-tight">{p.name}</span>
                <span className="t-small mt-1 block">{p.short}</span>
              </Link>
            </li>
          );
        })}
        <li className="fade flex items-end" style={{ "--i": MORE.length + 1 }}>
          <Link href="/work" className="btn line">See all work</Link>
        </li>
      </ul>
    </div>
  );
}
