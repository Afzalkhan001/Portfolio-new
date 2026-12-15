import Link from "next/link";
import Hero from "@/components/Hero";
import Reveal, { OverflowReveal } from "@/components/Reveal";
import ProjectCard from "@/components/ProjectCard";
import { featuredProjects, experience, services } from "@/lib/data";

function SectionHead({ eyebrow, title, accent, right }) {
  return (
    <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
      <div>
        <p className="t-mono mb-3 text-blue">{eyebrow}</p>
        <h2 className="t-h2">
          <OverflowReveal>
            {title} {accent && <span className="t-serif text-dim">{accent}</span>}
          </OverflowReveal>
        </h2>
      </div>
      {right}
    </div>
  );
}

export default function Home() {
  const top = featuredProjects.slice(0, 6);

  return (
    <main className="relative">
      <Hero />

      {/* featured work */}
      <section className="mx-auto max-w-6xl px-[5vw] py-24 xl:px-0">
        <SectionHead
          eyebrow="Selected work"
          title="Shipped,"
          accent="in production"
          right={
            <Link href="/work" className="u-sweep t-mono-lg text-blue">
              All {featuredProjects.length} projects →
            </Link>
          }
        />
        <div className="grid gap-5 md:grid-cols-2">
          {top.map((p, i) => (
            <Reveal key={p.slug} delay={(i % 2) * 0.06} y={20} className="h-full">
              <ProjectCard p={p} />
            </Reveal>
          ))}
        </div>
      </section>

      {/* experience */}
      <section className="border-t rule">
        <div className="mx-auto max-w-6xl px-[5vw] py-24 xl:px-0">
          <SectionHead
            eyebrow="Experience"
            title="Where I"
            accent="work"
            right={
              <Link href="/about" className="u-sweep t-mono-lg text-blue">
                Full story &amp; skills →
              </Link>
            }
          />
          <div className="grid gap-5 lg:grid-cols-3">
            {experience.map((e, i) => (
              <Reveal key={e.n} delay={i * 0.06} className="h-full">
                <div className="card h-full p-7">
                  <span className="chip !text-blue">{e.period}</span>
                  <h3 className="t-h3 mt-5">{e.role}</h3>
                  <p className="mt-1 text-[14px] text-dim">
                    {e.official ? `${e.official} · ` : ""}
                    {e.company}
                  </p>
                  <ul className="mt-5 space-y-2.5">
                    {e.points.slice(0, 3).map((pt) => (
                      <li key={pt} className="flex gap-3 text-[14.5px] leading-snug text-ink-soft">
                        <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-blue" />
                        {pt}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* services */}
      <section className="border-t rule">
        <div className="mx-auto grid max-w-6xl gap-10 px-[5vw] py-24 lg:grid-cols-[1fr_1.4fr] lg:gap-20 xl:px-0">
          <div>
            <p className="t-mono mb-3 text-blue">What I can build for you</p>
            <h2 className="t-h2">
              <OverflowReveal>
                Freelance &amp; <span className="t-serif text-dim">contract</span>
              </OverflowReveal>
            </h2>
            <p className="mt-5 max-w-sm text-[16px] leading-relaxed text-ink-soft">
              Startups shipping AI products and teams that need automation — I
              help take AI from idea to production, fast.
            </p>
          </div>
          <Reveal>
            <div className="flex flex-wrap gap-3">
              {services.map((s) => (
                <span
                  key={s}
                  className="rounded-full border border-line bg-card px-5 py-3 text-[15px] text-ink-soft transition-colors duration-300 hover:border-ink hover:bg-ink hover:text-paper"
                >
                  {s}
                </span>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* github activity */}
      <section className="border-t rule">
        <div className="mx-auto max-w-6xl px-[5vw] py-24 xl:px-0">
          <SectionHead eyebrow="Open source" title="Always" accent="shipping" />
          <Reveal>
            <a
              href="https://github.com/Afzalkhan001"
              target="_blank"
              rel="noopener noreferrer"
              className="card card-hover block p-6 sm:p-8"
            >
              {/* contribution graph rendered by ghchart from the live profile */}
              <img
                src="https://ghchart.rshah.org/002fa7/Afzalkhan001"
                alt="Afzal Khan's GitHub contribution graph"
                className="w-full"
                loading="lazy"
              />
              <span className="t-mono mt-5 flex items-center justify-between text-dim">
                github.com/Afzalkhan001
                <span className="text-blue">open profile ↗</span>
              </span>
            </a>
          </Reveal>
        </div>
      </section>

      {/* contact strip */}
      <section className="px-[4vw] pb-16">
        <div className="mx-auto max-w-6xl overflow-hidden rounded-[2rem] bg-ink px-[6vw] py-20 text-paper sm:px-16">
          <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
            <h2 className="t-h2 max-w-[16ch]">
              <OverflowReveal>Have a problem AI</OverflowReveal>
              <OverflowReveal delay={0.07}>
                should be <span className="t-serif text-blue-soft">solving?</span>
              </OverflowReveal>
            </h2>
            <Reveal delay={0.2}>
              <Link
                href="/contact"
                className="btn group bg-paper text-ink hover:bg-blue-soft"
              >
                Start the conversation
                <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
              </Link>
            </Reveal>
          </div>
        </div>
      </section>
    </main>
  );
}
