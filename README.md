# fazle-rabby-talukder

Pixel-perfect Next.js rebuild of the Thomas Brandon Webflow template (see `plan.md`).

```bash
npm run dev      # http://localhost:3000
npm run build && npm start
```

## How it's put together

- **Styles** – `src/app/webflow.css` is the original stylesheet (fonts and grain made local). Change design there, or with the Tailwind tokens in `src/app/globals.css` (Tailwind runs without preflight so Webflow's normalize stays in charge).
- **Markup** – `src/components/**` mirrors the original HTML class for class.
- **Content** – everything editable lives in `src/data/*.ts` (`site.ts`, `home.ts`, `projects.ts`, `ventures.ts`, `notes.ts`). Personalise there.
- **Animation** – `src/components/interactions/` ports every Webflow IX3 timeline to GSAP with the original durations, positions and eases. `HomeInteractions` drives the scroll story, `SiteInteractions` the hovers, reveals, drawer and nav glass.
- **Reference** – `docs/reference/` holds the original HTML/CSS for side-by-side work.

Set `NEXT_PUBLIC_SITE_URL` in production so OG image URLs resolve.
