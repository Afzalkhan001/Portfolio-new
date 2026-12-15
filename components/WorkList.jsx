import Link from "next/link";

/* A clean list of projects: name and one line on the left, the key number on the right. */
export default function WorkList({ items }) {
  return (
    <ul className="border-t border-line">
      {items.map((p) => (
        <li key={p.slug} className="border-b border-line">
          <Link
            href={`/work/${p.slug}`}
            className="row group -mx-4 grid gap-1 rounded-lg px-4 py-6 hover:bg-paper-2 sm:grid-cols-[1fr_auto] sm:items-center sm:gap-10"
          >
            <div>
              <div className="flex items-baseline gap-3">
                <h3 className="text-[19px] font-semibold tracking-tight">{p.name}</h3>
                <span className="hidden text-[14px] text-faint sm:inline">{p.context}</span>
              </div>
              <p className="mt-1 text-[16px] leading-relaxed text-dim">{p.tagline}</p>
            </div>
            {p.metric ? (
              <div className="mt-2 flex items-baseline gap-2 sm:mt-0 sm:block sm:text-right">
                <p className="text-[19px] font-semibold tracking-tight text-blue">{p.metric.value}</p>
                <p className="text-[13px] text-faint">{p.metric.label}</p>
              </div>
            ) : (
              <span className="hidden text-[18px] text-faint transition-transform group-hover:translate-x-1 sm:block">
                →
              </span>
            )}
          </Link>
        </li>
      ))}
    </ul>
  );
}
