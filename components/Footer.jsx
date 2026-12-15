import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-6 py-10 text-[14px] text-dim sm:flex-row sm:items-center sm:justify-between">
        <span>© {new Date().getFullYear()} Afzal Khan</span>
        <nav className="flex flex-wrap gap-6">
          <Link href="/work" className="hover:text-ink">Work</Link>
          <Link href="/about" className="hover:text-ink">About</Link>
          <a href="mailto:mdafzalkhan8326@gmail.com" className="hover:text-ink">Email</a>
          <a href="https://github.com/Afzalkhan001" target="_blank" rel="noopener noreferrer" className="hover:text-ink">GitHub</a>
          <a href="https://www.linkedin.com/in/afzal-khan-ab727022a/" target="_blank" rel="noopener noreferrer" className="hover:text-ink">LinkedIn</a>
        </nav>
      </div>
    </footer>
  );
}
