"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { OverflowReveal } from "./Reveal";
import Marquee from "./Marquee";
import { profile, stats } from "@/lib/data";

const EASE = [0.22, 1, 0.36, 1];

export default function Hero() {
  return (
    <section className="hero-glow relative pt-36 sm:pt-40">
      <div className="mx-auto max-w-6xl px-[5vw] xl:px-0">
        {/* availability */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: EASE }}
          className="mb-8 flex flex-wrap items-center gap-3"
        >
          <span className="chip !border-blue/20 !bg-blue-tint !text-blue">
            <span className="h-1.5 w-1.5 rounded-full bg-blue" />
            {profile.availability}
          </span>
          <span className="chip">Hyderabad, India · Remote-friendly</span>
        </motion.div>

        {/* the statement */}
        <h1 className="t-hero max-w-[15ch]">
          <OverflowReveal>I build AI products</OverflowReveal>
          <OverflowReveal delay={0.08}>
            people use <span className="t-serif text-blue">every day.</span>
          </OverflowReveal>
        </h1>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 0.6, ease: EASE }}
          className="mt-8 grid gap-8 lg:grid-cols-[1.25fr_1fr] lg:items-end"
        >
          <p className="max-w-xl text-[18px] leading-relaxed text-ink-soft">
            I’m Afzal Khan, Founding AI Engineer at Dridha Technologies. I take
            AI products from idea to production — agents, RAG, generative image
            and video pipelines, and the full-stack apps around them.
          </p>
          <div className="flex flex-wrap items-center gap-3 lg:justify-end">
            <Link href="/work" className="btn btn-primary group">
              See the work
              <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
            </Link>
            <Link href="/contact" className="btn btn-ghost">
              Get in touch
            </Link>
          </div>
        </motion.div>

        {/* proof: the numbers */}
        <div className="mt-14 grid grid-cols-2 gap-3 lg:grid-cols-4">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.45 + i * 0.07, duration: 0.6, ease: EASE }}
              className="card p-5 sm:p-6"
            >
              <p className="text-[clamp(1.8rem,3.4vw,2.6rem)] font-semibold leading-none tracking-tight text-ink">
                {s.value}
              </p>
              <p className="mt-3 text-[13px] leading-snug text-dim">{s.label}</p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* capability ticker */}
      <div className="mt-16 border-y rule py-3">
        <Marquee baseVelocity={1.2} className="text-dim">
          {[
            "LLM Agents",
            "RAG",
            "Generative Image & Video",
            "AI Security",
            "Workflow Automation",
            "Full-Stack AI",
            "Claude Code",
          ].map((t) => (
            <span key={t} className="t-mono mx-6 flex items-center gap-6">
              {t}
              <span className="inline-block h-1 w-1 rounded-full bg-blue" />
            </span>
          ))}
        </Marquee>
      </div>
    </section>
  );
}
