import type { Role } from "@/lib/types";
import { OrgLogo } from "./OrgLogo";

export function TimelineRow({ role }: { role: Role }) {
  return (
    <li className="reveal grid gap-3 border-b border-line py-7 md:grid-cols-[200px_1fr] md:gap-8">
      <p className="flex items-center gap-2 self-start font-mono text-[12px] text-dim tabular md:pt-[7px]">
        {role.current && (
          <>
            <span aria-hidden className="pulse-ring size-[7px] rounded-full bg-ok" />
            <span className="sr-only">Current role, </span>
          </>
        )}
        {role.start} → {role.end}
      </p>
      <div className="grid grid-cols-[44px_1fr] gap-x-4">
        <OrgLogo org={role.org} logo={role.logo} initials={role.initials} darkTile={role.darkTile} />
        <div>
          <h3 className="text-[20px] leading-tight font-medium tracking-[-0.02em] text-fg md:text-[22px]">{role.title}</h3>
          <p className="mt-1.5 font-mono text-[12.5px] text-soft">
            {role.href ? (
              <a href={role.href} target="_blank" rel="noopener noreferrer" className="underline-offset-4 hover:text-fg hover:underline">
                {role.org} ↗
              </a>
            ) : (
              role.org
            )}
            <span className="text-dim"> · {role.location}</span>
          </p>
          <ul className="mt-4 flex max-w-[68ch] flex-col gap-2.5">
            {role.bullets.map((b) => (
              <li key={b} className="relative pl-5 before:absolute before:left-0 before:font-mono before:text-dim before:content-['–']">
                {b}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </li>
  );
}

export function Timeline({ roles }: { roles: Role[] }) {
  return (
    <ol className="border-t border-line">
      {roles.map((r) => (
        <TimelineRow key={`${r.org}-${r.start}`} role={r} />
      ))}
    </ol>
  );
}
