import type { LucideIcon } from "lucide-react";
import type { SimpleIcon } from "simple-icons";
import { devicons } from "./devicons";

/** How a skill's icon is drawn. Brand icons carry their brand color for hover. */
export type SkillIcon =
  | { type: "brand"; viewBox: string; paths: readonly string[]; hex: string }
  | { type: "lucide"; Icon: LucideIcon };

// Brand colors too dark to read on the near-black background fall back to the text color.
function readable(hex: string) {
  const n = parseInt(hex.replace("#", ""), 16);
  const [r, g, b] = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((c) => {
    const s = c / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  });
  const luminance = 0.2126 * r + 0.7152 * g + 0.0722 * b;
  return luminance < 0.06 ? "#EDEDEF" : hex;
}

/** A Simple Icons brand (CC0). */
export const si = (icon: SimpleIcon): SkillIcon => ({
  type: "brand",
  viewBox: "0 0 24 24",
  paths: [icon.path],
  hex: readable(`#${icon.hex}`),
});

/** A devicon brand (MIT), for logos Simple Icons doesn't carry. */
export const dev = (key: keyof typeof devicons): SkillIcon => ({
  type: "brand",
  viewBox: devicons[key].viewBox,
  paths: devicons[key].paths,
  hex: readable(devicons[key].hex),
});

/** A generic concept icon from Lucide (ISC). */
export const lucide = (Icon: LucideIcon): SkillIcon => ({ type: "lucide", Icon });
