"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { label: "Work", href: "/work" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export default function Nav() {
  const pathname = usePathname();

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-line/70 bg-paper/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 sm:px-6">
        <Link href="/" className="whitespace-nowrap text-[16px] font-semibold tracking-tight">
          Afzal Khan
        </Link>

        <nav className="flex items-center gap-4 whitespace-nowrap text-[14px] sm:gap-7 sm:text-[15px]">
          {links.map((l) => {
            const active = pathname === l.href || pathname.startsWith(l.href + "/");
            return (
              <Link
                key={l.href}
                href={l.href}
                className={`transition-colors ${active ? "text-ink" : "text-dim hover:text-ink"}`}
              >
                {l.label}
              </Link>
            );
          })}
          <a
            href="/Afzal_Khan_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="text-dim transition-colors hover:text-ink"
          >
            Résumé<span className="hidden sm:inline"> ↗</span>
          </a>
        </nav>
      </div>
    </header>
  );
}
