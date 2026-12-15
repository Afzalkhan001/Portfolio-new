import WorkList from "./WorkList";
import { projects, featuredProjects } from "@/lib/data";

export default function Work() {
  const secondary = projects.filter((p) => !p.featured);

  return (
    <section className="mx-auto max-w-6xl px-6 pb-28 pt-36 sm:pt-44">
      <h1 className="t-display">Work</h1>
      <p className="mt-6 max-w-2xl text-[19px] leading-relaxed text-ink-soft">
        AI products running in production at Dridha Technologies and Tamada
        Media, a freelance client build, and my open-source projects.
      </p>

      <div className="mt-14">
        <WorkList items={featuredProjects} />
      </div>

      <h2 className="t-title mt-24">Smaller builds</h2>
      <ul className="mt-8 border-t border-line">
        {secondary.map((p) => (
          <li key={p.n} className="grid gap-1 border-b border-line py-6 sm:grid-cols-[200px_1fr] sm:gap-10">
            <p className="text-[15px] text-faint">
              {p.year} · {p.context}
            </p>
            <div>
              <h3 className="text-[18px] font-semibold tracking-tight">{p.name}</h3>
              <p className="mt-1 text-[16px] leading-relaxed text-dim">{p.summary}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
