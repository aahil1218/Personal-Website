"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { profile } from "@/content/profile";
import { routes } from "@/lib/site";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);
  const linkCls = (href: string) =>
    `transition-colors hover:text-fg ${isActive(href) ? "text-fg" : "text-soft"}`;
  const navCls = (href: string) => `nav-link ${linkCls(href)}`;

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-bg/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-site items-center justify-between px-5 md:px-8">
        <Link href="/" className="flex items-center gap-3 font-medium text-fg" onClick={() => setOpen(false)}>
          <Image src={profile.headshot} alt="" width={28} height={28} className="size-7 rounded-full object-cover object-[50%_25%]" />
          {profile.name}
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-[26px] font-mono text-[13px] md:flex">
          {routes.map((r) => (
            <Link key={r.href} href={r.href} className={navCls(r.href)} aria-current={isActive(r.href) ? "page" : undefined}>
              {r.label}
            </Link>
          ))}
          <a href={profile.resume} target="_blank" rel="noopener noreferrer" className="nav-link text-soft hover:text-fg">
            resume ↗
          </a>
        </nav>

        <button
          type="button"
          className="rounded-[7px] border border-line-strong px-3 py-1.5 font-mono text-[12.5px] text-fg md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((o) => !o)}
        >
          {open ? "close" : "menu"}
        </button>
      </div>

      {open && (
        <nav id="mobile-menu" aria-label="Main" className="menu-open border-t border-line bg-panel md:hidden">
          <ul className="mx-auto flex max-w-site flex-col px-5 py-2 font-mono text-[15px]">
            {[{ label: "home", href: "/" }, ...routes].map((r) => (
              <li key={r.href} className="border-b border-line last:border-b-0">
                <Link
                  href={r.href}
                  onClick={() => setOpen(false)}
                  className={`block py-3.5 ${r.href === "/" ? (pathname === "/" ? "text-fg" : "text-soft") : linkCls(r.href)}`}
                  aria-current={(r.href === "/" ? pathname === "/" : isActive(r.href)) ? "page" : undefined}
                >
                  {r.label}
                </Link>
              </li>
            ))}
            <li>
              <a href={profile.resume} target="_blank" rel="noopener noreferrer" className="block py-3.5 text-soft">
                resume ↗
              </a>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
