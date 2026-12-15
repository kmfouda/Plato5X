# Plato5X

Cinematic, film-driven marketing website for Plato5X — a patent-pending, closed-loop 5 MW modular power, cooling, water, and carbon-capture infrastructure plant for AI data centers by Integrated Energy Concepts Engineering, P.C. (DBA Energy Concepts).

## Run & Operate

- `pnpm --filter @workspace/plato5x run dev` — run the Plato5X web app via the managed `artifacts/plato5x: web` workflow
- `pnpm run typecheck` — full typecheck across all packages
- `PORT=22056 BASE_PATH=/ pnpm --filter @workspace/plato5x run build` — production build for Plato5X

## Stack

- React 19, Vite 7, Tailwind CSS v4, TypeScript 5.9, `wouter`, `lucide-react`
- Fonts: Cabinet Grotesk (Fontshare), Inter Tight, IBM Plex Mono, Audiowide (logo)
- Media pipeline: High-tier 1080p AI-generated 8-second clips (16:9 desktop + 9:16 mobile) encoded with `ffmpeg` to seek-optimized H.264 MP4 + VP9 WebM (~2.5–4 MB each) with matching first-frame JPG posters

## Where things live

- `artifacts/plato5x/src/pages/Home.tsx` — cinematic film-driven landing page (hero, spec marquee, 6 scroll-driven chapters, comparison table, 6 developer-benefit cards, deployment modes, footer)
- `artifacts/plato5x/src/components/FilmChapter.tsx` — pinned full-screen scroll-scrubbing chapter component (desktop scrub / mobile viewport autoplay, lazy-load + preload-next, `prefers-reduced-motion` poster mode)
- `artifacts/plato5x/src/components/BriefingModal.tsx` — "Request a briefing" modal (`mailto:info@nrg-concepts.com` with success state)
- `artifacts/plato5x/src/content.ts` — single source of truth for Plato5X brand data, chapters, metrics, comparison, benefits, and contact info
- `artifacts/plato5x/src/Logo.tsx` — Audiowide loop logo (`PLAT` + 5-segment ring + `5X`)
- `artifacts/plato5x/src/legacy/LegacyBlueprintPage.tsx` — preserved original SVG blueprint design accessible at `/blueprint`
- `artifacts/plato5x/public/film/` — compressed 16:9 and 9:16 MP4, WebM, and poster JPG assets for all 6 beats

## Architecture decisions

- **Seek-optimized encoding**: All 12 web video clips are encoded with frequent keyframes (`-g 12` for H.264 MP4, `-g 15` for VP9 WebM) and `-movflags +faststart` so desktop scroll-scrubbing (`scroll -> video.currentTime`) seeks smoothly without frame stalls.
- **Lazy loading & next-clip preload**: Only the active chapter and the immediate next chapter preload (`preload="auto"`), while distant chapters remain unmounted/lazy until approached.
- **Preserved legacy blueprint edition**: The previous Replit-created SVG blueprint site is preserved cleanly in `src/legacy/` with scoped CSS and lazy-loaded at `/blueprint` so it adds zero CSS or JS overhead to the main film landing page.
- **Raw media excluded from Git**: Uncompressed source stills and raw generated masters in `attached_assets/generated_images/` and `attached_assets/generated_videos/` are ignored via `.gitignore` and `.replitignore`.
