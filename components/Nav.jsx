"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";

const links = [
  { label: "Work", href: "/work" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

/* Floating glass pill nav */
export default function Nav() {
  const pathname = usePathname();

  return (
    <motion.header
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-x-0 top-0 z-[90] px-[4vw] pt-4"
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-2 rounded-full border border-line bg-paper/75 py-2 pl-2.5 pr-2 sm:gap-3 sm:pl-5 shadow-[0_8px_30px_-12px_rgba(22,21,19,0.15)] backdrop-blur-xl">
        <Link href="/" className="flex items-center gap-2.5">
          <span className="grid h-7 w-7 place-items-center rounded-full bg-ink text-[11px] font-semibold text-paper">
            AK
          </span>
          <span className="hidden text-[15px] font-semibold tracking-tight sm:inline">
            Afzal Khan
          </span>
        </Link>

        <span className="hidden items-center gap-2 rounded-full bg-blue-tint px-3 py-1 text-[12px] font-medium text-blue lg:flex">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-blue opacity-40" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-blue" />
          </span>
          Open to work
        </span>

        <nav className="flex items-center gap-0.5 sm:gap-2">
          {links.map((l) => {
            const active = pathname === l.href || pathname.startsWith(l.href + "/");
            return (
              <Link
                key={l.href}
                href={l.href}
                className={`rounded-full px-2.5 py-1.5 text-[13px] font-medium transition-colors sm:px-3 sm:text-[14px] ${
                  active ? "bg-ink text-paper" : "text-ink hover:bg-paper-2"
                }`}
              >
                {l.label}
              </Link>
            );
          })}
          <a
            href="/Afzal_Khan_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary ml-1 !gap-1 !px-3 !py-1.5 text-[13px] sm:!px-4"
          >
            Résumé
            <span className="hidden text-[11px] sm:inline">↗</span>
          </a>
        </nav>
      </div>
    </motion.header>
  );
}
