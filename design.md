# Mohammed Aljablai Portfolio — Design System & Creative Direction

## Edition 1: Working Folio
Status: Implemented / 2026-12-17 / Next.js 16 Pages Router / single visual source of truth.

## 0. Product Truth (preserve through redesigns)
- What it is: the bilingual (English/Arabic) portfolio of Mohammed Aljablai, a full-stack developer based in Sana'a, Yemen.
- Audience: hiring managers, freelance clients, and collaborators looking for evidence of shipped work and a clear sense of how Mohammed builds.
- Primary job: show credible full-stack work quickly, then make it easy to understand his background, capabilities, and how to make contact.
- Must-not-break functionality: EN/AR toggle with RTL/LTR switching, project category filter, 16 project records with demo/repo links and videos, contact form (react-hook-form + Zod + EmailJS + toast), SEO metadata/JSON-LD, sitemap/robots/manifest endpoints.
- Brand constants kept: legal name "Mohammed Aljablai" / "محمد الجبلي", existing profile photo, existing project videos, existing contact details and social URLs.
- Content edits allowed: obvious typos and grammar in presentation copy; project facts, dates, links, and contact details are treated as data and preserved.

## 1. Research Log (actually inspected)
All references were captured on 2026-12-17 with `visual-research.mjs` in Chromium at 1440×900; screenshots and metadata are in `/tmp/opencode/research-portfolio/`.

| Source + URL | Accessed | What was inspected | Principle extracted | Not copying |
| --- | --- | --- | --- | --- |
| Are.na — https://www.are.na/ | 2026-12-17, HTTP 200, full-page capture | Landing page: narrow text column, generous whitespace, serif body copy, small marginal labels, ruled lists, deep-blue footer field. | Editorial pacing: quiet columns, hairline separations, one strong color field reserved for the close. | Its platform landing structure, exact blue, or multi-column footer taxonomy. |
| Rauno Freiberg — https://rauno.me/ | 2026-12-17, HTTP 200, viewport and full-page captures | Cover tile with oversized black type on white, one flat yellow circle, tiny mono index ticks in the margin, horizontal tile rail. | Spend boldness in one cover plate; neutral type can carry the rest. Use small indices for orientation, not decoration. | Its yellow/orange palette, circular motif, or horizontal scrolling rail (which also overflows). |
| Lee Robinson — https://leerob.com/ | 2026-12-17, HTTP 200, full-page capture | Personal intro in a narrow left column, list-based Notes/Blogs with hairline rows and aligned dates, one large real illustration on the right. | Organize credibility as browsable lists with aligned metadata; let one real image anchor the page. | The full-site serif body, two-column bio layout, or blog structure. |
| Fitzcarraldo Editions — https://fitzcarraldoeditions.com/ | 2026-12-17, HTTP 200, full-page capture | Disciplined cobalt field, white space, consistent cover imagery, edition/catalogue captions, restrained serif masthead. | A strict catalogue system: consistent media plates and captions make many items feel curated rather than crowded. | Its cobalt-and-white cover identity, book grid, or publisher masthead. |
| Pentagram Work — https://www.pentagram.com/work | 2026-12-17, HTTP 200, full-page capture | Image-led work index with compact captions, alternating spans for featured vs regular items, black footer with large wordmark. | Work index hierarchy: one featured plate earns more space; secondary work stays in a predictable grid with tight captions. | Masonry randomness, huge footer wordmark, or fixed gallery proportions. |

### Baseline audit (before redesign)
- `/tmp/opencode/audit-before/`: mobile (390×844) had horizontal overflow (`scrollWidth` 414) and both viewports hit a React hydration error from nested `<button>` elements in the Base UI dropdown trigger.
- Visual weaknesses confirmed in baseline captures: space/star theme, purple-on-navy palette, star wallpaper, centered hero, glass blur, repeated rounded shadowed cards, skill percentage bars, icon-per-item clutter, duplicated section headers, weak hierarchy between projects and supporting content.

## 2. Selected Direction
- Concept: **Working Folio** — the portfolio as a well-edited engineer's field notebook / print folio. It is calm, direct, and organised like a catalogue of work rather than a starry SaaS landing page.
- Personality: precise, warm, confident, editorial, technical. Human without being cute; ambitious without cosmic metaphors.
- Rejected alternatives:
  - "Dark Blueprint": dark grid + neon accent. Rejected as too close to the existing dark-tech look and common developer-portfolio shorthand.
  - "Neo-brutalist Terminal": monospace everything, hard offset shadows, sticker labels. Rejected because readability and bilingual Arabic typesetting would suffer, and it would trade one gimmick for another.
