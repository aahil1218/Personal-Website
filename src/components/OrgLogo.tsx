import Image from "next/image";

type Props = {
  org: string;
  /** Path under /public, e.g. "/logos/orgs/uw.png". Without one, initials are shown. */
  logo?: string;
  /** Override the automatic initials, e.g. "AI". */
  initials?: string;
  /** For white/light logos: use a dark tile instead of the white one. */
  darkTile?: boolean;
  size?: "md" | "sm";
};

const initialsOf = (org: string) =>
  org
    .replace(/\(.*?\)|,.*$|\bat the\b.*$/gi, "")
    .split(/[\s/&-]+/)
    .filter((w) => /^[A-Z]/.test(w) && !["The", "Of", "And"].includes(w))
    .slice(0, 2)
    .map((w) => w[0])
    .join("");

/**
 * Square organization mark. Logos sit on a white tile, so logos made for light
 * backgrounds stay legible on the dark theme, as LinkedIn does.
 */
export function OrgLogo({ org, logo, initials, darkTile, size = "md" }: Props) {
  const box = size === "md" ? "size-11 rounded-[9px] p-1.5" : "size-8 rounded-[7px] p-1";
  if (!logo) {
    return (
      <span
        aria-hidden
        className={`${box} flex shrink-0 items-center justify-center border border-line-strong bg-panel font-mono text-soft ${
          (initials ?? initialsOf(org)).length > 2 ? "text-[9px] tracking-tight" : "text-[11px]"
        }`}
      >
        {initials ?? initialsOf(org)}
      </span>
    );
  }
  return (
    <span className={`${box} flex shrink-0 items-center justify-center ${darkTile ? "border border-line-strong bg-panel" : "bg-white"}`}>
      <Image
        src={logo}
        alt={`${org} logo`}
        width={size === "md" ? 64 : 48}
        height={size === "md" ? 64 : 48}
        className="h-full w-full object-contain"
      />
    </span>
  );
}
