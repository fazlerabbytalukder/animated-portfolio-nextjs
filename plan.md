# fazle-rabby-talukder — Portfolio Clone Plan

Clone of the **Thomas Brandon** Webflow template (`thomas-brandon.webflow.io`) rebuilt in **Next.js (App Router) + TypeScript + Tailwind CSS**, then personalised for **Fazle Rabby Talukder**.

---

## 0. Before you start (licensing)

The template's `/licenses` page says the photos (portrait + 5 project covers) come from Freepik under the author's paid plan, and the logos, mockups and covers are licensed for use *with the template*. Fonts are all SIL OFL (free).

- Use the downloaded images **only as placeholders during development**.
- Before deploying publicly, replace the portrait with your own photo and the projects / ventures / testimonials with your real work. (A cloned-but-personalised site is a much stronger portfolio piece anyway.)

---

## 1. Assets (already downloaded)

`fazle-rabby-talukder-assets.zip` (≈2.6 MB, 100 files) — in your browser's Downloads folder.

```
fazle-rabby-talukder-assets/
├── public/
│   ├── images/          # 50+ .webp/.png: hero-wide, avatar, venture-*, project-*, feature-*,
│   │                    #   style-*, detail-*, note-*-cover/inline, avatar-<client>, grain-texture.png
│   ├── icons/           # squiggle.svg, skyline.svg, client-logo-*.svg (8), cursor.svg
│   │   └── inline/      # SVGs that were inline in HTML: tb_spark, tb_strike-line, tb_rider-body,
│   │                    #   tb_wheel-back/front, tb_btn-icon, tb_sticker-icon
│   └── meta/            # og-image.jpg, favicon / webclip PNGs
└── reference/
    ├── html/            # raw HTML of all 23 pages (index, work, ventures, notes, details, 404…)
    ├── css/thomas-brandon.webflow.css   # full original stylesheet (157 KB)
    └── design-tokens.css                # the :root variables only
```

**Copy `public/*` into the Next.js `public/` folder.** Keep `reference/` outside the app (or in `/docs`) — open the HTML/CSS side-by-side while building each section for exact spacing, sizes and classes.

---

## 2. Tech stack

| Concern | Choice |
|---|---|
| Framework | Next.js (latest, App Router, `src/` dir) |
| Language | TypeScript (strict) |
| Styling | Tailwind CSS v4 (`@theme` tokens in `globals.css`) + a few CSS modules for complex scenes |
| Fonts | `next/font/google`: Big Shoulders Display, Bodoni Moda (+italic), Instrument Sans, JetBrains Mono |
| Animation | `gsap` + `@gsap/react` (`useGSAP`) — ScrollTrigger, SplitText, CustomEase (all free since GSAP 3.13; site uses 3.15) |
| Smooth scroll | `lenis` (optional — the original uses native scroll; add only if it feels right) |
| Images | `next/image` |
| Content | Typed data files in `src/data/*.ts` (later: MDX for notes) |
| Lint/format | ESLint + Prettier + `prettier-plugin-tailwindcss` |
| Deploy | Vercel |

```bash
npx create-next-app@latest fazle-rabby-talukder --ts --tailwind --eslint --app --src-dir --import-alias "@/*"
cd fazle-rabby-talukder
npm i gsap @gsap/react clsx
npm i -D prettier prettier-plugin-tailwindcss
# optional
npm i lenis
```

---

## 3. Design tokens → Tailwind v4 `@theme`

Extracted from the original `:root`. Put in `src/app/globals.css`:

