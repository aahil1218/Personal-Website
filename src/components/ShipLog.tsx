import Link from "next/link";
import type { ShipLogEntry } from "@/lib/types";

type Props = {
  entries: ShipLogEntry[];
  location: string;
  /** Optional last row with a blinking caret, e.g. the role being looked for. */
  next?: ShipLogEntry & { href: string };
};

export function ShipLog({ entries, location, next }: Props) {
  return (
    <aside aria-label="Recent work" className="rise overflow-hidden rounded-[10px] border border-line bg-panel" style={{ "--delay": "120ms" } as React.CSSProperties}>
      <div className="flex justify-between border-b border-line px-4 py-3 font-mono text-[12px] text-dim">
        <span>ship-log</span>
        <span>{location.toLowerCase()}</span>
      </div>
      <ol className="py-1.5">
        {entries.map((e, i) => (
          <li
            key={`${e.date}-${e.slug}`}
            className="rise grid grid-cols-[58px_1fr] gap-2.5 px-4 py-[9px] font-mono text-[12.5px] leading-[1.45] transition-colors hover:bg-white/[0.02] md:grid-cols-[64px_1fr]"
            style={{ "--delay": `${180 + i * 40}ms` } as React.CSSProperties}
          >
            <time className="text-date tabular">{e.date}</time>
            <span>
              <span className="text-fg">{e.slug}</span> {e.note}
            </span>
          </li>
        ))}
        {next && (
          <li className="rise" style={{ "--delay": `${180 + entries.length * 40}ms` } as React.CSSProperties}>
            <Link
              href={next.href}
              className="group grid grid-cols-[58px_1fr] gap-2.5 border-t border-dashed border-line px-4 py-[9px] font-mono text-[12.5px] leading-[1.45] transition-colors hover:bg-white/[0.03] md:grid-cols-[64px_1fr]"
            >
              <span className="text-date tabular">{next.date}</span>
              <span>
                <span className="text-fg underline decoration-line-strong underline-offset-4 group-hover:decoration-fg">{next.slug}</span> {next.note}
                <span aria-hidden className="caret ml-1 inline-block h-[1.05em] w-[0.55em] translate-y-[0.18em] bg-ok/80" />
              </span>
            </Link>
          </li>
        )}
      </ol>
    </aside>
  );
}
