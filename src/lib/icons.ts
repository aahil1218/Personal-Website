import type { LucideIcon } from "lucide-react";

/** How a skill is pictured: its real logo, or a symbol for concepts that have no logo. */
export type SkillIcon = { type: "logo"; src: string } | { type: "lucide"; Icon: LucideIcon };

/**
 * A full-color logo from public/logos/skills/<slug>.svg.
 * Sources: devicon (MIT), LobeHub icons (MIT) for AI brands, Simple Icons (CC0) for
 * shadcn/ui and React Query. Black logos are recolored light to read on the dark theme.
 */
export const logo = (slug: string): SkillIcon => ({ type: "logo", src: `/logos/skills/${slug}.svg` });

/** A Lucide (ISC) symbol, for skills that are concepts rather than products. */
export const lucide = (Icon: LucideIcon): SkillIcon => ({ type: "lucide", Icon });
