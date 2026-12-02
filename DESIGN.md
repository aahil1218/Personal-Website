# DESIGN.md — aahil irfan, personal site

The rules every page follows. If a page needs something this file doesn't cover, add the rule here first, then build it.

## 1. Direction

**Warm paper, sharp type, one hot accent.** Calm and editorial like a printed spec sheet, with a few engineering details (mono labels, status card, tech tags) that show the site was built by a software engineer.

- **From One Page Love:** warm off-white paper instead of pure white, the Geist / Geist Mono pairing, one saturated accent used sparingly, generous whitespace, mono metadata under titles.
- **From abdulh.xyz:** a narrow reading column, very large tight headings, a "right now" status card on Home, bordered project cards with tech tags in mono, one page per section.
- **Our own:** the serif-italic name in the hero, the headshot framed with an ember offset block, numbered section labels (`01 / experience`), and a mailto contact form. No landscape illustration and no colored-period wordmark; those belong to abdulh.

Audience: recruiters and hiring managers for **Software Engineer** roles. A recruiter should know who Aahil is, what Aahil has built, and how to get in touch within 10 seconds on Home.

## 2. Color

All colors are CSS variables in `src/app/globals.css`, exposed to Tailwind via `@theme`. Never hard-code hex values in components.

### Light (default)

| Token | Hex | Use |
|---|---|---|
| `--paper` | `#F5F1EA` | Page background |
| `--surface` | `#FBF9F5` | Cards, header, form fields |
| `--ink` | `#1F1B17` | Headings, primary text |
| `--ink-soft` | `#4A413A` | Body copy |
| `--muted` | `#75685B` | Mono labels, dates, captions (4.9:1 on paper) |
| `--line` | `#E2DACF` | Borders, dividers |
| `--ember` | `#C2412B` | The accent: links, primary button, focus ring, the hero frame |
| `--ember-tint` | `#F6DDD5` | Accent backgrounds: tag hover, text highlight |
| `--sound` | `#2E5E66` | Secondary: the "available" status dot and project-link hovers. Small doses only |

### Dark (`prefers-color-scheme: dark`, overridable by the toggle)

| Token | Hex |
|---|---|
| `--paper` | `#151311` |
| `--surface` | `#1E1B18` |
| `--ink` | `#F2EDE6` |
| `--ink-soft` | `#C9C0B6` |
| `--muted` | `#9A8E82` |
| `--line` | `#2E2A26` |
| `--ember` | `#F0705A` |
| `--ember-tint` | `#3A211B` |
| `--sound` | `#7FB3BA` |

### Rules

- **Ember is earned.** It is allowed only on: the hero name, the headshot frame, **one** primary button per screen, text links, focus rings and the current timeline dot. Never on headings, backgrounds, icons or decoration.
- Body text is always `--ink-soft` on `--paper` or `--surface`. Every text/background pair meets WCAG AA (4.5:1, or 3:1 for text ≥ 24px).
- No gradients, no drop shadows except the hero frame's solid offset block. Depth comes from 1px `--line` borders.
- A subtle paper-grain overlay (≈3% opacity SVG noise) sits on `--paper` only, never on cards.

## 3. Typography

| Role | Family | Weight | Notes |
|---|---|---|---|
| Display / headings | **Geist** | 600–700 | Tight tracking |
| Body | **Geist** | 400 | |
| Accent | **Instrument Serif** *italic* | 400 | One phrase per page at most, e.g. the name in the hero: "Hi, I'm *Aahil*." |
| Labels, dates, tags, nav, code | **Geist Mono** | 400–500 | |

Fonts load through `next/font` (the `geist` package and `next/font/google` for Instrument Serif), self-hosted, `display: swap`. No other families.

### Scale (fluid, rem)

| Token | Size | Line-height | Tracking | Used for |
|---|---|---|---|---|
| `display` | `clamp(3rem, 7vw + 1rem, 6rem)` | 0.95 | -0.045em | Home hero only |
| `title` | `clamp(2.5rem, 5vw + 1rem, 4.5rem)` | 1.0 | -0.04em | Page titles (About, Projects, Experience) |
| `h2` | `clamp(1.75rem, 2vw + 1rem, 2.25rem)` | 1.1 | -0.03em | Section headings |
| `h3` | `1.25rem` | 1.3 | -0.01em | Card and role titles |
| `body` | `1.0625rem` (17px) | 1.65 | 0 | Paragraphs |
| `small` | `0.9375rem` | 1.55 | 0 | Card descriptions |
| `label` | `0.75rem` mono, UPPERCASE | 1.4 | 0.08em | Section numbers, dates, metadata |
| `tag` | `0.75rem` mono, lowercase | 1 | 0.02em | Tech tags (`react · next.js · supabase`) |

### Rules

- Headings use sentence case. Page titles end with no punctuation, except the hero line.
- Paragraphs max **68ch**.
- Numbers in metrics (`40%`, `150+`) use `font-variant-numeric: tabular-nums` and `--ink` so they stand out from body copy.

## 4. Layout