```css
@import "tailwindcss";

@theme {
  /* Colors */
  --color-ink: #f5f0e6;
  --color-ink-dim: #f5f0e6b8;
  --color-ink-faint: #f5f0e633;
  --color-accent: #d4f25a;          /* lime highlight */
  --color-sun: #ff8a5c;
  --color-online: #5ee08f;
  --color-outline: #14120f;
  --color-paper: #f5efe3;
  --color-paper-mist: #e3dccd;
  --color-paper-ink: #1b1915;
  --color-paper-body: #3f3a32;
  --color-paper-dim: #5e594f;
  --color-glass: #06070c40;
  --color-nav-glass: #06070cc7;
  --color-menu: #0a0c1ef5;

  /* Scene (section) background colours — drive the fixed backdrop */
  --color-scene-intro: #1f3a33;
  --color-scene-hello: #b9492b;
  --color-scene-products: #2b3f96;
  --color-scene-years: #1b1916;
  --color-scene-beliefs: #25221e;
  --color-scene-city: #155a5e;
  --color-scene-ventures: #3f2b22;
  --color-scene-work: #3a421f;
  --color-scene-clients: #2a2540;
  --color-scene-kind-words: #6e2b36;
  --color-scene-footer: #131210;

  /* Venture deck card colours */
  --color-deck-fieldnote: #1e4d3a;   --color-deck-fieldnote-accent: #9be0b4;
  --color-deck-kiln: #1f1b18;        --color-deck-kiln-accent: #ff6a2a;
  --color-deck-mapleworks: #f3d9c4;  --color-deck-mapleworks-ink: #3a1e12; --color-deck-mapleworks-accent: #a8402a;
  --color-deck-parallel: #e9e8ff;    --color-deck-parallel-ink: #25236b;  --color-deck-parallel-accent: #4a46d6;

  /* Fonts (CSS vars set by next/font) */
  --font-display: var(--font-big-shoulders), sans-serif;
  --font-serif: var(--font-bodoni), serif;
  --font-sans: var(--font-instrument), sans-serif;
  --font-mono: var(--font-jetbrains), monospace;

  /* Type scale */
  --text-caption: 12px;  --text-small: 14px;  --text-body: 16px;  --text-body-lg: 19px;
  --text-lead: 24px;     --text-h-s: 28px;    --text-h-m: 38px;   --text-h-l: 54px;
  --text-display-s: 72px; --text-display-m: 88px; --text-h-xl: 104px;
  --text-display-l: min(8vw, 128px);
  --text-hero: min(9.4vw, 136px);
  --text-display-xl: min(13.5vw, 196px);
  --text-stage: min(14vw, 230px);
  --text-display-xxl: min(20vw, 300px);
  --text-page-title: min(17vw, 300px);
  --text-numeral: min(28vw, 420px);

  --tracking-tight: -.02em; --tracking-snug: -.01em; --tracking-loose: .04em;
  --tracking-wide: .08em;   --tracking-wider: .12em; --tracking-widest: .22em;

  /* Radius */
  --radius-sm: 10px; --radius-md: 14px; --radius-lg: 22px; --radius-xl: 30px; --radius-pill: 999px;

  /* Breakpoints — match Webflow (desktop-first in original; we go mobile-first) */
  --breakpoint-xs: 480px;
  --breakpoint-sm: 768px;
  --breakpoint-md: 992px;
}

:root {
  --container: 1240px;  --narrow: 820px;  --frame-inset: 10px;
  --space-tiny: 6px; --space-xs: 10px; --space-s: 14px; --space-m: 20px; --space-l: 28px;
  --space-xl: 40px; --gutter: 40px; --space-huge: 64px; --space-massive: 96px;
  --space-section: 130px; --space-band: 170px; --space-hero-top: 190px;
  --lh-display: .88; --lh-title: 1.02; --lh-heading: 1.12; --lh-lead: 1.5; --lh-body: 1.6;
}
```

Also global: grain overlay (`/images/grain-texture.png`, fixed, low opacity, `pointer-events:none`), custom cursor (`/icons/cursor.svg`), `body { color: var(--color-ink); font-family: var(--font-sans); }`.

---

## 4. Project structure

```
src/
├── app/
│   ├── layout.tsx                 # fonts, <Chrome/>, <Backdrop/>, <Rail/> (home only), <Footer/>, metadata
│   ├── page.tsx                   # Home — 11 scenes
│   ├── work/page.tsx              # Work index
│   ├── work/[slug]/page.tsx       # Case study (6) — generateStaticParams
│   ├── ventures/page.tsx
│   ├── ventures/[slug]/page.tsx   # Venture detail (4)
│   ├── notes/page.tsx
│   ├── notes/[slug]/page.tsx      # Blog posts (4) — MDX later
│   ├── not-found.tsx              # 404
│   └── globals.css
├── components/
│   ├── layout/   Chrome.tsx (header), MobileMenu.tsx, Backdrop.tsx, Rail.tsx, Footer.tsx, Grain.tsx
│   ├── home/     Intro.tsx, Hello.tsx, Products.tsx, Years.tsx, Beliefs.tsx, City.tsx,
│   │             Ventures.tsx, Work.tsx, Clients.tsx, KindWords.tsx, Contact.tsx
│   ├── ui/       Button.tsx, Kicker.tsx, SectionHead.tsx, Odometer.tsx, Marquee.tsx,
│   │             StatusPill.tsx, ProjectCard.tsx, VentureCard.tsx, Sticker.tsx, Inspector.tsx
│   └── icons/    Spark.tsx, Squiggle.tsx, StrikeLine.tsx, Rider.tsx, ArrowIcon.tsx …
├── data/         site.ts, products.ts, ventures.ts, projects.ts, clients.ts, testimonials.ts, notes.ts, stats.ts
├── lib/          gsap.ts (register plugins once), scenes.ts (id → colour map), types.ts
└── hooks/        useReducedMotion.ts, useSceneObserver.ts
```

