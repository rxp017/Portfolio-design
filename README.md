# Rajashekar — Code, Curiosity & Character

A personal portfolio for Danda Rajashekar Reddy. Vite, TypeScript, and Three.js, with self-hosted fonts and original procedural artwork.

## Run

```powershell
npm ci
npm run dev
```

Local preview: http://127.0.0.1:4174

```powershell
npm run build
npm run preview
```

The `dist/` folder is a standalone static site suitable for any static hosting service. No API keys or backend are required. No deployment has been performed.

## Deploy and make the portfolio discoverable

Follow [the step-by-step deployment guide](docs/DEPLOYMENT.md). Vercel settings are already saved in `vercel.json`. Use Node.js 24.x, repository root, `npm ci`, `npm run build`, and output `dist`.

The build pre-renders the homepage and creates ten ordinary HTML case-study pages, descriptive metadata, Person/ProfilePage/TechArticle structured data, canonical URLs, `robots.txt`, and an eleven-URL sitemap. The animations and certificate previews remain on the homepage. Search ranking and indexing are not guaranteed.

Set `SITE_URL` to the final HTTPS origin after deployment or a domain change, then redeploy. On Vercel the build can initially use `VERCEL_PROJECT_PRODUCTION_URL`. Local builds and Vercel previews are excluded from indexing. Optional `GOOGLE_SITE_VERIFICATION` adds the Search Console verification meta tag at build time. Both settings are build-time values; changing them requires a redeploy. Do not use the placeholder domain in `.env.example` on production.

## Contents

- Three interactive chrome sculptures with pointer and keyboard rotation, shape selection, and pause controls.
- Ten curated projects: NIDA, Lattice/Cryptonite, Sun Aleka, Swiftkart, AuraRoute, TruthForge, Dhana Studio, HITAM Resource Share, Aradhana/AstroAgent, and OmniCall. Each has original artwork, a case study, implemented features, source links, and completion boundaries.
- A searchable shelf of all 20 public GitHub repositories from the 8 October 2026 snapshot.
- Fifteen compact certificate rows: six participation records, six courses, one virtual internship, and two job simulations. Records are ordered by editorial relevance to this technical portfolio; hovering or focusing reveals a brief, and clicking opens the certificate. Touch devices show briefs directly. Full previews support keyboard paging, original-file viewing, and downloads.
- A seeded generative-art playground with Lines and Words modes, editable phrases, adjustable complexity, and standalone SVG downloads.
- Magnetic buttons, layered project-card tilt and lighting, a mouse-reactive sculpture, and scroll-linked word highlights. Spatial effects respect reduced motion and touch input.
- Reversible scroll entrances and exits, rotating orbital artwork, a custom R-orbit identity, and animated project covers. Off-screen project artwork pauses.
- Persistent light/dark themes and an explicit site-motion control. The first visit follows the system's reduced-motion setting; a visitor can choose full animation using Motion on.
- Mouse-wheel notches move at 65% of their raw travel, capped at 150px per event. Touch, keyboard, horizontal gestures, browser zoom, small trackpad deltas, nested scrollers, and dialogs retain native input.
- Real email and social links. The inquiry form prepares a draft in the visitor's email app; it does not send mail or store submissions.
- Responsive layouts, reduced-motion support, native dialog focus behavior, and a static sculpture fallback when WebGL is unavailable.

Edit `src/content.ts` for profile, project descriptions, certificate priority and hover briefs; `src/credentials.json` for original certificate metadata; and `src/github-repos.json` for the repository snapshot. `src/gallery.ts` and `src/gallery.css` own the compact certificate collection and repository shelf. Design tokens and responsive styles are in `src/style.css`; the interaction layer is in `src/interaction.ts` and `src/upgrade.css`. Artwork generation is in `src/playground.ts`.

`scripts/prepare_credentials.py` copies the selected originals from the owner's Completions folder and renders WebP previews using Pillow and pypdfium2. It is a local asset-preparation script, not a runtime dependency.

`src/motion.css` owns the two palettes and kinetic identity; `src/preferences.ts` owns saved choices; `src/scroll.ts` handles the gentler mouse-wheel steps. Reversible AOS-style effects use IntersectionObserver directly; no AOS dependency is required.

See `docs/CONTENT_SOURCES.md` for content provenance and `docs/VERIFICATION.md` for the local verification boundary.
