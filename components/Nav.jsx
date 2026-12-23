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
  const item = "px-[9px] py-3 underline-offset-[6px] decoration-[1.5px] hover:underline sm:px-4";

  return (
    <header className="fixed inset-x-0 top-0 z-30 text-[var(--ink)]">
      <div className="relative flex h-[68px] items-center justify-between gap-4 px-[var(--gutter)]">
        <Link href="/" className="whitespace-nowrap py-2 text-[1.12rem] font-[640] tracking-[-0.01em]">
          Afzal Khan
        </Link>
        <nav aria-label="Main" className="-mr-[9px] flex items-center whitespace-nowrap text-[1rem] font-[540] sm:-mr-4">
          {links.map((l) => {
            const active = pathname === l.href || pathname.startsWith(l.href + "/");
            return (
              <Link key={l.href} href={l.href} aria-current={active ? "page" : undefined} className={`${item} ${active ? "underline" : ""}`}>
                {l.label}
              </Link>
            );
          })}
          <a href="/Afzal_Khan_Resume.pdf" target="_blank" rel="noopener noreferrer" className={item}>
            Résumé
          </a>
        </nav>
      </div>
    </header>
  );
}
