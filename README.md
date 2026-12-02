# Aahil Irfan · Personal Website

**Live site: [aahilirfanpersonalwebsite.vercel.app](https://aahilirfanpersonalwebsite.vercel.app)**

My portfolio as a software engineer and UW Informatics student (class of 2028). It covers my projects, experience, skills and resume, and has a contact form.

## Open the website

You don't need to install anything. Open this link in any browser, on a computer or a phone:

### 👉 https://aahilirfanpersonalwebsite.vercel.app

| Page | Link | What's there |
|---|---|---|
| Home | [/](https://aahilirfanpersonalwebsite.vercel.app) | Intro, recent work log, featured projects, latest roles, contact form |
| Projects | [/projects](https://aahilirfanpersonalwebsite.vercel.app/projects) | Back of House, CampusSignal, VeriText, CareerQuest and more |
| Experience | [/experience](https://aahilirfanpersonalwebsite.vercel.app/experience) | Research, internships and earlier roles |
| Skills | [/skills](https://aahilirfanpersonalwebsite.vercel.app/skills) | Languages, frameworks, cloud, AI and tools, with icons |
| About | [/about](https://aahilirfanpersonalwebsite.vercel.app/about) | Bio, education and a skills preview |
| Resume | [PDF](https://aahilirfanpersonalwebsite.vercel.app/Aahil_Irfan_Resume.pdf) | My latest resume |

Use the menu at the top of any page to move between pages. On a phone, tap **menu** in the top-right corner.

## Run it on your own computer

Only needed if you want to change the code.

**1. Install the tools (one time):**
- [Node.js](https://nodejs.org) version 20.9 or newer. The LTS download works. Check your version with `node -v`.
- [Git](https://git-scm.com/downloads).

**2. Download the code and install its packages.** Run these in a terminal one at a time:

```bash
git clone https://github.com/aahil1218/Personal-Website.git
```
```bash
cd Personal-Website
```
```bash
npm install
```

**3. Start the site:**

```bash
npm run dev
```

**4. Open [http://localhost:3000](http://localhost:3000) in your browser.** The page reloads automatically when you save a file. Press `Ctrl + C` in the terminal to stop it.

To check the production version instead, which is what Vercel serves, run `npm run build` and then `npm start`, and open the same address. `npm run lint` checks the code for problems.

## Update the content

All the text on the site lives in `src/content/`. Edit these files; you shouldn't need to touch any components.

| File | What it controls |
|---|---|
| `profile.ts` | Name, headline, status line ("open to…"), bio, email and links, footer year |
| `projects.ts` | Featured project cards (order = display order) and the "More" list |
| `experience.ts` | Roles on the Experience page (newest first) and the "Earlier" list |
| `skills.ts` | Skill groups and logos on the Skills page (and the preview on About) |
| `education.ts` | The Education row on About |
| `shiplog.ts` | The "ship-log" panel on Home (keep it to 5–7 rows) and its blinking last row |

- **Adding a skill:** save its logo as `public/logos/skills/<name>.svg`, then add `{ name: "…", icon: logo("<name>") }` to a group in `skills.ts`. [devicon](https://devicon.dev) has full-color SVGs for most technologies. For a concept with no logo, use a [Lucide](https://lucide.dev/icons) symbol: `icon: lucide(SomeIcon)`. If a logo is black, change its fill to `#EDEDEF` so it shows on the dark background.
- **Adding an organization logo:** save it in `public/logos/orgs/` (square-ish PNG or SVG), then set `logo: "/logos/orgs/<file>"` on the role in `experience.ts`. Roles without a logo show initials; set `initials` to override them.
- **Adding a project screenshot:** put the image in `public/images/projects/`, then add an `image` entry to the project in `projects.ts` with its pixel `width`, `height` and a descriptive `alt`.
- **Updating the resume:** replace `public/Aahil_Irfan_Resume.pdf`, keeping the same filename.

## How it's deployed

The site is hosted on [Vercel](https://vercel.com) (free Hobby plan) and connected to this repository:

- **Every merge or push to `main` redeploys the live site automatically**, usually within a minute.
- Other branches get their own preview links. Those may require a Vercel login; the main link above is always public.

To use a custom domain later, add it under **Vercel → Project → Settings → Domains**. Then set the environment variable `NEXT_PUBLIC_SITE_URL` (for example `https://aahilirfan.com`) in the project settings and redeploy, so link previews and the sitemap use the new address.

## Built with

Next.js 16 (App Router), TypeScript and Tailwind CSS v4. Every page is generated as static HTML. The design rules (colors, typography, layout and motion) live in [`DESIGN.md`](DESIGN.md).

```
src/
├── app/          pages (/, /projects, /experience, /skills, /about), layout, 404, sitemap, robots, OG image
├── components/   Header, Footer, ShipLog, BentoCard, TimelineRow, LogRow, SkillChip, ContactForm, motion/, ui/
├── content/      everything you edit to update the site
└── lib/          types, site URL, mailto helper, skill icons
public/           resume PDF, headshot, project screenshots, skill and organization logos
```
