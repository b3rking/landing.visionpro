# Vision Pro landing site — implementation plan

Current state: `landing/` is scaffolded (Astro 7 + React 19, TypeScript strict, Prettier, npm) and the home page has been rebuilt (2027-01) to the client-approved **FitZone-inspired layout** — the reference image `resources/FitZone_ Train, Transform, Thrive.png` governs the section structure (hero with accent headline + quick figures, five-up facility strip, About, class photo cards, side-by-side schedule/trainers, plan cards, testimonials, blog teaser), while the Vision Pro brand system supplies the colours and faces (logo orange, never the mockup's yellow or FitZone branding). Content is placeholder — final copy, media and business facts are still pending, so the §4 items stay open. The second mockup (`FitZone Dark Fitness App UI.png`) remains the mobile reference. The images are not finalized copy or behavior requirements.

## 2027-01 redesign (FitZone-inspired layout, client-approved)

Decisions taken with the client in this session:

- **Direction**: match the mockup's look and sections (client picked "Match mockup look" + "All mockup sections"); theme stays system-default with light/dark both live (client: "by default the system theme"). The mockup's yellow is mapped to the logo orange `#F67F21`; no second hue anywhere.
- **Theme floor amendments** (supersede the v2.0.0 Sport floor where they conflict): buttons and chips are full pills (`--radius-pill`), cards/photos use 8px (`--radius-card`), tracked-capital eyebrows (`.eyebrow`, `--color-accent-text` for both-theme contrast) and the diagonal accent slashes are now part of the language. Everything else on the floor stands (token colours/faces only, transform/opacity motion only, no invented facts).
- **Structure** (all components in `landing/src/components/`): `Hero` (two-line headline, accent second line, "Start today"/"See classes", three quick figures from `data/stats.ts`), `Features` (five-up strip, `data/features.ts`), `About` (photo + slash, checklist, `home.ts`), `Classes` (intro column + photo cards with icon labels and a "Next class" badge), schedule + trainers side by side in a band (schedule flattened to one row per entry — day column; `live-figures.ts` updated to toggle `is-today`/`is-next` per row; hooks preserved), `Membership` (three plan cards, "Most popular" badge on the featured plan, per-plan phone CTA kept, "No excuses." sticker), `Testimonials` (three fill-blank slots, `data/testimonials.ts`), `BlogTeaser` (disabled button until a route exists). The old `Proof` strip is gone — the Google rating now lives in the hero figures (data still `data/proof.ts`).
- **Nav**: About and Blog anchors added to `data/nav.ts`.
- **Verified**: `astro check` + production build clean; home page checked in the browser in dark (system) and light themes; no horizontal overflow; images, live rows and badges render.
- **Still open from this redesign**: owner photographs and final copy for every new section (§4 and the table in CLIENT-QUESTIONS.md), the featured-plan choice (§7.7), real member count (§12.2), approved quotes (§12.1), and confirmation of the facility claims (§1.6).

## Priority fixes from the 2027-01 review

Findings from the landing-pattern review of the built home page, in priority
order. Work top to bottom; each item also reconciles with the section lists in
§4. Conversion first: the page currently ends its decision section with no
action at all.

- [x] **1. Membership CTAs (biggest conversion leak).** The Membership section — where the visitor decides — has zero calls to action, and "Online joining is not connected yet" is the last thing a motivated visitor reads. While `site.booking` stays null, give each plan row a real action ("Enquire by phone") plus a section-level front-desk action, and move the `#join` anchor onto the section heading while the markup is open. Ask the client (§7) what each plan's button should do once joining is wired up. *(Done: every plan row carries an "Enquire by phone" button (per-plan accessible names) and the list closes with a front-desk line; the status note is demoted below it; `#join` moved to the heading; §7.6 added to CLIENT-QUESTIONS.md. `astro check` + build verified and the section checked in the browser.)*
- [x] **2. Social proof.** The page carries no testimonial, rating, member count or results, though the genre pairs fitness landing pages with showcase + social proof. Do not invent claims: add one proof point as a `.fill` blank and a CLIENT-QUESTIONS.md ask (e.g. a Google rating, a member quote or a member count) so the owner can supply it. *(Done: one proof point chosen — the Google rating, the only social proof not already asked for in §12.1/§12.2. A slim ruled strip (`Proof.astro`, data in `src/data/proof.ts`) sits between Trainers and Membership; with unconfirmed data it shows a "Google rating to be confirmed" fill blank, and DUMMY preview values (4.8 / 132, flagged in the data file, not client data) are currently loaded so the final look can be reviewed. Replace with real figures from CLIENT-QUESTIONS.md §12.4 before launch — the mono figure replaces the blank automatically. Ask added as CLIENT-QUESTIONS.md §12.4 plus a row in the answers table. `astro check` + build verified and the strip checked in the browser in both themes.)* *(2027-01 redesign note: the strip was replaced — the rating now renders as a hero quick figure; data stays in `src/data/proof.ts` and the ask stays §12.4.)*
- [x] **3. Time-rot.** "Next class", the schedule's is-today row and the footer year are baked at build time in a statically built page, so the signature "live figure" goes stale. Resolve next-class/today/year client-side with a tiny script (schedule.ts logic already runs on either side) so the results-sheet concept stays honest. *(Done: `src/scripts/live-figures.ts` — a vanilla module script loaded from BaseLayout — re-runs the isomorphic `lib/schedule.ts` logic against the gym's time zone every minute, on `visibilitychange` and on `pageshow`. Markup gained stable hooks (`data-next-name`/`data-next-time` in Hero, `data-day`/`data-entry-id` in Schedule, `data-footer-year` in Footer) so the script repairs the server-rendered values in place; no framework hydration. Server render remains the no-JS fallback. Verified: `astro check` + build clean, the script ships inline in the built page (checked in `dist`), and in the browser a deliberately mangled year/today-row/next-class strip is fully repaired by a wake-up tick.)*
- [x] **4. Schedule heading.** "This week" does not say what the section is; retitle to Title Case ("This Week's Timetable") and keep it scanning with the other section headings. *(Done: `Schedule.astro` heading retitled to "This Week's Timetable"; the global h2 treatment (condensed caps via `text-transform: uppercase`) makes it scan identically with Classes / Trainers / Membership. `astro check` + build verified and the heading checked in the browser.)*
- [ ] **5. Imagery.** A gym sells atmosphere and the design line already calls for duotone photographs, but the page is type-only. One owner-supplied, duotone-graded photograph (hero slot, flagged pending in `media.ts`) is what makes the page feel owned rather than architected. *(Partly done: typed slots for the hero, all three trainer portraits and all three class images (`data/media.ts`, `readyPhoto()` — an incomplete slot can never half-ship); the hero renders its photo via `astro:assets` behind the poster type, and the Trainers roster and Classes figures cells each carry a framed duotone photo (4px radius + inset hairline, `.photo-frame`). The duotone plate is theme-stable: grayscale photo + `color`-blend layer inks content photos in the brand orange while the hero prints neutral — verified in the browser in both themes. DUMMY preview photos (CC BY, Flickr via Openverse — see `public/media-placeholder/README.md`) are loaded in every slot. Still open: the owner's real photographs, alt text, credits, and any final grade tuning.)*
- [ ] **6. Minor polish.** theme-color meta and `touch-action: manipulation`. (The `#join` anchor move already landed with fix 1.)

## 0. Design direction (Hallmark)

> 2027-01: the client approved the FitZone-inspired redesign (see the section above). Where the v2.0.0 notes below conflict with it — 4px radius/no pills, no eyebrows, "restrained" posture — the redesign section wins; the token system (one orange accent, brand faces, both themes) is unchanged.

Inferred, not asked: audience is prospective local members, the job is **join** (with class booking as the secondary action), and the tone is athletic and energetic, not soft or playful. Facts are never inferred: prices, hours, address, schedule, testimonials and counts stay as slots until supplied.

**Hallmark · v2.0.0**

- **Shape** · a poster-led membership page (custom fingerprint: uppercase condensed poster hero over a duotone photograph, a figures row under the bar rule, then ruled sections) · genre editorial · job: join
- **Theme** · Sport, dealt 1/3 (Saira Condensed 800 caps over Albert Sans, JetBrains Mono times, two rule weights, 4px radius, no shadows) · palette re-anchored to the logo orange, since brand truth overrides the dealt theme accent · seed `vision-pro-gym-vibrant-e643·9e2b4405·2026-12-31·r0`
- **Chrome** · nav: edge-aligned wordmark, the job's verb ("Join") as the one action, theme toggle · footer: visit details, hours, legal links
- **Hero** · Poster: headline in condensed caps over a duotone training photograph, one sentence under it, an orange primary and an outlined secondary action
- **Signature** · the schedule as a results sheet: ruled rows of class and level with the time in mono, today's row lifted one paper step, the next class in an orange cell, the day switch changing rows in place
- **Sections** · Hero · Figures row · Classes · Schedule · Trainers · Membership · First visit · Close · Footer
- **Material** · real: the name Vision Pro, the two reference layouts, the Astro + React decision · pictures: gym and trainer photography in slots (duotone), the schedule sheet built from real class data · absent: prices, testimonials, logos, counts, schedule, address, hours
- **Sweep** · not run; this is a plan, not a built page

**Theme material to keep.** Saira Condensed 800 uppercase display at `-0.015em` tracking, Albert Sans body, JetBrains Mono only for times and live figures, two rule weights (hairline for rows, 2px bar for table edges and section breaks), 4px radius, no shadows, no pills. Near-black ink and off-white paper are neutral derivatives of the logo's black and white, not a second colour family. Photographs print in the ink (duotone), tight and in action, nobody posing.

**Palette, from the logo.** The brand source is `resources/Secondary Logo 01.pdf`, not the FitZone mockup images. The PDF's vector fill is CMYK `0 61.2 100 0` (orange); rendered to screen it reads `#F67F21` ≈ `oklch(71.9% 0.1737 52.1)`, so use that sRGB value until an official brand spec exists. The ground is a neutral near-black (thumbnail ≈ `#0F1518`) and the wordmark is white. That is one chromatic colour (orange, hue ≈ 52) plus black and white; everything else is a derivative.

- `--color-accent`: `oklch(71.9% 0.1737 52.1)` (`#F67F21`); `--color-accent-ink`: the near-black ink (6.99:1 on the orange; white on it is only 2.63:1 and must not be used); `--color-accent-deep`: `oklch(52% 0.14 48)` (`#A74A04`, 5.22:1 on paper) for a hover underline or accent text on light paper.
- Light: `--color-paper` `oklch(97% 0.006 52)`, `--color-paper-2` `oklch(94% 0.008 52)`, `--color-paper-3` `oklch(90% 0.010 52)`, `--color-ink` `oklch(16% 0.012 52)`, `--color-ink-2` `oklch(24% 0.010 52)`, `--color-muted` `oklch(48% 0.010 52)`, `--color-rule` `oklch(78% 0.008 52)`, `--color-rule-2` `oklch(32% 0.010 52)`.
- Dark: re-derive per the light/dark rules below with paper `oklch(15% 0.008 52)`, elevation steps lighter, ink `oklch(94% 0.008 52)`, accent chroma down and lightness up (`≈ oklch(74% 0.15 52)`), accent-ink re-verified.
- Orange is the only accent: no yellow, blue, green, red or purple anywhere, including gradients, charts, icons, focus rings and social/footer marks. Derivatives of the orange hue are allowed; a second hue is not.
- The real logo exists: `resources/Secondary Logo 01.pdf` and `02.pdf` (orange mark, wordmark, near-black ground). The site logo is the figure (mark) only, extracted to `landing/src/assets/brand/vision-pro-logo.svg`; the FitZone mockup logo is not the brand and must not ship. If the wordmark is ever used, it needs a light-mode variant (ink wordmark) since the PDF's white wordmark only works on the dark ground.

**Light and dark.** Both modes ship from one token system, and the logo's dark ground makes dark the natural default while light stays a full peer. Dark is a re-derivation, never an inversion: paper `L 12-18%` neutral with at most a trace of the orange's hue, elevation steps lighter, ink `L 92-96%`, rules `L 26-34%`, orange chroma down and lightness up, accent-ink re-verified at 4.5:1, the accent hue never moving, body weight 350, no drop shadows, and no `invert`/`brightness` on photographs (the duotone plate gets its dark pair). Emit `[data-mode="dark"]` overrides plus a `prefers-color-scheme` fallback, set `color-scheme: light dark`, and read the saved mode in a short inline script before first paint.

**Motion.** "Vibrant animated" is the brief, so motion may exceed Sport's restrained default, but only transform and opacity: one hero reveal (a type-unmask or fade-up, once), the day switch reordering schedule rows in place, an orange cell sliding by transform, rule lines drawing on `scaleX`, and press/hover feedback. No count-up, no parallax, no carousel autoplay. Everything settles to its final state under `prefers-reduced-motion: reduce`, and all content is visible with scripting off.

**Floor to keep during implementation.** Tokens for every colour and face; never `transition: all` or animating width/height/top/left; `overflow-x: clip` on `html` and `body`; `:focus-visible` on every control; no invented metric, testimonial or logo wall; no eyebrow or tracked-capital labels; no purple-to-blue gradient, card-in-card, emoji icons or drawn browser windows; hero headline, sentence and action visible at 1280×800; about 80 words per screen; a capped, centred container; 4px image radius with an inset hairline.

## 1. Decisions and inputs to collect

Questions for the client are collected in `CLIENT-QUESTIONS.md`. Typed placeholder data for each answer lives in `landing/src/data/` (`site`, `classes`, `schedule`, `trainers`, `membership`, `media`) and stays flagged `placeholder` until replaced with approved answers.

- [x] Extract the Vision Pro logo from `resources/Secondary Logo 01.pdf` (compare `02.pdf`) into SVG: `landing/src/assets/brand/vision-pro-logo.svg`, the figure (mark) only and no wordmark, in brand orange - one scalable file that works on light and dark. `02.pdf` has identical geometry; only the paint order differs. Brand colours stay fixed from the logo: orange `#F67F21` (vector CMYK `0 61.2 100 0`), near-black ground, white; confirm or replace them with an official brand spec.
- [x] Tagline: none - the brand stays text-free, and headlines and copy carry the message.
- [ ] Confirm gym location(s), service area, contact details, opening hours, social links, and the primary conversion goal (trial, tour, membership, or contact).
- [ ] Provide approved class names/descriptions, schedules/time zone, trainer bios/photos, membership prices/terms, facility features, and any real statistics.
- [ ] Provide approved testimonials and permission to publish names/photos; do not invent reviews, credentials, prices, or performance claims.
- [ ] Supply licensed/owned photography, image credits, and any video assets. Decide if the displayed prices/classes are real or placeholders.
- [ ] Identify form recipient/provider, booking or membership system, analytics needs, target countries, and hosting/domain. These choices affect integrations, consent, and legal text.
- [ ] Have the business owner/legal counsel supply or approve jurisdiction-specific privacy, cookie, terms, and health/waiver language; templates are not legal advice.

## 2. Create and configure the app (when implementation is authorized)

- [x] Package manager chosen: npm (pnpm is not installed); one lockfile (`package-lock.json`) kept to avoid conflicting dependency state. Node 26.15.1 in use (Astro 7 requires >= 22.23.4).
- [x] Scaffolded `landing/` with Astro 7 (minimal starter, TypeScript strict) and the official React integration (`@astrojs/react`, React 19). Pages stay in Astro; React reserved for interactive islands.
- [x] Styling approach: plain CSS custom properties (no Tailwind). Tokens live in `landing/src/styles/tokens.css` (light + dark), imported through `global.css`.
- [x] Scripts configured for `astro dev`, `astro check`, `astro build` and `astro preview`, plus `format`/`format:check`. Prettier with `prettier-plugin-astro` added; ESLint skipped (no rules needed beyond type/build checks).
- [x] Rendering decided: server rendering (`output: "server"`) with `@astrojs/node` in standalone mode, for on-site accounts/booking/live data. Deployment target is a self-hosted Node server.
- [ ] Set canonical production URL/site metadata, trailing-slash policy, default locale/time zone, environment variable conventions, and deployment target before SEO/deploy work.
- [ ] Keep components organized by responsibility: `src/pages/` routes, `src/layouts/` shared shells, `src/components/` UI, `src/content/` or `src/data/` managed content, and `public/` static files. Use Astro content collections for blog posts if a blog is included.

## 3. Design system and shared shell

- [x] Tokens established in `landing/src/styles/tokens.css`: one orange `accent` with `accent-ink` and `accent-deep`, neutral paper/ink/rule steps, the three faces (Saira Condensed display, Albert Sans body, JetBrains Mono figures), the type scale, 4px radius, two rule weights, and motion durations. No colour or face literals outside the token block.
- [x] Self-host the fonts with Astro's Fonts API (`fonts` in `astro.config.mjs`, Fontsource provider): Saira Condensed 800 display (preloaded), variable Albert Sans and JetBrains Mono, latin subset only, `font-display: swap`, metric-matched fallbacks; no runtime Google Fonts request. `tokens.css` aliases the generated `--font-*` variables.
- [x] Support light and dark themes: both palettes live in `tokens.css`, the first visit follows the OS preference (defaults to system), a keyboard-operable toggle (`src/components/ThemeToggle.astro`) switches and persists the choice, and an inline head script applies the saved mode before first paint. Contrast verified for both palettes; the light accent (2.41:1 on paper) stays a background colour, accent text uses `accent-deep`.
- [x] Build responsive header/navigation, mobile menu, logo, reusable buttons/links, cards, section headings, badges, form controls, and footer: `Header` (logo, primary nav, theme switch, Join CTA, accessible mobile menu that closes on Escape/navigation), `Footer` (nav plus optional visit/hours/contact/social/legal slots), `Logo`, `Button` (link or button), `Card`, `SectionHeading`, `Badge`, `Field` and `Checkbox`; nav items live in `src/data/nav.ts` and point at home-page anchors until the supporting routes exist.
- [x] Define shared site layout, page title/description defaults, skip link, landmarks, active navigation, focus handling, and responsive breakpoints: `src/layouts/BaseLayout.astro` owns the document head (theme pre-paint script, fonts, favicons, title template, optional description/canonical), the skip link targeting `<main id="main" tabindex="-1">`, and the header/footer landmarks; header nav marks route-based links with `aria-current="page"` (in-page anchors have no active state), and one literal breakpoint (48rem) plus a shared `.container` utility drive the responsive shell.
- [ ] Make imagery responsive and optimized with Astro's `astro:assets` image tooling where suitable; provide dimensions, alt text, appropriate crops, and lazy loading below the fold.

## 4. Pages and landing-page sections

### Home (`/`)

Nine sections including hero and footer; each is a piece of the category's own content, not a generic feature row.

- [x] Header: logo, primary links, accessible mobile navigation, theme switch, and one CTA (`Header.astro` in `BaseLayout.astro`: labelled primary nav, Join button, keyboard-operable mobile panel that closes on Escape/navigation, theme toggle).
- [ ] Hero (poster): headline of seven words or fewer, one sentence of twelve words or fewer, primary "Join" plus secondary "See classes", and a duotone training photograph. Supply final copy, CTA destinations, and media.
- [ ] Figures row under the bar rule: three or four real numbers (members, classes, trainers, hours) only when supplied; otherwise skip it rather than inventing figures.
- [ ] Classes: a ruled grid of class types with duration, level and one image; link to `/classes/`.
- [ ] Schedule (signature): day switch and a results-sheet table (class, level, time in mono), today's row lifted, next class in orange; link to `/schedule/`.
- [ ] Trainers: an index of portraits with names and specialties; link to `/trainers/`.
- [ ] Membership: plan rows with inclusions and prices (price slots until confirmed), billing/terms note, and CTA; link to `/membership/`.
- [ ] First visit: hours, address, what to bring and a map link; the page's two missing-fact slots live here.
- [ ] Close + footer: join band, then contact, hours, location, social links, and legal links.
- [ ] Add testimonials, blog/news or newsletter only when approved content and an owner exist; do not reserve sections for them on the first build.

### Supporting routes

- [ ] `/classes/`: class descriptions, level/intensity, duration, equipment/prerequisites, schedule/booking path, and accessibility accommodations where known.
- [ ] `/schedule/`: searchable/filterable schedule only if needed; otherwise simple accessible timetable. Include time zone, cancellations/holiday behavior, and booking link.
- [ ] `/trainers/`: approved profiles, credentials, specialties, and portrait permissions.
- [ ] `/membership/` (or `/pricing/`): plan inclusions, prices, billing cadence, joining/annual fees, cancellation/freeze policy, eligibility, and CTA.
- [ ] `/about/`: verified gym story, facility/location details, and team/community information.
- [ ] `/contact/`: address, map link/embed decision, contact channels, hours, and validated contact form with success/error states.
- [ ] `/blog/` and article routes only if there is an owner and publishing plan; include author/date/category and article metadata.
- [ ] `/privacy/`: owner-approved privacy notice covering collected data, purpose, legal basis where applicable, retention, processors, rights, and contact.
- [ ] `/terms/`: owner-approved site/service terms, pricing/booking references, cancellation rules, and jurisdiction/effective date as applicable.
- [ ] `/cookies/` or cookie notice/preferences only as required by target jurisdictions and actual tracking; do not show a consent banner without a consent-dependent feature.
- [ ] Add other required local pages only after confirming business/jurisdiction needs (e.g. accessibility statement, health disclaimer, membership waiver). Do not publish a waiver as a substitute for a reviewed contract.
- [ ] Add designed 404 page and useful empty/error states.

## 5. Animation and interaction

- [ ] Keep essential content and navigation usable without animation or JavaScript; use CSS transitions/keyframes for simple decorative effects.
- [ ] Use Motion for React (`motion`) only for the schedule's in-place reordering and any orchestrated reveal; avoid hydrating static sections just to animate them. Plain CSS handles hover, press and the theme crossfade.
- [ ] Build the planned motion set from §0 (one hero reveal, schedule row switch, orange cell slide, rule draw, press feedback) with short durations; no count-up, no parallax, no autoplay carousel.
- [ ] Respect `prefers-reduced-motion`, provide pause/stop for any auto-moving content, and avoid autoplay audio/video. Ensure keyboard and touch interaction parity.
- [ ] Use Astro view transitions only if route changes benefit from them; preserve focus, announce navigation appropriately, and avoid transition dependence for usability.

## 6. Forms, integrations, and data

- [ ] Choose form delivery (existing CRM/form provider or secured server endpoint) before implementation. Define spam protection, privacy notice, consent wording if required, retention, and confirmation flow.
- [ ] Validate fields accessibly and server-side where a server exists; show field-level errors and clear success/failure states.
- [ ] Choose booking/membership integration and link/embed behavior; test mobile, keyboard, third-party cookie, and privacy implications.
- [ ] Use React Hook Form + Zod only if forms become sufficiently complex; simple forms can use native HTML validation and a small endpoint/provider integration.
- [ ] Add analytics only after choosing provider and consent requirements; document events and avoid sending sensitive form values.

## 7. SEO, accessibility, quality, and launch

- [ ] Add unique title/description, canonical URL, social preview metadata, favicon/app icons, and share image for each indexable route; provide a production domain before generating canonicals.
- [ ] Generate `sitemap.xml` with `@astrojs/sitemap`, set `robots.txt`, and verify canonical, sitemap, and robots behavior against the actual deployment environment.
- [ ] Add structured data only for verified facts (likely `HealthClub`/`SportsActivityLocation`, `Organization`, and appropriate article data); validate output and never mark up fabricated reviews/offers.
- [ ] Write descriptive headings/link text, image alt text, and page-specific content; avoid keyword stuffing and duplicate metadata.
- [ ] Meet WCAG 2.2 AA targets: semantic landmarks, keyboard access, visible focus, contrast in both themes, reduced motion, labels/errors, and screen-reader testing.
- [ ] Verify `npm run check` and production build. Add focused unit tests (Vitest only where interactive logic warrants it), browser flows with Playwright, and accessibility checks with axe-core/Playwright for core routes.
- [ ] Test responsive layouts, theme persistence/first paint, mobile menu, forms, schedule, links, 404, keyboard-only use, reduced-motion mode, and no-JS/static content.
- [ ] Run Lighthouse/PageSpeed checks for performance and SEO; optimize image sizes, fonts, JavaScript shipped, and third-party embeds based on measured results.
- [ ] Confirm legal pages and consent behavior with the business owner/counsel; verify all contact, pricing, schedule, and location information before launch.
- [ ] Configure hosting/domain/HTTPS, production environment variables, redirects, error monitoring, backups/content ownership as applicable, and a deployment smoke test.

## 8. Housekeeping and repository hygiene

- [x] `.gitignore` created at the root and in `landing/` (covers `.hallmark/`, `node_modules/`, `dist/`, `.astro/`, `.env*`, OS/editor junk, and test artifacts). No git repo exists yet.
- [ ] Decide what of Hallmark's state to track: never the salt; `.hallmark/log.json` only if the team wants the design-rotation record.
- [ ] Keep generated screenshots, Lighthouse reports and video recordings out of commits; write them to an ignored folder.
- [ ] Keep the reference images in `resources/` as design source. If they become public assets, re-check licensing and move only approved final assets into `public/`.
- [x] Never ship the FitZone mockup logo, wordmark or brand name. The real Vision Pro logo is in `resources/Secondary Logo 01.pdf`/`02.pdf` and has been extracted (figure only) to `landing/src/assets/brand/vision-pro-logo.svg`.
- [ ] Record font and image licences when assets are added.
- [ ] Update `AGENTS.md` and this plan when the stack, commands or conventions change.

## Suggested tool choices by job

| Job | Recommended starting point | Use when / notes |
| --- | --- | --- |
| Site framework | Astro + official React integration | Astro for mostly static, fast pages; React islands for interactive UI only. |
| Styling | CSS variables + scoped CSS, or Tailwind CSS | Choose one primary approach; tokens must cover both themes. |
| Motion | CSS first; `motion` for the schedule island | Transform/opacity only; no count-up or parallax; reduced-motion fallback everywhere. |
| Fonts | Fontsource or Astro's font API | Self-host Saira Condensed, Albert Sans and JetBrains Mono; never a runtime Google Fonts request. |
| Icons | `lucide` / `lucide-react` | Use consistent icons with accessible labels; decorative icons hidden from assistive tech. |
| Images | Astro `astro:assets` / Sharp pipeline | Optimize local assets, responsive sizes, and explicit dimensions. |
| Content | Astro content collections | Good fit for typed, static blog/class/trainer content; don't introduce a CMS without a content workflow need. |
| Forms | Native HTML + chosen endpoint/provider; React Hook Form + Zod for complexity | Select backend/provider and data handling before building forms. |
| SEO | Astro metadata components + `@astrojs/sitemap` | Metadata can be implemented directly; no SEO plugin is required by default. |
| Quality | `astro check`, Prettier; Playwright + axe-core for browser/a11y | Add Vitest for logic that benefits from unit tests; do not create empty test scaffolding. |

## Suggested implementation order

1. Resolve content, brand, legal, conversion, integrations, hosting, and theme decisions.
2. Scaffold/configure Astro + React; establish tokens, layouts, metadata defaults, and quality scripts.
3. Implement shared navigation/footer and theme behavior, then homepage sections and responsive behavior.
4. Add supporting routes and accurate business content; add forms/booking only after integration choices are made.
5. Add motion, SEO/schema, legal copy, analytics/consent as required, then verify accessibility, performance, and launch checklist.