`lib/gsap.ts`:
```ts
"use client";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { CustomEase } from "gsap/CustomEase";
import { useGSAP } from "@gsap/react";
gsap.registerPlugin(ScrollTrigger, SplitText, CustomEase, useGSAP);
export { gsap, ScrollTrigger, SplitText, CustomEase, useGSAP };
```

---

## 5. Global layout pieces

| Original class | Component | Behaviour |
|---|---|---|
| `tb_chrome` | `Chrome` | Fixed top bar: serif-italic name (left), **"Open for new projects"** pill with green pulsing dot, nav links WORK / VENTURES / NOTES / CONTACT (right, display font, uppercase). Glass background (`nav-glass` + `backdrop-blur`) once scrolled. Hamburger + full-screen `menu` overlay below 768px. |
| `tb_backdrop` | `Backdrop` | `position:fixed; inset:0; z-index:-1`. Background colour tweens to the active section's scene colour (see §6). |
| `tb_rail` | `Rail` | Fixed bottom progress bar: labels HELLO · PRODUCTS · 10 YEARS · BELIEFS · LISBON · VENTURES · WORK · CONTACT, a thin line and a lime dot that moves with total scroll progress. Labels are anchor links. Hidden on mobile. Vertical "SCROLL TO EXPLORE" text on the right edge in the intro. |
| `tb_footer` | `Footer` | Dark (`scene-footer`), "THANKS FOR SCROLLING / See you in the workshop", social links (LinkedIn, Dribbble, X), utility links, back-to-top (`#top`). |
| frame | — | The whole page sits inside a `10px` inset frame with large radius (`--frame-inset`, `--radius-lg`). |

---

## 6. Home page — scene by scene

The home page is **scrollytelling**: most sections are taller than the viewport (heights measured below) with an inner `position: sticky; top:0; height:100vh` stage ("`tb_stick`"). GSAP ScrollTrigger with `scrub` drives the animation within each section. A single `useSceneObserver` sets the backdrop colour.

Pattern for each pinned scene:
```tsx
<section id="hello" data-scene="hello" className="relative h-[200vh]">
  <div className="sticky top-0 h-screen overflow-hidden"> … </div>
</section>
```
```ts
useGSAP(() => {
  const tl = gsap.timeline({ scrollTrigger: { trigger: ref.current, start: "top top", end: "bottom bottom", scrub: true } });
  …
}, { scope: ref });
```

