# Project memory

## Product intent & audience

- Cinematic, game-menu-style personal portfolio for Vedansh Jethwa, video editor / content creator. Four screens (not long-scroll): INTRO, PROFIL, PROJECT, CONTACT via top pill tabs (fixed bottom tab bar on mobile). Audience: recruiters, clients, collaborators.
- Intro menu: **PORTFOLIO / PROJECT / CONTACT** plain text (no pills): small uppercase, letter-spaced, vertical stack, ">" arrow + soft glow on hover/focus; arrow-key + Enter nav; mobile: centered, 48px tap height, keyboard hint hidden.
- Self-hosted + embedded videos (showreel, reels, projects), photography gallery; no backend.

## Brand personality & voice

- Bold cinematic gamer/editor aesthetic; "game main menu" framing. Uppercase condensed letter-spaced headings; game-menu copy ("EVERY FRAME HAS A PULSE"). "Options", "Sound", "Music" banned from UI; "YouTube" banned from labels/chips/subtitles (kept in Experience text).

## Visual design & UX direction

- Background black → deep navy radial glow (#000 → #021a30 → #0b3a63), film grain, ember particles. **Theme, background, fonts locked — user forbids changes.**
- Accents: crimson #B3122B, light-blue pill/CTA #BFDFFF, white; silver-gradient condensed display headings (Anton/Bebas Neue), body Montserrat.
- **Settings system fully removed**: no Options modal, SettingsContext, localStorage settings, Web Audio / audio code. Glass styles unconditional; particles/glow always on; animations always on (only `prefers-reduced-motion` respected); showreel autoplays muted in view; root font-size 16px.
- Intro hero workspace image: CSS radial-gradient mask (`closest-side, #000 55%, transparent 100%` with `-webkit-` prefix, on wrapper + img) so it fades smoothly into the dark background — no hard edges, wooden table fully faded; centered, `min(100%, 560px)`, object-fit contain, full monitor + laptop visible at all breakpoints, reduced vertical whitespace on mobile. Intro background video: muted seamless loop, robust play() retry chain, poster as first frame, paused when Intro not visible.
- Profil portrait: plain `<img>` `/images/me-night.png`, soft blue radial glow behind only; fade-in on viewport entry; no mask/border/frame/shadow.
- **Contact photo: CIRCLE restored (latest) — clamp(220px, 70vw, 340px), aspect-ratio 1/1, border-radius 50%, overflow hidden, thin glowing ring; img object-fit cover, object-position center 72%; 28px margin below "CONTACT ME" heading; "VEDANSH JETHWA" below circle must not be overlapped.**
- Social link cards: icon + platform name only, vertically aligned with external-link arrow; equal height 72px, full width phone / max-width 520px laptop, centered; whole card a real `<a target="_blank" rel="noopener noreferrer">`; hrefs in one editable array (Instagram, X, Discord, WhatsApp order). "THANK YOU" uses clamp() to fit one screen width on phone.
- **Responsive system (latest): clamp() for font sizes/paddings/gaps; content padding 20/32/64px (phone/tablet/laptop), max content width 1200px centered; no horizontal scroll; all images max-width 100%. Implemented as a final responsive override block because the stylesheet had conflicting breakpoint rules. Bottom nav: last section of every page gets `padding-bottom: calc(120px + env(safe-area-inset-bottom))`.**
- Project grid: 2 cols phone, 3 tablet, 3–4 laptop; gap 12px phone / 20px larger. Reel cards uniform aspect-ratio 3/4, object-fit cover; lone last card spans full row; wide video card spans all columns. Compact glass label: padding 10px 12px, radius 14px, max-width calc(100% - 64px), bottom-left 10px offset; meta line clamp(8px, 2.2vw, 11px), title clamp(12px, 3.4vw, 16px) with 2-line line-clamp; play button 34px phone / 44px larger.
- Profil: single column phone, two columns laptop; skill icons evenly spaced, no overflow.
- Photography gallery: CSS columns masonry — 2/3/4 cols (768/1280px), 8px gap, radius 14px; hover zoom 1.04, staggered fade-in; LOAD MORE glass button (+12); failed loads → dark glass tile. PHOTO filter: heading + count + tagline + 4 collage cards then masonry; "XX WORKS / 2025" counter uses real totals.
- Photo lightbox: contain fit, counter, PREV/NEXT within filter, pinch/double-tap zoom, swipe nav + swipe-down/ESC close, arrow keys, preloading.
- Project categories: chips ALL / REELS / VIDEO / PHOTO; landscape video → `video`, portrait → `reels`. VIDEO cards 16/9 spanning 2 cols; REELS 3/4, 1 col; title over dark gradient, duration badge.
- Lightbox video sources: `local` (mp4 in /public/videos), `url`, `youtube` (youtube-nocookie), `vimeo`, Google Drive /file/d/ID/preview, direct .mp4; loads only on open, unloaded on close.
- Mobile (<768px): 72px solid-gradient header, content 88px from top, side padding 20px, body 15px/1.6, 100dvh, `-webkit-backdrop-filter`, no horizontal scroll at 360/390/430. Footer row keeps label + line + right text.
- Skill tiles: 6 apps; 48px mobile / 52px desktop, radius 12px, 1px rgba(255,255,255,0.25) border, object-fit contain. Filmora uses `/images/icons/filmora-v2.png`; Photoshop "Ps" fallback tile.
- Accessibility: keyboard nav, semantic HTML, alt text, SEO meta, `prefers-reduced-motion`, lazy media.

## Decisions, constraints & rationale

- Stack: React + Vite + TS + Tailwind; approved extras framer-motion + react-icons; lucide-react otherwise; `@/` alias per `.bolt/prompt`.
- Single content source `src/data/content.ts`; socials keyed `instagram`/`x`/`discord`/`whatsapp`; no hard-coded text in components. content.ts schema: `{ id, title, category, type, source, src, thumbnail, orientation, duration? }`; documented upload-and-paste-link workflow; `/shorts/` links become `reels`. Optional `src/data/photos.ts` captions; photos sorted by filename; collages collage-01…04.
- Reusable `<VideoPlayer />` / `<VideoLightbox />`; photos reuse lightbox design; `SafeImage` for fallbacks; framer-motion images via `motion.img`.
- Image assets under `/images/*` mostly absent; safe fallbacks — never fake/redraw logos. Bolt attachments sometimes fail to land on disk; verify file presence before wiring.
- Hard rules: change only requested items; never alter background/colors/fonts; never break navigation, video playback, lightbox, keyboard control, animations. ErrorBoundary mandatory — never a blank screen. Responsive correctness across laptop/tablet/phone is an explicit requirement on every change; user will verify at 390/768/1440px.
- Prior session fixed broken syntax in `photos.ts`. Latest session: comprehensive responsive sizing pass (hero mask, contact circle, grid, profil, socials, bottom-nav spacing); typecheck + production build pass.

## Open questions & assumptions

- `/images/me-night.png` still not on disk — Profil portrait renders empty until user drops the file into `/public/images/`.
- Video entries with placeholder titles/links inside brackets were skipped — real video links still pending.
- Photos/collages not yet in `/src/assets/photography/` — gallery renders empty; counters depend on real totals.
- `/images/icons/photoshop.png` still missing — fallback tile in use.
- **Latest responsive changes (circle contact photo, hero mask, compact card labels, grid columns, override block) passed typecheck + build but have NOT been visually verified at 390/768/1440px — no browser preview available; user click-through pending.**