- **Containers:** `prose` = 42rem (672px) for reading; `page` = 68rem (1088px) for grids and the header. Horizontal padding is 1.25rem on mobile and 2rem from `md` up.
- **Spacing:** 4px base. Use the Tailwind scale only. Gaps between sections are `py-24` on desktop and `py-16` on mobile. Within a section, use `gap-6` between cards and `gap-3` between a label and its heading.
- **Breakpoints:** Tailwind defaults (`sm 640`, `md 768`, `lg 1024`). Design mobile-first; every page must be readable at 360px wide.
- **Grid:** project cards are one column, then two from `md`. The featured project spans both columns.
- **Radius:** `--radius` = 10px for cards, inputs and buttons; 999px for tags and the status dot only.
- **Section header pattern:**
  ```
  01 / EXPERIENCE          ← label, --muted, mono
  Where I've worked        ← h2, --ink
  ```

## 5. Pages

| Route | Purpose | Sections |
|---|---|---|
| `/` Home | The 10-second pitch | Hero (headshot, "Hi, I'm *Aahil*.", one-line pitch, Resume + Contact buttons) → **Right now** status card → Selected work (3 featured project cards) → Experience preview (latest 3 roles, link to `/experience`) → Get in touch (mailto form + links) |
| `/about` | Background | Title → short bio (first person, 2–3 paragraphs) with headshot → Education card (UW, B.S. Informatics, GPA, Dean's List, coursework) → Skills grouped as tag rows (Languages, Frameworks, Cloud & data, AI/ML, Tools) |
| `/projects` | The work | Title → featured project (full width) → grid of remaining projects. Each card: title, dates, one-sentence summary, 2–3 impact bullets, tech tags, links (GitHub / live / demo) |
| `/experience` | Work history | Title → vertical timeline of roles (newest first) → "Earlier" compact list → Resume download button |

Shared on every page:
- **Header:** sticky, `--surface` at 85% opacity with backdrop blur and a 1px bottom `--line`. Left: wordmark "Aahil Irfan" (Geist 600). Right: mono nav `home · about · projects · experience` (the current page is underlined in ember), theme toggle, and a *secondary* (outlined) **Resume** button, so the page's own primary CTA stays the only filled ember button. On mobile, the nav collapses into a menu sheet.
- **Footer:** "Get in touch" line, email / LinkedIn / GitHub / resume links, "Built with Next.js · Hosted on Vercel", © year.

## 6. Components

| Component | Spec |
|---|---|
| **Button** | `primary`: ember background with `--paper` text. `secondary`: 1px `--ink` border, transparent. Height 44px, padding-x 18px, Geist 500 15px. Hover: primary darkens 8%; secondary gets an `--ink` fill with paper text. |
| **Tag** | Mono `tag` text, 1px `--line` border, pill radius, padding 4×10. Hover (when it's a link): `--ember-tint` background. |
| **Status card ("Right now")** | `--surface` card with a 1px `--line` border. Header row: "right now" label and a pulsing `--sound` dot showing the month (e.g. `dec 2026`). Two-column grid of label/value pairs: *based in*, *studying*, *building*, *looking for*. |
| **Project card** | `--surface`, 1px `--line` border, radius 10, padding 24. Top row: title (h3) on the left, tags on the right (wrapping below on mobile). Optional 16:10 screenshot on top with a 1px `--line` border. Whole card is a link when there is one primary URL; on hover the border turns `--ink` and the ↗ arrow moves 2px up and right. |
| **Timeline item** | Left column: mono date range (`jun 2026 → sep 2026`). Right column: role (h3), org · location (`--muted`), 2–3 bullets. A 1px `--line` vertical rule connects items, with an 8px dot per item; the current role's dot is ember. Stacked on mobile. |
| **Contact form** | Name, email, message, then a **Send** button. Submit builds `mailto:aahilirfan1218@gmail.com?subject=…&body=…` and opens the visitor's mail app. No backend. Below it: the address in plain text with a **Copy** button, for visitors without a mail client. |
| **Headshot** | Square, radius 10, sitting on an ember block offset 10px down-right (solid, no blur). 280px on desktop, 200px on mobile. `next/image` with alt "Aahil Irfan". |

## 7. Motion

- Entry: sections fade up 12px over 400ms `cubic-bezier(.2,.7,.2,1)`, once, when 15% is in view. Stagger children by 60ms.
- Hover: 150ms color/border transitions; arrows nudge 2px.
- The status dot pulses (opacity 1 → .4) every 2s.
- `prefers-reduced-motion: reduce` turns off all of the above, leaving instant state changes only.
- No parallax, no scroll-jacking, no cursor effects.

## 8. Accessibility & quality bar

- Semantic landmarks (`header`, `nav`, `main`, `footer`) and a "Skip to content" link.
- Visible focus: 2px `--ember` outline, 2px offset, on every interactive element.
- All images have alt text; decorative ones use `alt=""`.
- Lighthouse ≥ 95 on Performance, Accessibility, Best Practices and SEO. Every page is statically generated.
- Per-page `<title>` and description, Open Graph image, `sitemap.xml`, `robots.txt`.

## 9. Voice

First person, plain, specific. Lead with what was built and the result, as in "I built the real-time control room for…", not "Passionate about leveraging…". Lowercase mono labels are fine; prose uses normal sentence case. Numbers come from the newest resume (`Aahil_Resume_111726.pdf`).
