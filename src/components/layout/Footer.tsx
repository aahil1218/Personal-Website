import { profile } from "@/content/profile";

export function Footer() {
  const links = [
    { label: "email", href: profile.links.email },
    { label: "linkedin", href: profile.links.linkedin },
    { label: "github", href: profile.links.github },
    { label: "resume", href: profile.resume },
  ];

  return (
    <footer className="mx-auto w-full max-w-site px-5 md:px-8">
      <div className="flex flex-col gap-4 border-t border-line py-8 font-mono text-[12px] text-dim md:flex-row md:items-center md:justify-between">
        <span>
          © {profile.year} {profile.name}
        </span>
        <ul className="flex gap-5">
          {links.map((l) => (
            <li key={l.label}>
              <a
                href={l.href}
                className="text-soft transition-colors hover:text-fg"
                {...(l.href.startsWith("http") || l.href.endsWith(".pdf") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <span>built with next.js, hosted on vercel</span>
      </div>
    </footer>
  );
}
