# Project memory

## Product intent & audience

- Cinematic, game-menu-style personal portfolio for Vedansh Jethwa, video editor / content creator. Four screens (not long-scroll): INTRO, PROFIL, PROJECT, CONTACT via top pill tabs (fixed bottom tab bar on mobile). Audience: recruiters, clients, collaborators.
- Intro menu: **PORTFOLIO / PROJECT / CONTACT** plain text (no pills), small uppercase letter-spaced vertical stack, ">" arrow + soft glow on hover/focus; arrow-key + Enter nav; mobile: centered, 48px tap height, keyboard hint hidden.
- Self-hosted + embedded videos (showreel, reels, projects), photography gallery; no backend.

## Brand personality & voice

- Bold cinematic gamer/editor aesthetic; "game main menu" framing. Uppercase condensed letter-spaced headings; game-menu copy ("EVERY FRAME HAS A PULSE"). "Options", "Sound", "Music" banned from UI; "YouTube" banned from labels/chips/subtitles (kept in Experience text).

## Visual design & UX direction

- **Background changed by explicit user request (overriding the earlier "background locked" rule): new site-wide background spec —**
  - Very dark charcoal-blue base, almost black (~#080d12 → #0f1b23), lighter center, darker corners.
  - Large soft blurred dark green-teal radial glow center-right; gentle teal lower-center glow ~rgba(40,90,95,0.18).
  - Film grain: inline SVG feTurbulence data URI, opacity ~0.07, mix-blend-mode overlay.
  - Vignette: radial-gradient(ellipse at center, transparent 55%, rgba(0,0,0,0.6) 100%).
  - Implemented as fixed layers (`position: fixed; inset: 0; pointer-events: none; z-index: -1`): base gradient → radial glows (blur, no images) → grain → vignette.
  - **Old background and star dot particles removed entirely.** Header strip, glass cards, pills, nav unchanged and must stay readable; content stays above layers and clickable.
  - Verification pending at 390/820/1440px across all 4 pages.
- Accents: crimson #B3122B, light-blue pill/CTA #BFDFFF, white; silver-gradient condensed display headings (Anton/Bebas Neue), body Montserrat; small labels monospace.
- **Settings system fully removed**: no Options modal, SettingsContext, localStorage settings, Web Audio code. Glass styles unconditional; animations always on (only `prefers-reduced-motion` respected); showreel autoplays muted in view; root font-size 16px.
- **Intro desktop hero:** top-right "VISUAL STORYTELLER · JETHWA" label beside white dot — monospace 11px, letter-spacing 0.2em, rgba(255,255,255,0.55), 12px gap, absolute, right-aligned to page padding, intro-only. Left vertical rail (hidden on phones): "INDEPENDENT VISUAL ARCHIVE" / "SCROLL / SELECT", monospace 10px, letter-spacing 0.25em, `writing-mode: vertical-rl` + rotate(180deg), absolute left 28px, top 50%, pointer-events none. Labels in editable content fields.
- Intro hero mobile: feathered PNG `/public/images/workspace-hero-v2.png` sole hero image; one column, shared 20px left edge; image under logo row, 16px gap, width 100% (max 440px); dual-gradient mask on hero `<img>` only (`mask-composite: intersect`), no border/shadow. "PORTFOLIO" + "2025" one inline flex row, baseline aligned, gap 12px; PORTFOLIO `clamp(3rem, 15vw, 4.6rem)`. Desktop additions scoped ≥640px.
- Hero menu spacing: items min-height 36px, padding 6px 0, 4px gaps (~40px/row); About→menu gap ~32px; hero fits one screen at 1366×768.
- Profil portrait: plain `<img>` `/images/me-night.png`, soft blue radial glow behind only; fade-in on viewport entry; no mask/border/frame/shadow.
- Contact circle photo: `/images/me-lifestyle.jpg`, cropped from bottom (`object-position: 50% 100%`), square 1/1 container, radius 50%, overflow hidden, thin glowing ring; 240px desktop, mobile 64vw capped 280px, centered; 40px above, 28px below.
- Social link cards: icon + platform name + external arrow; 72px height, full width phone / max-width 520px laptop; whole card real `<a target="_blank" rel="noopener noreferrer">`; hrefs in one editable array (Instagram, X, Discord, WhatsApp order). "THANK YOU" uses clamp() for one-screen width on phone.
- Responsive: clamp() fonts/paddings/gaps; content padding 20/32/64px, max width 1200px centered; no horizontal scroll; images max-width 100%. Bottom nav: last section gets `padding-bottom: calc(120px + env(safe-area-inset-bottom))`.
- Project grid: 2 cols phone, 3 tablet, 3–4 laptop; gap 12/20px. Reel cards 3/4; lone last card spans row; wide video spans all. Glass label bottom-left; play button 34/44px.
- Photography: CSS columns masonry 2/3/4 cols (768/1280px), 8px gap, radius 14px; hover zoom 1.04, staggered fade-in; LOAD MORE (+12); failed loads → dark glass tile. PHOTO filter: heading + count + tagline + 4 collage cards then masonry; real totals.
- Lightbox: contain fit, counter, PREV/NEXT within filter, pinch/double-tap zoom, swipe nav + swipe-down/ESC close, arrow keys, preloading.
- Project categories: chips ALL / REELS / VIDEO / PHOTO; landscape → `video` (16/9, spans 2 cols), portrait → `reels` (3/4 single col); title over dark gradient, duration badge.
- Lightbox sources: `local`, `url`, `youtube` (youtube-nocookie), `vimeo`, Google Drive /file/d/ID/preview, direct .mp4; loads on open, unloaded on close.
- Mobile (<768px): 72px solid-gradient header, content 88px from top, 20px side padding, body 15px/1.6, 100dvh, `-webkit-backdrop-filter`, no horizontal scroll at 360/390/430.
- Skill tiles: 6 apps; 48/52px, radius 12px, 1px rgba(255,255,255,0.25) border, contain. Filmora `/images/icons/filmora-v2.png`; Photoshop "Ps" fallback tile.
- Accessibility: keyboard nav, semantic HTML, alt text, SEO meta, `prefers-reduced-motion`, lazy media.

## Decisions, constraints & rationale

- Stack: React + Vite + TS + Tailwind; approved extras framer-motion + react-icons; lucide-react otherwise; `@/` alias per `.bolt/prompt`.
- Single content source `src/data/content.ts`; socials keyed `instagram`/`x`/`discord`/`whatsapp`; no hard-coded text in components. Video schema `{ id, title, category, type, source, src, thumbnail, orientation, duration? }`; upload-and-paste-link workflow; `/shorts/` → `reels`. Optional `src/data/photos.ts` captions; photos sorted by filename; collages collage-01…04.
- Reusable `<VideoPlayer />` / `<VideoLightbox />`; photos reuse lightbox design; `SafeImage` for fallbacks; framer-motion via `motion.img`.
- Image assets under `/images/*` mostly absent; safe fallbacks — never fake/redraw logos. Verify file existence and loadability before wiring (user mandates: save/confirm new images first, then delete old files).
- Hard rules: change only requested items; **fonts/colors (non-background) may not change; the new charcoal-teal background spec above is the sanctioned exception to the old background lock**; never break navigation, video playback, lightbox, keyboard control, animations. ErrorBoundary mandatory — never blank screens. Responsive correctness on every change; user verifies at 390/768/1440px; current targets 390/820/1440 for the background swap (mobile intro must remain unchanged otherwise).
- Latest session: background replacement planned but **not yet implemented** (user was told to run it in Build mode). Old background + star dots to be removed; four fixed background layers added; layout/text/images/buttons/fonts/spacing/animations must stay untouched.

## Open questions & assumptions

- `/public/images/me-lifestyle.jpg` — wired in content.ts and Contact; verify on disk if placeholder appears.
- `/public/images/workspace-hero-v2.png` — feathered hero; old workspace files deleted; verify if hero shows fallback.
- `/images/me-night.png` still missing — Profil portrait renders empty until dropped into `/public/images/`.
- `/images/icons/photoshop.png` still missing — fallback tile in use.
- Video entries with placeholder titles/links inside brackets skipped — real links pending from user.
- Background swap pending implementation and user visual confirmation at 390/820/1440px on all 4 pages.