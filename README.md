# Personal-Website

Aahil Irfan's portfolio: software engineer, UW Informatics '28.

Built with Next.js 16 (App Router), TypeScript and Tailwind CSS v4. Every page is statically generated. The design rules live in [`DESIGN.md`](DESIGN.md).

## Run it locally

Requires Node.js 20.9 or newer.

```bash
npm install
npm run dev      # http://localhost:3000
```

Other scripts: `npm run build` (production build), `npm start` (serve the build), `npm run lint`.

## Update the content

All the text on the site lives in `src/content/`. Edit these files; you shouldn't need to touch any components.

| File | What it controls |
|---|---|
| `profile.ts` | Name, headline, status line ("open to…"), bio, email and links, footer year |
| `projects.ts` | Featured project cards (order = display order) and the "More" list |
| `experience.ts` | Roles on the Experience page (newest first) and the "Earlier" list |
| `education.ts` | The Education row on About |
| `skills.ts` | The Skills table on About |
| `shiplog.ts` | The "ship-log" panel on Home (keep it to 5–7 rows) |

To add a project screenshot, put the image in `public/images/projects/` and add an `image` entry (with its pixel `width`, `height` and descriptive `alt`) to the project in `projects.ts`.

To swap the resume, replace `public/Aahil_Irfan_Resume.pdf` and keep the same filename.

## Deploy to Vercel

The Hobby plan is free for a personal site.

1. Sign in at [vercel.com](https://vercel.com) with GitHub.
2. **Add New → Project**, import `aahil1218/Personal-Website`, and click **Deploy**. The defaults (framework: Next.js) are correct.
3. Every push to the production branch redeploys; other branches get preview URLs.

The site URL used in metadata, `sitemap.xml` and link previews is detected automatically on Vercel. After adding a custom domain, set the environment variable `NEXT_PUBLIC_SITE_URL` (for example `https://aahilirfan.dev`) in the Vercel project settings and redeploy.

## Project layout

```
src/
├── app/          pages (/, /projects, /experience, /about), layout, 404, sitemap, robots, OG image
├── components/   Header, Footer, ShipLog, BentoCard, TimelineRow, LogRow, SkillTable, ContactForm, ui/
├── content/      everything you edit to update the site
└── lib/          types, site URL, mailto helper
public/           resume PDF, headshot, project screenshots
```