| # | id / scene colour | Height | Content | Animation to rebuild |
|---|---|---|---|---|
| 1 | `intro` `#1f3a33` | 170vh | "INSIDE THE **W**ORKSHOP OF", huge Bodoni name **THOMAS BRANDON** inside a Figma-style *inspector box* (corner handles, `h1.thomas-brandon` tag, `1240 × 134` size tag, lime outline), italic "designing" / "products" on either side, cut-out portrait `hero-wide.webp` rising from bottom, role line "Product designer · Founder · Code lover" + tagline. | Load: letters/inspector box draw in. Scroll: portrait scales/moves up, name splits apart (`tb_intro-split`), fade to next scene. |
| 2 | `hello` `#b9492b` | 200vh | "HI, I'M THOMAS." — each letter a separate tilted span (`tb_w1…w6`), 4 sparkle SVGs, `squiggle.svg` under the word, short bio paragraph. | SplitText chars drop/rotate in with stagger, sparkles twinkle (scale/rotate loop), squiggle stroke draws (`stroke-dashoffset`). |
| 3 | `products` `#2b3f96` | 420vh | "I BUILD" + giant outlined "PRODUCTS." behind, a **stack of 4 tilted product cards** (Parallel, Mapleworks, Kiln, Fieldnote — each in its deck colours with status, tagline, 2 stats, category tag), logo strip of products, "SEE 40+ LAUNCHES". | Pinned; scrub cycles the cards — top card flies off, next comes forward (rotate + y + scale). Big word parallax. |
| 4 | `years` `#1b1916` | 180vh | "10+ years." with **odometer digits** (`tb_odo`, vertical digit strips), subtitle, 4 stats: 40+ products launched, 4 companies, 60+ client projects, 20k daily users. | Odometer: each digit is a column of numbers translated on `yPercent` when in view. Build a reusable `<Odometer value="40+" />`. |
| 5 | `beliefs` `#25221e` | 460vh | 4 numbered belief cards (01–04) with title + copy + tags ("LESS, BUT BETTER.", "BETA: EARLY 2027."), then final "Still chasing THE PERFECT PIXEL ~~WAVE~~." with strike-line SVG. | Pinned; cards enter one after another (slide/rotate/stack), final line reveal + strike-line draw. |
| 6 | `lisbon` `#155a5e` | 200vh | Sun circle, "BASED IN LISBON." title, copy, `skyline.svg`, ground line, cyclist SVG (rider body + 2 wheels). | Sun rises, skyline parallax, rider rides across the ground with wheels rotating (scrub x + rotation). |
| 7 | `ventures` `#3f2b22` | 300vh | Left: avatar, "SELECTED VENTURES", copy, "ALL VENTURES ↗", counter `03 / 04` (odometer) + progress bar. Right: horizontal track of 4 venture cards (image + name + category + title + copy). | **Horizontal scroll**: pin, translate track `x` by `-(trackWidth - viewport)`, update counter/progress bar from progress. |
| 8 | `work` `#3a421f` | normal | Section head (kicker "CLIENT WORK · 06 projects · 2023–2026", "SELECTED WORK.", copy), 6-project grid: cover image, badge, year, title, tags, "VIEW PROJECT" hover pill. "SEE ALL WORK". | Cards fade/slide up on enter; hover: image zoom + custom "VIEW PROJECT" pill follows cursor. |
| 9 | `clients` `#2a2540` | normal | "GOOD COMPANY." head + 8 client logo cells (SVGs). | Staggered fade-in; hover opacity. |
| 10 | `kind-words` `#6e2b36` | normal | "KIND WORDS." head, **two marquee rows** of testimonial cards (quote, avatar, name, role) moving in opposite directions. | CSS `@keyframes` marquee with duplicated list; `:hover { animation-play-state: paused }`. |
| 11 | `contact` | normal | "Found something interesting in me?", huge "LET'S TALK.", buttons "BOOK AN INTRO CALL" (mailto with subject) and email, rotating sticker "Usually replies within two days". | Title reveal; sticker slow rotation; button hover arrow slide. |

**Scene colour switcher** (`useSceneObserver`): for every `[data-scene]`, `ScrollTrigger.create({ trigger, start: "top 50%", end: "bottom 50%", onToggle: self => self.isActive && gsap.to(backdrop, { backgroundColor: colour, duration: .6 }) })`. Also drives the Rail's active label.

---

## 7. Inner pages

Use `reference/html/*.html` for each layout.

| Route | Source file | Notes |
|---|---|---|
| `/work` | `work.html` | Big page title (`--text-page-title`), filterable grid of 6 projects. |
| `/work/[slug]` | `work__lumen-bank.html` etc. | Case study: hero cover, meta (year, role, platform), `style-*.webp` brand sheet, `detail-*.webp` close-up, text blocks, next-project link. |
| `/ventures` | `ventures.html` | 4 venture rows with deck colours. |
| `/ventures/[slug]` | `ventures__kiln.html` etc. | `feature-*-hero.webp`, `feature-*-app.webp`, stats, story. |
| `/notes` | `notes.html` | 4 posts with `note-*-cover.webp`. |
| `/notes/[slug]` | `notes__*.html` | Article layout (narrow 820px), inline images. Move content to MDX later. |
| 404 | `404.html` | `not-found.tsx`. |

Skip the template-only pages (`/instructions`, `/licenses`, `/changelog`, `/style-guide`) — use `style-guide.html` only as a reference for typography/button components.

---

## 8. Data model (`src/data`)

