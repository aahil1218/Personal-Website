/**
 * Absolute site URL, used for metadata, the sitemap and robots.txt.
 * On Vercel this resolves to the production domain automatically.
 * Set NEXT_PUBLIC_SITE_URL to override (for example, after adding a custom domain).
 */
export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000")
).replace(/\/$/, "");

export const routes = [
  { label: "home", href: "/" },
  { label: "projects", href: "/projects" },
  { label: "experience", href: "/experience" },
  { label: "skills", href: "/skills" },
  { label: "about", href: "/about" },
] as const;
