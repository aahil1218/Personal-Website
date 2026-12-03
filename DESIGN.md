# DESIGN.md — Aahil Irfan, personal site

**Direction: Modern Tech / Builder.** It's a dark site with thin borders, small code-font details, and real screenshots of real work. It should read like the changelog of someone who ships, not a template.

This direction was picked from a three-way preview (since removed). This file is now the source of truth. If a page needs something not covered here, add the rule here first, then build it.

Audience: recruiters and hiring managers for **Software Engineer** roles. Within 10 seconds on Home they should know: software engineer, UW Informatics '28, what was shipped recently, and how to get in touch.

---

## 1. Color

Dark only for v1. All values live in `@theme` in `src/app/globals.css`, so Tailwind generates classes for them: `bg-bg`, `bg-panel`, `border-line`, `border-line-strong`, `text-fg` (the `--text` token below), `text-soft`, `text-dim`, `text-ok`. Never hard-code a hex value in a component.

| Token | Hex | Use |
|---|---|---|
| `--bg` | `#0A0A0B` | Page background |
| `--panel` | `#0F0F11` | Raised surfaces: form fields, mobile menu, dark logo tiles |
| `--line` | `#232327` | Default hairline: section rules, card borders, table rows |
| `--line-strong` | `#2E2E33` | Interactive borders: secondary buttons, the status chip, screenshot frames |
| `--text` | `#EDEDEF` | Headings, emphasis, primary button background |
| `--soft` | `#A0A0A8` | Body copy and the gray part of the two-tone headline |
| `--dim` | `#7C7C86` | Mono metadata: kickers, stacks, dates, captions. (Lightened from the preview's `#6B6B74` to reach 4.8:1 contrast.) |
| `--mark` | `#55555D` | Decorative only: the `+` crosshairs and background column lines. Never used for text |
| `--ok` | `#3DD68C` | Status only: the "open to" dot, the current-role dot. Never decorative |

### Rules
- **Hierarchy comes from contrast between text tones, not from color.** The interface is effectively grayscale. The only UI color is green: the status dot, the current-role dot and the hero caret. Don't add a brand color.
- **Exception: real logos.** Skill logos and organization logos always show in their own colors; they're content, not UI. Logos that are black are recolored to `--text` so they read on the dark background. Organization logos sit on a white tile (see OrgLogo).
- Emphasis inside body copy is `--text` on a `--soft` paragraph, as in "class of 2028 … for **150+** lab users". Use it for names and numbers, never for whole sentences.
- No gradients, no glow, no glass or blur effects except the sticky header. The only shadow is the status dot's 3px `#3DD68C22` ring.
- Background texture: vertical 1px `#FFFFFF05` lines every 120px across the whole page. It should be barely visible.
- Every text/background pair meets WCAG AA (4.5:1 for text under 24px).

## 2. Typography

| Role | Family | Weights |
|---|---|---|
| Everything readable | **Geist** | 400, 500 (never bold) |
| Metadata, nav, labels, stacks, dates, numbers in logs | **Geist Mono** | 400 |

Load both through the `geist` package with `next/font`, self-hosted. Use no other families.

### Scale

| Token | Size | Line-height | Tracking | Use |
|---|---|---|---|---|
| `hero` | `clamp(2.2rem, 4.2vw, 3.5rem)` | 1.04 | -0.04em | Home headline and page titles |
| `card` | `22px` / 500 | 1.25 | -0.02em | Card titles, role titles |
| `stat` | `28px` / 500 | 1 | -0.03em | Stat-row numbers (tabular figures) |
| `lede` | `16px` | 1.6 | 0 | Hero subcopy, About bio |
| `body` | `15px` | 1.55 | 0 | Card descriptions, bullets |
| `section` | `15px` / 500 | 1.3 | 0 | Section header text ("Selected work") |
| `nav` | `13px` mono, lowercase | 1 | 0 | Header nav |
| `meta` | `12–12.5px` mono, lowercase | 1.45 | 0 | Stack lines, status chip, stat captions |
| `kicker` | `11.5px` mono, UPPERCASE | 1.3 | 0.02em | Card kickers: `01  DUBHACKS 2026  FRONTEND OWNER` |

### Rules
- **Two-tone headlines.** Page headlines are `--soft`, with the lead phrase in `--text`, e.g. "**Software engineer** building AI products end to end…". Each page has exactly one.
- Sentence case everywhere in Geist. Mono text is lowercase except card kickers.
- Stacks are written lowercase and separated by ` / `: `next.js / typescript / supabase realtime`. Tech is never shown as pill tags.
- Numbers get `font-variant-numeric: tabular-nums`.
- Paragraphs max 60ch.

## 3. Layout

- **Container:** max 1184px, padding 32px (20px under 860px).
- **Header:** 64px, sticky, `--bg` at 80% opacity with backdrop blur and a 1px `--line` bottom border. Left: 28px round avatar plus "Aahil Irfan" (Geist 500). Right: mono nav `home · projects · experience · skills · about · resume ↗`. The current page is `--text` and the rest are `--soft`. Under 860px it becomes a `menu` button that opens a `--panel` sheet.
- **Section header:** a full-width 1px `--line` top rule, then a row with the title (`section`) on the left and a mono count on the right (`04 projects`). Padding 18px 0.
- **Bento grid:** 6 columns with **no gaps**. Borders collapse: the grid draws its top and left edges, each card draws its right and bottom. Spans are 6 (featured, full width) or 3 (half). All cards are span 6 under 860px.
- **Crosshairs:** every bento card has a `+` (`--mark`, 14px mono) on its top-left and bottom-right corners, offset to sit on the grid line. This is the site's signature, so use it only on bento cards.
- **Radius:** 10px for panels (contact form), 8px for screenshot frames, 7px for buttons, 999px for the status chip and avatar. Bento cards have **no** radius.
- **Vertical rhythm:** hero padding 88px top / 96px bottom (56/64 on mobile). 120px between major blocks. Inside cards, 14px gaps and 28px padding (22px on mobile).
- Breakpoint: one at **860px**. Design mobile-first, readable at 360px wide.

## 4. Components

| Component | Spec |
|---|---|
| **StatusChip** | Pill with a 1px `--line-strong` border and 5px 12px padding. A 7px `--ok` dot with a ring, then mono `meta` text in `--soft`: `open to summer 2027 swe internships`. Appears in the Home hero only. |
| **Button** | 38px tall, 14px padding, 7px radius, Geist 500 14px. `primary`: `--text` background with `--bg` text, max one per view. `secondary`: 1px `--line-strong` border with `--text` text; on hover it gets a `#FFFFFF0A` fill. External links end in ` ↗`. |
| **Hero portrait** | 320px column on the right of the Home hero (hidden under 860px; the header avatar covers mobile). Headshot inside a 1px `--line-strong` frame with 8px padding and the bento `+` crosshairs at its corners. Below it, mono `--dim` caption: name on the left, `seattle, wa` on the right. |
| **Hero caret** | A green (`--ok` at 85%) block cursor after the headline's last word, 0.42em × 0.82em, blinking. Decorative (`aria-hidden`). |
| **BentoCard** | Kicker (`01  DUBHACKS 2026  FRONTEND OWNER`), title with a `↗` on the far right, description in `--soft`, optional screenshot frame, optional StatRow, and the stack line pinned to the bottom. The whole card is one link. On hover: `#FFFFFF04` background, and the arrow moves 2px up and right and turns `--text`. Featured cards (span 6) split text and screenshot 1fr / 1.35fr. |
| **ScreenshotFrame** | 1px `--line-strong` border, 8px radius, `#111` background, image at 94% opacity. Rendered with `next/image` and real alt text. Use real screenshots only; never mockups or stock images. |
| **StatRow** | A 3-column strip inside a card. It has a `--line` top border and dividers, and bleeds to the card edges. Each cell has a `stat` number in `--text` and a mono caption in `--dim`. Numbers must come from the resume. |
| **OrgLogo** | Square organization mark: 44px (`md`, timeline and education) or 32px (`sm`, Earlier list). With a logo: white tile, 9px/7px radius, logo `object-contain` inside 6px/4px padding. White or light logos (`darkTile`) use a `--panel` tile with a `--line-strong` border instead. Without a logo: the same dark tile with initials in mono `--soft` (e.g. `AI`, `F&S`). Logos live in `public/logos/orgs/`. |
| **TimelineRow** (Experience) | A bento-style bordered row. Left column (200px): mono dates `2026.06 → 2026.09` in `--dim`, plus an `--ok` dot if the role is current. Right column: role (`card`), `org · location` in mono `--soft`, 2–4 bullets in `body`. One column on mobile. |
| **LogRow** (smaller projects, Earlier roles) | Full-width rows inside a bordered list, on the timeline's 200px / 1fr grid: date, name in `--text`, one-line note in `--soft`, optional `↗`. |
| **SkillChip** | 7px radius, 1px `--line-strong` border, `#FFFFFF05` fill, 7px 12px padding. An 18px full-color logo (from `public/logos/skills/`) or, for concepts with no logo, an 18px Lucide symbol in `--soft`, followed by the name in Geist 14px `--text`. Hover: border brightens, fill to `#FFFFFF0A`, lifts 1px. |
| **ContactForm** | A `--panel` box. Mono labels (`name`, `email`, `message`) above `--bg` inputs with a 1px `--line-strong` border, 7px radius and a 2px `--text` focus outline. Submit is a primary **Send ↗** button that opens `mailto:aahilirfan1218@gmail.com` with the subject and body filled in. Below it: the address in mono with a **copy** button (`copied ✓` for 2s). No backend. |

## 5. Pages

| Route | Content (in order) |
|---|---|
| `/` | Header → **Hero**: StatusChip, two-tone headline, headline ending in the blinking caret, a two-sentence lede (who and where, then who I've built for), buttons (View work · Get in touch · Resume ↗), hero portrait on the right (hidden under 860px) → **Selected work**: bento of 4 (Back of House at span 6, CampusSignal and VeriText at span 3, CareerQuest at span 6) → **Experience**: first 3 TimelineRows plus "all experience →" → **Contact**: one-line pitch plus ContactForm → Footer |
| `/projects` | Two-tone title ("**Projects**: things I've shipped, mostly against a deadline.") → full bento → "More" LogRow list (Reflectly, FactAI, Minecraft Biome Explorer) |
| `/experience` | Title → TimelineRows (SEAL Lab, AI Collective, The House of Wisdom, Fun & Study) → "Earlier" LogRows (Odyssey STEM, Quadrant / Microsoft, ACE Mentor Program, MCRC) → resume button |
| `/about` | Title → two columns: bio (2–3 short paragraphs, first person) and a 320px headshot in a ScreenshotFrame → **Education** row (UW · B.S. Informatics · 2028 · GPA 3.8 · Dean's List 2024–26, coursework as a stack line) → **Skills** preview: 15 SkillChips plus "all skills →" |
| `/skills` | Two-tone title → **Toolkit** section header (`58 skills · 07 areas`) → bento of skill groups (span 3 each; an odd last group spans 6), each with kicker, title, one-line blurb and SkillChips → buttons to Projects and Experience |
| Footer (all pages) | A `--line` top rule, then a row: `© 2026 Aahil Irfan` · `email / linkedin / github / resume` in mono · `built with next.js, hosted on vercel`. |

## 6. Motion

Motion should feel like a well-built tool: quick, purposeful, never in the way. Every effect below is turned off by `prefers-reduced-motion: reduce`, which leaves instant state changes and final values.

| Effect | Where | Spec |
|---|---|---|
| **Load-in** | Home hero (status chip, lede, buttons, portrait) | Fade plus 8px rise, 300ms `cubic-bezier(.2,.7,.2,1)`. Class `rise`, delay via `--delay`. |
| **Page transition** | Content of every page (`<PageTransition>`) | React `<ViewTransition>`: old page fades and lifts 10px (160ms), new page fades in rising 14px (320ms, 80ms delay). The header and footer stay put. |
| **Scroll reveal** | Section headers, bento cards, timeline rows, log rows, skill rows | Pure-CSS scroll-driven animation (class `reveal`): fade plus 28px rise over the first 55% of the element entering the viewport. Browsers without support just show the content. |
| **Spotlight** | Bento cards (`<SpotlightGrid>`) | A 460px radial light (`#FFFFFF17`) follows the mouse inside the hovered card. Mouse only. |
| **Crosshair spin** | Bento card `+` marks | On card hover: rotate 180°, scale 1.6, turn `--text`. 300ms. |
| **Screenshot zoom** | Screenshot frames in cards | On card hover: scale 1.025 and full opacity, 500ms. |
| **Count-up** | Stat numbers (`<CountUp>`) | The first time a stat scrolls into view, its single number counts from 0 over 1.1s (ease-out cubic). Values with two numbers ("3s → 1s") and stats visible on load don't animate. The server always renders the final value. |
| **Caret** | End of the Home headline | Green block caret blinking at 1.1s, `steps(1)`. Only the caret animates, never the headline itself. |
| **Status pulse** | Status chip dot, current-role dot | Ring opacity 0.13 → 0.3 every 2.4s. |
| **Nav underline** | Header links | 1px underline grows from the left on hover (250ms). It stays on the current page. |
| **Arrow nudge** | ↗ on cards, rows, external buttons | Moves 2px up and right on hover, 150ms. |
| **Mobile menu** | Menu sheet | Fades down 6px (200ms); links rise in with 30ms stagger. |

Rules:
- **Headlines are never animated.** They're the largest element on each page, and starting them at opacity 0 delays Largest Contentful Paint.
- Animate only `opacity`, `transform`/`translate` and `background-size`, so nothing shifts the layout.
- No parallax, typing effects, cursor trails, scroll-jacking or looping decoration beyond the caret and status pulse.

## 7. Content & voice

- **Source of truth:** the newest resume, `Aahil_Resume_111726.pdf`. LinkedIn fills gaps only (ACE Mentor, MCRC). Goezz is excluded.
- First person, plain and specific: what was built, for whom, and the measurable result. No "passionate", "leveraging", "cutting-edge" or "innovative".
- Every number on the site must appear in the resume.
- All copy lives in `src/content/*.ts`. Components never hard-code biography text.

## 8. Accessibility & quality bar

- Landmarks (`header`, `nav`, `main`, `footer`) and a skip link.
- Focus: 2px `--text` outline with 2px offset on every interactive element. Never remove outlines.
- Each bento card is a single `<a>` with an accessible name (its title). The decorative `+` marks are CSS pseudo-elements.
- Images have descriptive alt text. The header avatar uses `alt=""` because the name sits next to it.
- Every page is statically generated. Target: Lighthouse ≥ 95 on all four categories. Per-page metadata, an Open Graph image (`src/app/opengraph-image.tsx`), `sitemap.xml` and `robots.txt`.
