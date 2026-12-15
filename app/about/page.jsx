import Reveal, { OverflowReveal } from "@/components/Reveal";
import { profile, experience, skills, achievements } from "@/lib/data";

export const metadata = {
  title: "About — Afzal Khan",
  description:
    "Founding AI Engineer at Dridha Technologies. AI agents, RAG, generative image and video, and AI security — taken from idea to production.",
};

export default function AboutPage() {
  return (
    <main className="relative pt-28">
      {/* intro */}
      <section className="hero-glow">
        <div className="mx-auto max-w-6xl px-[5vw] pb-20 pt-10 xl:px-0">
          <p className="t-mono mb-6 text-blue">About · First technical hire at Tamada Media</p>
          <h1 className="t-hero max-w-[15ch]">
            <OverflowReveal>An engineer who</OverflowReveal>
            <OverflowReveal delay={0.08}>
              treats AI as a <span className="t-serif text-blue">product,</span>
            </OverflowReveal>
            <OverflowReveal delay={0.16}>not a demo.</OverflowReveal>
          </h1>

          <Reveal delay={0.2}>
            <div className="mt-12 grid max-w-4xl gap-5 text-[17px] leading-relaxed text-ink-soft md:grid-cols-2">
              {profile.about.map((para, i) => (
                <p key={para.slice(0, 24)} className={i === 0 ? "md:col-span-2 text-[19px] text-ink" : ""}>
                  {para}
                </p>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* experience timeline */}
      <section className="border-t rule">
        <div className="mx-auto max-w-6xl px-[5vw] py-24 xl:px-0">
          <p className="t-mono mb-3 text-blue">Experience</p>
          <h2 className="t-h2 mb-12">
            <OverflowReveal>
              The <span className="t-serif text-dim">record</span>
            </OverflowReveal>
          </h2>

          <div className="space-y-5">
            {experience.map((e) => (
              <Reveal key={e.n}>
                <article className="card grid gap-6 p-7 sm:p-9 lg:grid-cols-[220px_1fr] lg:gap-12">
                  <div>
                    <span className="chip !text-blue">{e.period}</span>
                    <h3 className="t-h3 mt-5">{e.role}</h3>
                    <p className="mt-1 text-[14px] text-dim">
                      {e.official ? `${e.official} · ` : ""}
                      {e.company}
                    </p>
                    <p className="mt-3 text-[13px] italic text-dim">{e.note}</p>
                  </div>
                  <ul className="grid content-start gap-3 sm:grid-cols-2">
                    {e.points.map((pt) => (
                      <li key={pt} className="flex gap-3 text-[15px] leading-snug text-ink-soft">
                        <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-blue" />
                        {pt}
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            ))}
          </div>
          <p className="mt-6 text-[14px] text-dim">
            Education: B.Tech, Computer Science Engineering (Cyber Security), GIET College of Engineering, Rajahmundry — 2021 to 2025.
          </p>
        </div>
      </section>

      {/* skills grid */}
      <section className="border-t rule">
        <div className="mx-auto max-w-6xl px-[5vw] py-24 xl:px-0">
          <p className="t-mono mb-3 text-blue">Toolkit</p>
          <h2 className="t-h2 mb-12">
            <OverflowReveal>Skills</OverflowReveal>
          </h2>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {skills.map((g, i) => (
              <Reveal key={g.title} delay={(i % 3) * 0.06} className="h-full">
                <div className="card card-hover h-full p-7">
                  <span className="t-mono text-dim">{g.n}</span>
                  <h3 className="t-h3 mt-3">{g.title}</h3>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {g.items.map((it) => (
                      <span key={it} className="chip">
                        {it}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* achievements */}
      <section className="px-[4vw] pb-16">
        <div className="mx-auto max-w-6xl rounded-[2rem] bg-ink px-[6vw] py-20 text-paper sm:px-16">
          <h2 className="t-h2 mb-10">
            <OverflowReveal>
              On the <span className="t-serif text-blue-soft">record</span>
            </OverflowReveal>
          </h2>
          <div className="grid gap-4 md:grid-cols-2">
            {achievements.map((a, i) => (
              <Reveal key={a} delay={(i % 2) * 0.05}>
                <div className="flex h-full gap-5 rounded-2xl border border-paper/15 p-6">
                  <span className="t-mono text-blue-soft">{String(i + 1).padStart(2, "0")}</span>
                  <p className="text-[17px] font-medium leading-snug">{a}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
