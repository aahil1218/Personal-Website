import { OrgLogo } from "./OrgLogo";

type Row = {
  date: string;
  name: string;
  note: string;
  href?: string;
  /** Show an organization logo (or initials) before the name. */
  mark?: { org: string; logo?: string; initials?: string; darkTile?: boolean };
};

/** Compact bordered rows for smaller projects and earlier roles. */
export function LogList({ rows, label }: { rows: Row[]; label: string }) {
  return (
    <ul aria-label={label} className="border-t border-line">
      {rows.map((r) => {
        const inner = (
          <>
            <span className="font-mono text-[12px] text-dim tabular">{r.date}</span>
            <span className={r.mark ? "flex items-center gap-3" : undefined}>
              {r.mark && <OrgLogo size="sm" {...r.mark} />}
              <span>
                <span className="font-medium text-fg">{r.name}</span>
                <span className="text-soft"> · {r.note}</span>
              </span>
            </span>
            <span
              aria-hidden
              className="font-mono text-dim transition-[color,transform] duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-fg"
            >
              {r.href ? "↗" : ""}
            </span>
          </>
        );
        const cls = `grid grid-cols-[64px_1fr_16px] ${r.mark ? "items-center" : "items-baseline"} gap-3 py-4 md:grid-cols-[200px_1fr_16px] md:gap-8`;
        return (
          <li key={r.name} className="reveal border-b border-line">
            {r.href ? (
              <a
                href={r.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`group ${cls} transition-colors hover:bg-white/[0.016]`}
              >
                {inner}
              </a>
            ) : (
              <div className={cls}>{inner}</div>
            )}
          </li>
        );
      })}
    </ul>
  );
}
