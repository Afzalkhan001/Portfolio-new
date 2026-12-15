"use client";

import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t rule bg-paper px-[5vw] py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
        <span className="text-[13px] text-dim">
          © {new Date().getFullYear()} Afzal Khan — AI Engineer
        </span>
        <nav className="flex gap-6 text-[13px]">
          <Link href="/work" className="u-sweep text-dim hover:text-ink">Work</Link>
          <Link href="/about" className="u-sweep text-dim hover:text-ink">About</Link>
          <Link href="/contact" className="u-sweep text-dim hover:text-ink">Contact</Link>
          <a href="https://github.com/Afzalkhan001" target="_blank" rel="noopener noreferrer" className="u-sweep text-dim hover:text-ink">GitHub</a>
          <a href="https://www.linkedin.com/in/afzal-khan-ab727022a/" target="_blank" rel="noopener noreferrer" className="u-sweep text-dim hover:text-ink">LinkedIn</a>
        </nav>
      </div>
    </footer>
  );
}