- Single memorable mechanic: each section reads like a folio spread — a large serif statement balanced by tight mono metadata, hairline rules, and media plates — with one vermilion signal colour cutting through warm paper and deep ink.
- Where boldness is spent: the hero cover (huge serif headline + full-bleed portrait plate), the first project as a dark cover story, and the ink contact/footer close.
- Where it stays quiet: supporting sections use the same grid, plain text lists, and little or no chrome.

## 3. Identity & Materials
- Logo/wordmark: typographic wordmark "Mohammed Aljablai" next to a compact ink square monogram "MA". No calligraphic purple logo in the UI; existing favicon files remain untouched.
- Imagery: real black-and-white profile photo used as a print plate (blended onto paper, framed with registration-corner marks); real project demo videos in consistent 16:10 plates. No stock imagery, no AI-generated art.
- SVG/iconography: Lucide line icons only where they aid scanning (arrows, form/social icons, service markers) at small sizes. No icon tile per card.
- Texture: none. Structure comes from alignment, rules, and ink/paper contrast, not grain overlays or gradients.
- Forbidden: space/stars copy, purple/cyan palette, glass blur, gradient text, glow shadows, rounded card grids, pill buttons repeated per section, progress bars, percentage proficiency, decorative numbered labels, fake metrics/testimonials.

## 4. Color System
| Token | Value | Usage |
| --- | --- | --- |
| Paper | `#F4F0E7` | Primary page surface (≈70% of page). |
| Paper deep | `#ECE6DA` | Quiet alt surface inside plates. |
| Stone | `#E6DFD1` | Expertise band and media backdrops. |
| Ink | `#171614` | Body text, dark cover story, contact and footer fields. |
| Ink soft | `#22201C` | Secondary dark surface inside ink areas. |
| Muted ink | `#5E5A52` | Secondary body text on paper/stone (≥6:1 on paper). |
| Accent | `#C94727` | Large display emphasis and decorative marks. |
| Accent strong | `#B83D1F` | Small accent text/rules on paper and stone (≥4.5:1). |
| Accent bright | `#FF7657` | Accent text and primary action on ink (6.87:1 on ink). |
| Rule | `rgba(23,22,20,0.16)` | Hairline dividers on paper. |
| Rule light | `rgba(244,240,231,0.18)` | Hairline dividers on ink. |

- Balance: roughly 70% paper, 22% ink, 8% vermilion accents. No gradients. Buttons use ink/paper or accent-bright/ink pairs, never low-contrast accent text on paper.
- Semantic states: destructive `#B42318`; focus ring accent strong on paper and accent bright on ink; success/error remain in toast copy and icons.

## 5. Typography
- Display (Latin): Instrument Serif 400, normal + italic; tight tracking (`-0.02em`), line-height `0.92–1.05` for hero and titles; italic used only for one emphasised phrase per heading.
- Body/UI (Latin): IBM Plex Sans 400/500/600; 16–18px body, 1.6–1.7 line-height.
- Arabic: Readex Pro 400/500/600/700 for all Arabic text; headings use weight 700, no letter-spacing, line-height ≥1.25. Italic is disabled for Arabic emphasis and replaced with accent colour. Small Arabic labels (`.eyebrow`, field labels, filter tabs) use Readex Pro 500–600 at 11–12px with `letter-spacing: 0` and no uppercase transform so Arabic joins stay clean and readable.
- Metadata: DM Mono 400/500, 10–12px, uppercase, letter-spacing `0.08–0.14em` for Latin labels, tags, dates, counts, captions. In RTL, DM Mono stays on Latin/digits while Arabic glyphs fall back to Readex Pro, and letter-spacing is removed.
- Rules: headings never use gradient fills; body line length 60–72ch; phone/email/URLs stay LTR-isolated with `dir="ltr"` when shown in RTL.

