import { profile, services } from "@/lib/data";

export default function Connect() {
  const channels = [
    ...profile.socials,
    { label: "Résumé", href: profile.resume, handle: "PDF" },
  ];

  return (
    <section className="mx-auto max-w-3xl px-6 pb-28 pt-36 sm:pt-44">
      <p className="flex items-center gap-2 text-[15px] text-dim">
        <span className="h-2 w-2 rounded-full bg-emerald-500" />
        {profile.availability}
      </p>
      <h1 className="t-display mt-6">
        Let’s build something <span className="t-serif font-normal text-blue">useful.</span>
      </h1>
      <p className="prose-body mt-8">
        <span className="block text-[18px] leading-relaxed text-ink-soft">
          Startups shipping AI products, teams that need automation, founders who
          need execution — I help take AI from idea to production. Email is the
          fastest way to reach me.
        </span>
      </p>

      <a
        href={`mailto:${profile.email}`}
        className="mt-10 inline-block rounded-full bg-ink px-7 py-3.5 text-[16px] font-medium text-paper transition-colors hover:bg-blue"
      >
        {profile.email}
      </a>

      <ul className="mt-16 border-t border-line">
        {channels.map((s) => (
          <li key={s.label} className="border-b border-line">
            <a
              href={s.href}
              target={s.href.startsWith("http") || s.href.endsWith(".pdf") ? "_blank" : undefined}
              rel="noopener noreferrer"
              className="row group -mx-4 flex items-center justify-between rounded-lg px-4 py-5 hover:bg-paper-2"
            >
              <span className="text-[18px] font-semibold">{s.label}</span>
              <span className="flex items-center gap-3 text-[16px] text-dim">
                {s.handle}
                <span className="transition-transform group-hover:translate-x-1">↗</span>
              </span>
            </a>
          </li>
        ))}
      </ul>

      <h2 className="t-title mt-20">What I can build for you</h2>
      <p className="mt-4 text-[17px] leading-relaxed text-dim">{services.join(" · ")}</p>
    </section>
  );
}
