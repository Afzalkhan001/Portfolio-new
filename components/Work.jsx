"use client";

import Reveal, { OverflowReveal } from "./Reveal";
import ProjectCard from "./ProjectCard";
import { projects, featuredProjects } from "@/lib/data";

export default function Work() {
  const secondary = projects.filter((p) => !p.featured);

  return (
    <section id="work" className="mx-auto max-w-6xl px-[5vw] pb-24 pt-10 xl:px-0">
      <div className="mb-12">
        <p className="t-mono mb-3 text-blue">{featuredProjects.length} case studies</p>
        <h1 className="t-hero">
          <OverflowReveal>
            Selected <span className="t-serif text-dim">work</span>
          </OverflowReveal>
        </h1>
        <p className="mt-6 max-w-xl text-[17px] leading-relaxed text-ink-soft">
          AI products in production at Dridha Technologies and Tamada Media, a
          freelance client build, and my open-source projects.
        </p>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        {featuredProjects.map((p, i) => (
          <Reveal key={p.slug} delay={(i % 2) * 0.06} y={20} className="h-full">
            <ProjectCard p={p} />
          </Reveal>
        ))}
      </div>

      {/* everything else */}
      <div className="mb-8 mt-24">
        <p className="t-mono mb-3 text-blue">Smaller builds</p>
        <h2 className="t-h2">
          <OverflowReveal>
            More <span className="t-serif text-dim">projects</span>
          </OverflowReveal>
        </h2>
      </div>

      <Reveal>
        <div className="card divide-y divide-line overflow-hidden">
          {secondary.map((p) => (
            <article
              key={p.n}
              className="grid gap-2 px-6 py-5 sm:grid-cols-[80px_230px_1fr_auto] sm:items-baseline sm:gap-8"
            >
              <span className="t-mono text-dim">{p.year}</span>
              <h3 className="text-[16px] font-semibold">{p.name}</h3>
              <p className="text-[14px] leading-relaxed text-dim">{p.summary}</p>
              <span className="t-mono text-dim">{p.context}</span>
            </article>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