## 6. Layout, Grid & Spacing
- Shell: max-width `1320px`; gutters 20px mobile, 32px tablet, 48px desktop.
- Grid: 12 columns on desktop; primary rhythm is asymmetric 5/7 or 7/5. Section headers sit left with supporting copy right; no repeated centered headers.
- Vertical rhythm: compact mobile sections `py-20` (80px), desktop `py-28` (112px), hairline borders between chapters; hero has cover metadata rails at top and fact strip at bottom.
- Radii: `0` for surfaces, media plates, inputs, and buttons; `2px` maximum for toast. No drop shadows; depth comes from ink/paper contrast and rules.
- Section order (work first): Hero → Selected Work (`#projects`) → About (`#about`) → Expertise (`#skills`, with `#services` inside) → Journey (`#education`, with `#self-learning` inside) → Contact (`#contact`) → Footer.
- Navigation: Work, About, Expertise, Journey, Contact. Existing anchor IDs remain valid.

## 7. Components & Interaction
- Header: sticky solid paper bar with hairline bottom; monogram + wordmark; desktop text nav; bordered language toggle; "Start a project" link. Mobile uses a native button + full-width sheet (no dropdown library), closes on link click/Escape, and exposes `aria-expanded`/`aria-controls`.
- Buttons: sharp rectangles, min-height 44–48px, ink fill or 1px border, arrow icon that flips in RTL; text links are underlined with offset. Hover swaps ink/accent or paper/ink, no scale bounce.
- Filters: sharp text tabs with `aria-pressed`; active tab is ink-filled; results count is announced via `aria-live`.
- Project media: 16:10 plates, hairline border, video muted/loop/playsInline; playback pauses for `prefers-reduced-motion`.
- Forms: paper "reply card" on ink; bottom-rule inputs, mono labels, localized inline errors, native submit button with loading label; existing EmailJS + toast flow kept.
- Lists: skills as four typographic ledgers and a working-style strip (no bars); services as two-column ruled rows; education as four ruled records; self-learning as an index + detail panel with keyboard buttons.
- Toast: restyled to sharp paper/ink with a thin offset edge, consistent with the folio system.

## 8. Motion
- Hero elements rise once on load (`14px`, 700ms, `cubic-bezier(.22,1,.36,1)`, 60–120ms stagger). Media plates ease to `scale(1.02)` on hover (400ms). Links/rules transition colour in 180–240ms.
- No scroll-jacking, parallax, marquees, bouncing arrows, typewriter effects, or looping decorative motion.
- `prefers-reduced-motion`: disable rise animations and hover transforms, keep colour/focus feedback, pause project videos.

## 9. Screens & UX Architecture
- Home only (`/`). The page is one continuous folio:
  1. Hero cover: meta rail (portfolio/year, availability, location), asymmetric 7/5 headline + portrait plate, three proof facts (projects built, degree in progress, bilingual EN/AR).
  2. Selected Work: header with filters + count; one ink "cover story" featured project; six supporting projects in a 3-column plate grid; GitHub archive link.
  3. About: serif lead + two body columns + a ruled record list (location, focus, core stack, data, languages, work mode).
  4. Expertise: stone band with four capability ledgers, a working-style strip, then Services as two-column ruled rows.
  5. Journey: Academic record in a 2×2 ruled grid; Self-learning as an interactive list and detail panel.
  6. Contact: ink close with large serif invitation, direct contact/social list, and paper reply-card form.
  7. Footer: dark colophon with index, elsewhere, contact, and back-to-top.
- State: language toggle persists in `localStorage` and supports `?lang=ar|en`; DOM `lang`/`dir` follow the selected language.

## 10. Responsive & Accessibility
- Breakpoints: `<640` single column; `640–1023` two columns where useful; `≥1024` 12-column folio grid and desktop nav.
- Mobile: hero stacks headline before portrait; facts become stacked rows; project featured panel stacks; cards become 1 column; services 1 column; journey list/detail stack. Horizontal overflow must remain 0.
- Touch targets ≥44px for nav, filters, language toggle, menu, links in mobile nav, and submit.
- Focus: visible 2px accent outline with 3px offset on all interactive elements; skip-to-content link at top of page.
- Semantics: one `h1`; sections labelled by heading IDs; videos have accessible labels; icon-only controls have `sr-only` text; form errors use `aria-invalid` and `aria-describedby`; decorative marks `aria-hidden`.
- Contrast: ink/paper 15.9:1; muted/paper 6.0:1; accent-strong/paper 4.96:1; accent-bright/ink 6.87:1.

