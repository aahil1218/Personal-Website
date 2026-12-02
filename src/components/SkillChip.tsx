import Image from "next/image";
import type { SkillIcon } from "@/lib/icons";

/** Logo (or concept symbol) + name. Logos always show in full color. */
export function SkillChip({ name, icon }: { name: string; icon: SkillIcon }) {
  return (
    <li className="skill-chip inline-flex items-center gap-2 rounded-[7px] border border-line-strong bg-white/[0.02] px-3 py-[7px] text-[14px] text-fg">
      {icon.type === "logo" ? (
        <Image src={icon.src} alt="" width={18} height={18} unoptimized className="size-[18px] shrink-0 object-contain" />
      ) : (
        <icon.Icon aria-hidden className="size-[18px] shrink-0 text-soft" strokeWidth={1.75} />
      )}
      {name}
    </li>
  );
}
