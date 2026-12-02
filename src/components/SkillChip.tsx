import type { SkillIcon } from "@/lib/icons";

function Icon({ icon }: { icon: SkillIcon }) {
  if (icon.type === "lucide") {
    const { Icon: L } = icon;
    return <L aria-hidden className="size-4 shrink-0" strokeWidth={1.75} />;
  }
  return (
    <svg aria-hidden viewBox={icon.viewBox} className="size-4 shrink-0" fill="currentColor">
      {icon.paths.map((d, i) => (
        <path key={i} d={d} />
      ))}
    </svg>
  );
}

/**
 * Icon + name. The icon is gray at rest and takes its brand color on hover
 * (generic concept icons brighten instead).
 */
export function SkillChip({ name, icon }: { name: string; icon: SkillIcon }) {
  const brand = icon.type === "brand" ? icon.hex : "var(--color-fg)";
  return (
    <li
      className="skill-chip inline-flex items-center gap-2 rounded-[7px] border border-line-strong bg-white/[0.02] px-3 py-[7px] text-[14px] text-fg"
      style={{ "--brand": brand } as React.CSSProperties}
    >
      <span className="skill-icon text-dim">
        <Icon icon={icon} />
      </span>
      {name}
    </li>
  );
}