```ts
// types.ts
export type Product   = { slug: string; name: string; letter: string; status: string; year: number;
                          tagline: string; stats: { value: string; label: string }[]; category: string;
                          colors: { bg: string; ink?: string; accent: string } };
export type Venture   = { slug: string; name: string; category: string; title: string; summary: string;
                          image: string; heroImage: string; appImage: string };
export type Project   = { slug: string; client: string; year: number; title: string; tags: string[];
                          cover: string; styleImage: string; detailImage: string };
export type Testimonial = { quote: string; name: string; role: string; avatar: string };
export type Client    = { name: string; logo: string };
export type Note      = { slug: string; title: string; date: string; cover: string; excerpt: string };
```
Copy text from the homepage (already captured) into these files first; swap to your own content in Phase 6.

---

## 9. Implementation phases

**Phase 1 — Setup (½ day)**
1. Create project, install deps, Prettier + Tailwind plugin.
2. Copy `public/` assets. Add fonts with `next/font/google` (`variable` option) in `layout.tsx`.
3. Add tokens (§3), grain overlay, cursor, base typography, `lib/gsap.ts`.
4. Metadata: title, description, OG image, favicons from `public/meta`.

**Phase 2 — Layout shell (½ day)**
Chrome (+ mobile menu), Backdrop, Rail, Footer, frame inset. Scene observer working with plain coloured placeholder sections.

**Phase 3 — Static home sections (2 days)**
Build all 11 sections **without animation**, pixel-matched against the live site at 1440, 991, 767 and 390 px widths. Use `reference/css` for exact values.

**Phase 4 — Animations (2–3 days)**
In order of difficulty: marquee → hover states → fade-ups → odometer → hello letters/sparkles/squiggle → intro inspector → Lisbon rider → ventures horizontal scroll → product card stack → beliefs stack.
- Wrap each in `gsap.matchMedia()` — simplify or disable pinning below 768px.
- Respect `prefers-reduced-motion` (show final state).
- Call `ScrollTrigger.refresh()` after images/fonts load.

**Phase 5 — Inner pages (1–2 days)**
Work, Ventures, Notes indexes + dynamic `[slug]` pages with `generateStaticParams` and `generateMetadata`.

**Phase 6 — Personalise for Fazle Rabby Talukder (1 day)**
- Name in header, intro inspector (`h1.fazle-rabby-talukder`, update size tag), "HI, I'M RABBY." (re-split letters), footer, metadata.
- Role line → e.g. "Front-end developer · React · Next.js".
- Products/ventures → your real projects; Work → real client/company work; stats → your numbers; Lisbon scene → your city (Dhaka) with a new skyline SVG.
- Replace portrait + all Freepik/template images with your own.
- Contact email → your address; social links → your LinkedIn/GitHub.

**Phase 7 — Quality & deploy (½ day)**
- Lighthouse ≥ 90 (lazy `next/image`, `priority` on hero, `sizes` set).
- Accessibility: real `<h1>`, `aria-label` on split-letter headings (SplitText `aria: "auto"`), focus states, keyboard nav for menu.
- Test Chrome, Safari (sticky + transforms), Firefox, iOS.
- Push to GitHub → deploy on Vercel.

---

## 10. Gotchas

- **Client components:** every animated section needs `"use client"`; keep pages as server components and pass data down.
- **SplitText + fonts:** split only after `document.fonts.ready`, otherwise line/char widths are wrong.
- **Sticky + overflow:** no `overflow:hidden` on ancestors of sticky stages (use `overflow-x: clip` on body instead).
- **ScrollTrigger + route changes:** `useGSAP` scopes and auto-reverts on unmount; kill stray triggers on navigation.
- **Big viewport-based type** (`min(20vw, 300px)`) — use the tokens; don't hard-code px.
- **SVG icons:** import inline SVGs as React components (or use `@svgr/webpack`) so you can animate strokes/colours.

---

## 11. Done checklist

- [ ] Tokens, fonts, grain, cursor
- [ ] Chrome / menu / backdrop / rail / footer
- [ ] 11 home scenes static & responsive
- [ ] All scroll animations + reduced-motion fallback
- [ ] Work, Ventures, Notes + detail pages
- [ ] Personal content & own images (no template photos left)
- [ ] SEO metadata, OG image, favicon
- [ ] Lighthouse + a11y pass
- [ ] Deployed on Vercel
