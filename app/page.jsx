import Link from "next/link";
import WorkList from "@/components/WorkList";
import { HomeScene } from "@/components/three/Scene3D";
import { profile, stats, featuredProjects, experience } from "@/lib/data";

function Section({ title, aside, children }) {
  return (
    <section className="mx-auto max-w-6xl px-6 py-20 sm:py-24">
      <div className="mb-8 flex items-baseline justify-between gap-6">
        <h2 className="t-title">{title}</h2>
        {aside}
      </div>
      {children}
    </section>
  );
}

export default function Home() {
  return (
    <main>
      {/* intro */}
      <section className="mx-auto max-w-6xl px-6 pb-16 pt-32 sm:pt-40">
        <div className="grid items-center gap-6 lg:grid-cols-[1.05fr_1fr]">
        <div>
        <p className="flex items-center gap-2 text-[15px] text-dim">
          <span className="h-2 w-2 rounded-full bg-emerald-500" />
          {profile.availability}
        </p>

        <h1 className="t-display mt-6 max-w-[17ch]">
          I build AI products people use{" "}
          <span className="t-serif font-normal text-blue">every day.</span>
        </h1>

        <p className="mt-8 max-w-2xl text-[19px] leading-relaxed text-ink-soft">
          I’m Afzal Khan, Founding AI Engineer at Dridha Technologies in
          Hyderabad. I take AI products from idea to production — agents, RAG,
          generative image and video pipelines, and the full-stack apps around
          them.
        </p>

        <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-[16px]">
          <Link href="/work" className="link">See my work</Link>
          <a href="/Afzal_Khan_Resume.pdf" target="_blank" rel="noopener noreferrer" className="link">Résumé</a>
          <a href={`mailto:${profile.email}`} className="link">Email</a>
          <a href="https://github.com/Afzalkhan001" target="_blank" rel="noopener noreferrer" className="link">GitHub</a>
          <a href="https://www.linkedin.com/in/afzal-khan-ab727022a/" target="_blank" rel="noopener noreferrer" className="link">LinkedIn</a>
        </div>
        </div>

        <HomeScene className="hidden h-[460px] lg:block" />
        </div>

        {/* the numbers */}
        <dl className="mt-16 grid grid-cols-2 gap-x-8 gap-y-8 border-t border-line pt-10 lg:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label}>
              <dt className="text-[34px] font-semibold leading-none tracking-tight">{s.value}</dt>
              <dd className="mt-3 text-[15px] leading-snug text-dim">{s.label}</dd>
            </div>
          ))}
        </dl>
      </section>

      <Section
        title="Selected work"
        aside={
          <Link href="/work" className="link text-[15px]">
            All {featuredProjects.length} projects
          </Link>
        }
      >
        <WorkList items={featuredProjects.slice(0, 6)} />
      </Section>

      <Section
        title="Experience"
        aside={
          <Link href="/about" className="link text-[15px]">
            More about me
          </Link>
        }
      >
        <ul className="border-t border-line">
          {experience.map((e) => (
            <li key={e.n} className="grid gap-1 border-b border-line py-6 sm:grid-cols-[200px_1fr] sm:gap-10">
              <p className="text-[15px] text-faint">{e.period}</p>
              <div>
                <h3 className="text-[18px] font-semibold tracking-tight">
                  {e.role}
                  <span className="font-normal text-dim"> · {e.company}</span>
                </h3>
                <p className="mt-1 text-[16px] leading-relaxed text-dim">{e.points[0]}</p>
              </div>
            </li>
          ))}
        </ul>
      </Section>

      {/* contact */}
      <section className="mx-auto max-w-6xl px-6 pb-28 pt-8">
        <div className="rounded-2xl bg-ink px-8 py-14 text-paper sm:px-14">
          <h2 className="t-title max-w-[22ch] text-paper">
            Have a problem AI should be solving? Let’s talk.
          </h2>
          <p className="mt-4 max-w-xl text-[17px] leading-relaxed text-white/70">
            I’m open to remote AI engineering roles and freelance projects —
            agents, RAG chatbots, automation and generative media.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
            <a
              href={`mailto:${profile.email}`}
              className="rounded-full bg-paper px-6 py-3 text-[15px] font-medium text-ink transition-colors hover:bg-blue-soft"
            >
              {profile.email}
            </a>
            <Link href="/contact" className="text-[15px] text-white/70 underline underline-offset-4 hover:text-white">
              Other ways to reach me
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
