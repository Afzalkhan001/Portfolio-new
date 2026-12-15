"use client";

import Reveal, { OverflowReveal } from "./Reveal";
import { profile, services } from "@/lib/data";

export default function Connect() {
  const channels = [
    ...profile.socials,
    { label: "Résumé", href: profile.resume, handle: "PDF — download" },
  ];

  return (
    <section className="px-[4vw] pb-16 pt-6">
      <div className="mx-auto max-w-6xl rounded-[2rem] bg-ink px-[6vw] py-20 text-paper sm:px-16">
        <span className="inline-flex items-center gap-2 rounded-full bg-paper/10 px-3 py-1 text-[12px] font-medium text-blue-soft">
          <span className="h-1.5 w-1.5 rounded-full bg-blue-soft" />
          {profile.availability}
        </span>

        <a href={`mailto:${profile.email}`} className="group mt-8 block">
          <h1 className="t-hero max-w-[12ch]">
            <OverflowReveal>Let’s build</OverflowReveal>
            <OverflowReveal delay={0.08}>
              something <span className="t-serif text-blue-soft">useful.</span>
            </OverflowReveal>
          </h1>
          <span className="mt-6 inline-block text-[17px] text-paper/70 transition-transform duration-500 group-hover:translate-x-2">
            → {profile.email}
          </span>
        </a>

        <Reveal delay={0.2}>
          <p className="mt-10 max-w-md leading-relaxed text-paper/70">
            Startups shipping AI products, teams that need automation, founders
            who need execution — I help take AI from idea to production.
          </p>
        </Reveal>

        <Reveal delay={0.3}>
          <div className="mt-10 flex max-w-3xl flex-wrap gap-2.5">
            {services.map((s) => (
              <span
                key={s}
                className="rounded-full border border-paper/20 px-4 py-2 text-[13px] text-paper/80"
              >
                {s}
              </span>
            ))}
          </div>
        </Reveal>

        {/* channels */}
        <div className="mt-14 grid gap-3 sm:grid-cols-2">
          {channels.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.05}>
              <a
                href={s.href}
                target={s.href.startsWith("http") || s.href.endsWith(".pdf") ? "_blank" : undefined}
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-4 rounded-2xl border border-paper/15 p-6 transition-colors duration-300 hover:bg-paper hover:text-ink"
              >
                <span>
                  <span className="t-h3 block">{s.label}</span>
                  <span className="mt-1 block truncate text-[14px] text-paper/50 group-hover:text-ink/60">
                    {s.handle}
                  </span>
                </span>
                <span className="transition-transform duration-300 group-hover:translate-x-1">↗</span>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
