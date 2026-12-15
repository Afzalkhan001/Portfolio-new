import Link from "next/link";
import { notFound } from "next/navigation";
import { ProjectScene } from "@/components/three/Scene3D";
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

export default async function ProjectPage({ params }) {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p || !p.featured) notFound();

  const idx = featuredProjects.findIndex((x) => x.slug === slug);
  const next = featuredProjects[(idx + 1) % featuredProjects.length];
  const second = p.impact ? { title: "Impact", items: p.impact } : { title: "Under the hood", items: p.depth };

  return (
    <main>
      <article className="mx-auto max-w-3xl px-6 pb-24 pt-32 sm:pt-40">
        <Link href="/work" className="text-[15px] text-dim hover:text-ink">
          ← All work
        </Link>

        <h1 className="t-display mt-8">{p.name}</h1>
        <p className="mt-4 text-[21px] leading-snug text-dim">{p.tagline}</p>

        {/* facts */}
        <dl className="mt-10 grid gap-6 border-y border-line py-6 text-[15px] sm:grid-cols-[1fr_1fr_1.4fr]">
          <div>
            <dt className="t-label">Where</dt>
            <dd className="mt-1 text-ink-soft">{p.context}</dd>
          </div>
          <div>
            <dt className="t-label">When</dt>
            <dd className="mt-1 text-ink-soft">{p.year}</dd>
          </div>
          <div>
            <dt className="t-label">My role</dt>
            <dd className="mt-1 text-ink-soft">{p.role}</dd>
          </div>
        </dl>

        {p.metric && (
          <p className="mt-10 flex flex-wrap items-baseline gap-x-4 gap-y-1">
            <span className="text-[48px] font-semibold leading-none tracking-tight text-blue">
              {p.metric.value}
            </span>
            <span className="text-[18px] text-dim">{p.metric.label}</span>
          </p>
        )}

        <p className="mt-10 text-[21px] font-medium leading-relaxed text-ink">{p.summary}</p>

        <div className="prose-body mt-8">
          {p.overview.map((para) => (
            <p key={para.slice(0, 32)}>{para}</p>
          ))}
        </div>

        {p.links.length > 0 && (
          <div className="mt-10 flex flex-wrap gap-3">
            {p.links.map((l, i) => (
              <a
                key={l.href}
                href={l.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`rounded-full px-5 py-2.5 text-[15px] font-medium transition-colors ${
                  i === 0
                    ? "bg-ink text-paper hover:bg-blue"
                    : "border border-line text-ink hover:border-ink"
                }`}
              >
                {l.label} ↗
              </a>
            ))}
          </div>
        )}
      </article>

      {/* how it works — interactive 3D model of the system */}
      <figure className="mx-auto max-w-6xl border-y border-line px-4 py-6 sm:px-6">
        <ProjectScene slug={p.slug} className="h-[560px] w-full sm:h-[400px]" />
        <figcaption className="mt-2 text-center text-[14px] text-faint">
          How {p.name} works — each chip is a stage; the blue dot is data moving through it.
        </figcaption>
      </figure>

      <div className="mx-auto max-w-3xl px-6 py-20">
        <div className="grid gap-12 sm:grid-cols-2">
          <section>
            <h2 className="text-[20px] font-semibold tracking-tight">What it does</h2>
            <ul className="bullets mt-5 text-[16.5px] leading-relaxed">
              {p.features.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
          </section>
          <section>
            <h2 className="text-[20px] font-semibold tracking-tight">{second.title}</h2>
            <ul className="bullets mt-5 text-[16.5px] leading-relaxed">
              {second.items.map((d) => (
                <li key={d}>{d}</li>
              ))}
            </ul>
          </section>
        </div>

        <div className="mt-14">
          <h2 className="t-label">Built with</h2>
          <p className="mt-2 text-[16px] text-ink-soft">{p.stack.join(" · ")}</p>
        </div>

        {p.confidential && (
          <p className="mt-10 text-[14px] text-faint">
            Shared at a public case-study level; proprietary implementation details are left out.
          </p>
        )}

        <Link
          href={`/work/${next.slug}`}
          className="group mt-16 block border-t border-line pt-10"
        >
          <span className="t-label">Next project</span>
          <span className="mt-2 flex items-baseline gap-3 text-[28px] font-semibold tracking-tight">
            {next.name}
            <span className="text-blue transition-transform duration-300 group-hover:translate-x-1">→</span>
          </span>
          <span className="mt-1 block text-[16px] text-dim">{next.tagline}</span>
        </Link>
      </div>
    </main>
  );
}
