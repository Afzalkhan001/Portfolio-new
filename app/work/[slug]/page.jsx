import Link from "next/link";
import { notFound } from "next/navigation";
import Reveal, { OverflowReveal } from "@/components/Reveal";
import CaseSchematic from "@/components/CaseSchematic";
import { featuredProjects, getProject } from "@/lib/data";

export function generateStaticParams() {
  return featuredProjects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) return {};
  return {
    title: `${p.name} — Afzal Khan`,
    description: p.summary,
  };
}

function Ledger({ title, items, accent }) {
  return (
    <div className="card h-full p-7">
      <h2 className="t-h3">{title}</h2>
      <ul className="mt-5 space-y-3">
        {items.map((d, i) => (
          <li key={d} className="grid grid-cols-[32px_1fr] items-baseline gap-3">
            <span className={`t-mono ${accent ? "text-blue" : "text-dim"}`}>
              {String(i + 1).padStart(2, "0")}
            </span>
            <p className="text-[15px] leading-relaxed text-ink-soft">{d}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default async function ProjectPage({ params }) {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p || !p.featured) notFound();

  const idx = featuredProjects.findIndex((x) => x.slug === slug);
  const next = featuredProjects[(idx + 1) % featuredProjects.length];

  return (
    <main className="relative pt-28">
      <article className="mx-auto max-w-6xl px-[5vw] pb-24 pt-10 xl:px-0">
        <Link href="/work" className="u-sweep t-mono-lg text-dim hover:text-ink">
          ← All work
        </Link>

        {/* title */}
        <div className="mt-8 flex flex-wrap items-center gap-2">
          <span className="chip">{p.context}</span>
          <span className="chip">{p.year}</span>
        </div>
        <h1 className="t-hero mt-6 max-w-[16ch]">
          <OverflowReveal>{p.name}</OverflowReveal>
        </h1>
        <OverflowReveal delay={0.1}>
          <p className="t-serif mt-4 max-w-3xl text-2xl text-dim sm:text-3xl">{p.tagline}</p>
        </OverflowReveal>

        {/* system flow schematic */}
        <Reveal delay={0.12}>
          <div className="card blueprint mt-12 overflow-hidden px-4 py-10 sm:px-10">
            <div className="overflow-x-auto">
              <CaseSchematic slug={p.slug} className="mx-auto w-full min-w-[480px] max-w-3xl" />
            </div>
            <p className="t-mono mt-4 text-center text-dim">How it works</p>
          </div>
        </Reveal>

        {/* lede + side rail */}
        <div className="mt-14 grid gap-12 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <Reveal delay={0.15}>
              <p className="max-w-2xl text-[20px] font-medium leading-relaxed text-ink">{p.summary}</p>
            </Reveal>

            <Reveal delay={0.22}>
              <div className="mt-10 max-w-2xl space-y-6">
                {p.overview.map((para) => (
                  <p key={para.slice(0, 32)} className="text-[16.5px] leading-[1.75] text-ink-soft">
                    {para}
                  </p>
                ))}
              </div>
            </Reveal>

            {p.links.length > 0 && (
              <Reveal delay={0.3}>
                <div className="mt-10 flex flex-wrap gap-3">
                  {p.links.map((l, i) => (
                    <a
                      key={l.href}
                      href={l.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`btn group ${i === 0 ? "btn-primary" : "btn-ghost"}`}
                    >
                      {l.label}
                      <span className="transition-transform duration-300 group-hover:translate-x-1">↗</span>
                    </a>
                  ))}
                </div>
              </Reveal>
            )}
          </div>

          <Reveal delay={0.25}>
            <div className="space-y-4 lg:sticky lg:top-28">
              {p.metric && (
                <div className="card bg-blue-tint !border-blue/15 p-7">
                  <p className="text-[clamp(2.4rem,4vw,3.4rem)] font-semibold leading-none tracking-tight text-blue">
                    {p.metric.value}
                  </p>
                  <p className="mt-3 text-[14px] text-ink-soft">{p.metric.label}</p>
                </div>
              )}
              <div className="card p-7">
                <p className="t-mono mb-3 text-dim">My role</p>
                <p className="t-serif text-xl leading-relaxed text-ink">{p.role}</p>
                <p className="t-mono mb-3 mt-8 text-dim">Stack</p>
                <div className="flex flex-wrap gap-2">
                  {p.stack.map((s) => (
                    <span key={s} className="chip">
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        </div>

        {/* capabilities + impact */}
        <div className="mt-16 grid gap-5 lg:grid-cols-2">
          <Reveal className="h-full">
            <Ledger title="What it does" items={p.features} />
          </Reveal>
          <Reveal delay={0.1} className="h-full">
            <Ledger title={p.impact ? "Impact" : "Under the hood"} items={p.impact || p.depth} accent />
          </Reveal>
        </div>

        {p.confidential && (
          <p className="mt-8 text-[13px] text-dim">
            Shared at a public case-study level — proprietary implementation details are left out.
          </p>
        )}

        {/* next case */}
        <Link href={`/work/${next.slug}`} className="card card-hover group mt-20 block p-8 sm:p-10">
          <span className="t-mono text-dim">Next project</span>
          <span className="t-h2 mt-3 flex items-baseline gap-4">
            {next.name}
            <span className="text-blue transition-transform duration-300 group-hover:translate-x-2">→</span>
          </span>
          <span className="mt-2 block text-[15px] text-dim">{next.tagline}</span>
        </Link>
      </article>
    </main>
  );
}
