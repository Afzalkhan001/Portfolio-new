import { profile, experience, skills, achievements } from "@/lib/data";

export const metadata = {
  title: "About — Afzal Khan",
  description:
    "Founding AI Engineer at Dridha Technologies. AI agents, RAG, generative image and video, and AI security — taken from idea to production.",
};

export default function AboutPage() {
  return (
    <main className="mx-auto max-w-3xl px-6 pb-28 pt-36 sm:pt-44">
      <h1 className="t-display">
        I treat AI as a <span className="t-serif font-normal text-blue">product,</span> not a demo.
      </h1>

      <div className="prose-body mt-10">
        {profile.about.map((para) => (
          <p key={para.slice(0, 24)}>{para}</p>
        ))}
      </div>

      {/* highlights */}
      <h2 className="t-title mt-20">Highlights</h2>
      <ul className="bullets mt-6 text-[17px] leading-relaxed">
        {achievements.map((a) => (
          <li key={a}>{a}</li>
        ))}
      </ul>

      {/* experience */}
      <h2 className="t-title mt-20">Experience</h2>
      <div className="mt-6 border-t border-line">
        {experience.map((e) => (
          <article key={e.n} className="border-b border-line py-8">
            <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
              <h3 className="text-[19px] font-semibold tracking-tight">{e.role}</h3>
              <p className="text-[15px] text-faint">{e.period}</p>
            </div>
            <p className="mt-1 text-[16px] text-dim">
              {e.official ? `${e.official} · ` : ""}
              {e.company}
            </p>
            <ul className="bullets mt-5 text-[16.5px] leading-relaxed">
              {e.points.map((pt) => (
                <li key={pt}>{pt}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>

      {/* skills */}
      <h2 className="t-title mt-20">Skills</h2>
      <dl className="mt-6 border-t border-line">
        {skills.map((g) => (
          <div key={g.title} className="grid gap-1 border-b border-line py-5 sm:grid-cols-[220px_1fr] sm:gap-8">
            <dt className="text-[16px] font-semibold">{g.title}</dt>
            <dd className="text-[16px] leading-relaxed text-dim">{g.items.join(" · ")}</dd>
          </div>
        ))}
      </dl>

      <h2 className="t-title mt-20">Education</h2>
      <p className="mt-4 text-[17px] text-ink-soft">
        B.Tech, Computer Science Engineering (Cyber Security)
        <span className="text-dim"> · GIET College of Engineering, Rajahmundry · 2021–2025</span>
      </p>
    </main>
  );
}