## 11. Anti-Patterns (project-specific)
- Never bring back "among the stars", "constellation", rocket/star wallpaper, or "reach for the stars" copy.
- Never use purple/cyan gradients, glow shadows, backdrop blur, or glass panels.
- Never put every section in centered heading + rounded card grid.
- Never show skill percentages/progress bars or arbitrary numeric ratings.
- Never use gradients on text or images to fake emphasis.
- Never number sections just for style; project counts/indices are allowed because they reflect real sequence/quantity.
- Never hide content behind scroll-triggered opacity that fails without JS.
- Never break anchors, language switching, filter state, project links, or the contact flow for visual reasons.

## 12. Implementation Map & Acceptance
- Tokens/base: `src/styles/globals.css`.
- Fonts/shell: `src/pages/_app.js`, `src/pages/index.js`, `src/context/LanguageContext.js`.
- Shell chrome: `src/components/layout/header.js`, `src/components/layout/footer.js`.
- Sections: `src/components/sections/hero-section.js`, `projects-section.js`, `about-me-section.js`, `expertise-section.js`, `journey-section.js`, `contact-section.js`.
- Project poster frames: `public/posters/*.jpg` (extracted from the existing demo videos with ffmpeg; used as `poster` images so media plates never sit blank while videos load).
- Shared UI touched: `src/styles/globals.css` overrides toast geometry/colour to the folio system; `src/components/ui/toast.jsx` remains the toast primitive.
- Social icons: `src/components/ui/social-icons.jsx` provides local SVG GitHub/LinkedIn/X/Facebook marks because `lucide-react` 1.x removed brand icons.
- Removed dead files: `skills-section.js`, `services-section.js`, `education-section.js`, `self-learning-section.js`, `hooks/useScrollAnimation.ts`, `hooks/use-mobile.js`.
- Tooling: Next.js 16.5.3 (Turbopack production build, `turbopack.root` set in `next.config.mjs`; dev script uses `next dev --webpack` to avoid the 16.5.3 Turbopack dev MIME bug on `_clientMiddlewareManifest.js`), React 19.3.1, Tailwind CSS 4.3.5, lucide-react 1.94.0, react-hook-form 7.93.0, @hookform/resolvers 7.0.22, Zod 4.6.7, @emailjs/browser 5.0.3, shadcn 4.24.1, @base-ui/react 1.9.0. ESLint is on latest 9.x (9.39.5) because `eslint-config-next`'s plugin chain does not support ESLint 10 yet; `eslint.config.mjs` uses the native flat config export from `eslint-config-next/core-web-vitals`. Language state uses `useSyncExternalStore` so URL/localStorage sync is SSR-safe and lint-clean; same-page hash links are native anchors so `?lang=ar` URLs do not trigger Next router hydration mismatches.
- Verification commands:
  - `npm run lint`
  - `npm run build`
  - `node /home/moajabali/.config/opencode/skills/redesign/scripts/visual-audit.mjs --base <dev-url> --routes / --viewports 390x844,768x1024,1440x900 --full --out /tmp/opencode/audit-after`
  - Screenshot inspection at desktop, tablet, and mobile; plus Arabic RTL capture and project-filter interaction check.
- Acceptance checklist (verified 2026-12-17):
  - [x] Research log completed with inspected references (done above).
  - [x] `design.md` rewritten and implementation matches tokens.
  - [x] No console errors, hydration warnings, or horizontal overflow: final audit reports 0 issues at 390×844, 768×1024, 1440×900; document scroll width equals viewport width at each breakpoint and in Arabic mobile.
  - [x] Mobile nav opens/closes on Escape, language toggle switches `dir=rtl`/`lang=ar`, project Frontend filter shows featured Weather App with `7 of 8` count, and empty contact submit shows three localized inline errors.
  - [x] Desktop, tablet, mobile, and Arabic RTL screenshots inspected and corrected (Arabic course titles bidi, mobile email wrap, English `self‑taught` break).
  - [x] Project videos autoplay in normal motion and pause under `prefers-reduced-motion` (captured in `/tmp/opencode/qa-motion.json`).
  - [x] Font refresh checked in EN/AR screenshots: Readex Pro replaces IBM Plex Sans Arabic; DM Mono replaces IBM Plex Mono; Arabic small labels use Readex Pro with no tracking.
  - [x] `npm run lint` and `npm run build` pass on Next.js 16.5.3 with no build warnings; `npm audit` reports 0 vulnerabilities.
  - [x] Dev server (`npm run dev` with webpack fallback) checked at localhost:3000: no MIME errors, no hydration warnings on `/?lang=ar`, 7 videos playing normally and paused under reduced motion.
