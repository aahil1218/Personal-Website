import Link from "next/link";
import type { ComponentProps } from "react";

type Props = {
  href: string;
  variant?: "primary" | "secondary";
  /** Opens in a new tab and appends ↗. */
  external?: boolean;
  download?: boolean;
  children: React.ReactNode;
} & Omit<ComponentProps<"a">, "href">;

const base =
  "group inline-flex h-[38px] items-center gap-2 rounded-[7px] px-3.5 text-[14px] font-medium whitespace-nowrap transition-colors duration-150";
const variants = {
  primary: "bg-fg text-bg hover:bg-white",
  secondary: "border border-line-strong text-fg hover:bg-white/[0.04]",
};

export function Button({ href, variant = "secondary", external, download, children, className = "", ...rest }: Props) {
  const cls = `${base} ${variants[variant]} ${className}`;
  const isInternal = href.startsWith("/") && !download && !href.endsWith(".pdf");

  if (isInternal) {
    return (
      <Link href={href} className={cls} {...rest}>
        {children}
      </Link>
    );
  }
  return (
    <a
      href={href}
      className={cls}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      {...(download ? { download: "" } : {})}
      {...rest}
    >
      {children}
      {external && (
        <span aria-hidden className="transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
          ↗
        </span>
      )}
    </a>
  );
}
