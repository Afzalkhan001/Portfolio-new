"use client";

import Link from "next/link";
import CaseSchematic from "./CaseSchematic";
import { primaryLive } from "@/lib/data";

/* A project card: schematic thumbnail, name, one key number, stack chips. */
export default function ProjectCard({ p, large = false }) {
  const live = primaryLive(p);

  return (
    <div className="card card-hover group relative flex h-full flex-col overflow-hidden">
      <Link
        href={`/work/${p.slug}`}
        aria-label={`${p.name} — case study`}
        className="absolute inset-0 z-0"
      />

      {/* visual */}
      <div className="blueprint relative border-b rule bg-paper-2/60 px-6 py-6">
        <CaseSchematic
          slug={p.slug}
          className={`mx-auto w-full ${large ? "max-w-[460px]" : "max-w-[380px]"}`}
        />
        {p.metric && (
          <div className="absolute right-4 top-4 rounded-xl border border-line bg-card/90 px-3 py-2 text-right shadow-sm backdrop-blur">
            <p className="text-[20px] font-semibold leading-none tracking-tight text-blue">
              {p.metric.value}
            </p>
            <p className="mt-1 text-[11px] text-dim">{p.metric.label}</p>
          </div>
        )}
      </div>

      {/* text */}
      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-center justify-between gap-3">
          <span className="t-mono text-dim">{p.context}</span>
          <span className="t-mono text-dim">{p.year}</span>
        </div>
        <h3 className="t-h3 mt-3 flex items-center gap-2">
          {p.name}
          <span className="text-blue opacity-0 transition-all duration-300 group-hover:translate-x-1 group-hover:opacity-100">
            →
          </span>
        </h3>
        <p className="mt-2 text-[15px] leading-relaxed text-ink-soft">{p.tagline}</p>

        <div className="mt-auto flex flex-wrap items-center gap-2 pt-5">
          {p.stack.slice(0, 4).map((s) => (
            <span key={s} className="chip">
              {s}
            </span>
          ))}
          {live && (
            <a
              href={live.href}
              target="_blank"
              rel="noopener noreferrer"
              className="relative z-10 ml-auto rounded-full bg-blue px-3 py-1 text-[12px] font-medium text-paper transition-colors hover:bg-ink"
            >
              {live.label} ↗
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
