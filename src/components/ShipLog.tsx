import type { ShipLogEntry } from "@/lib/types";

export function ShipLog({ entries, location }: { entries: ShipLogEntry[]; location: string }) {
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
      </ol>
    </aside>
  );
}
