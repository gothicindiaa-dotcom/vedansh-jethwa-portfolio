# Project memory

## Product intent & audience

- Cinematic, game-menu-style personal portfolio for Vedansh Jethwa, video editor / content creator. Four screens (not long-scroll): INTRO, PROFIL, PROJECT, CONTACT PERSON via top pill tabs (fixed bottom tab bar on mobile). Audience: recruiters, clients, collaborators.
- Intro menu replaced: **PORTFOLIO / PROJECT / CONTACT** (START / OPTIONS / EXIT removed). Same transition as tab bar; PORTFOLIO → Profil. Plain text menu (no pills): small uppercase, letter-spaced, vertical stack, ">" arrow + soft glow on hover/focus; arrow-key + Enter nav; mobile: centered, 48px tap height, keyboard hint hidden.
- Self-hosted + embedded videos (showreel, reels, projects), photography gallery; no backend.

## Brand personality & voice

- Bold cinematic gamer/editor aesthetic; "game main menu" framing. Uppercase condensed letter-spaced headings; game-menu copy ("EVERY FRAME HAS A PULSE"). Words "Options", "Sound", "Music" banned from UI.

## Visual design & UX direction

- Background black → deep navy radial glow (#000 → #021a30 → #0b3a63), film grain, ember particles. **Theme, background, fonts locked — user forbids changes.**
- Accents: crimson #B3122B, light-blue pill/CTA #BFDFFF, white; silver-gradient condensed display headings (Anton/Bebas Neue), body Montserrat.
- **Settings system fully removed** (per user): no Options modal, SettingsContext, localStorage settings, settings script in index.html, data-* attributes, or Web Audio / `<audio>` / music / SFX code. Glass styles written unconditionally (no attribute gates); particles/glow orbs always on; animations always on (only `prefers-reduced-motion` respected); showreel autoplays muted in view; root font-size 16px.
- Photography gallery: CSS columns masonry — 2 cols mobile / 3 @768px / 4 @1280px, 8px gap, radius 14px, natural aspect ratios; hover zoom 1.04 + light overlay, touch press-scale 0.98, staggered IntersectionObserver fade-in (reduced-motion respected); first 12 then LOAD MORE glass button (+12). Alt "Photography by Vedansh Jethwa, photo N"; load failures → dark glass tile with photo icon; `loading="lazy"` + `decoding="async"` except first 4.
- PHOTO filter: "PHOTOGRAPHY" heading + count, tagline, 4 collage cards (16/9) then masonry. ALL filter keeps everything + trailing "VIEW ALL PHOTOS" card → PHOTO. "XX WORKS / 2025" counter shows real total and updates per filter.
- Photo lightbox: contain fit, counter "03 / 24", PREV/NEXT within filter, pinch/double-tap zoom mobile, click-zoom + drag-pan desktop, swipe nav, swipe-down/ESC close, arrow keys, preloading, captions in info panel only.
- Project categories: chips ALL / REELS / VIDEO / PHOTO ("YOUTUBE" removed; "YouTube" banished from labels/chips/subtitles, kept in Experience text). Category = `reels | video | photo`; landscape video → `video`, portrait → `reels`.
- VIDEO cards: 16/9, span 2 columns mobile + desktop, centered play icon, title bottom-left over dark bottom gradient, duration badge if present. REELS: 3/4 portrait, 1 column, play icon. 8px gap.
- Lightbox video sources: `local` (mp4 in /public/videos), `url`, `youtube` (youtube-nocookie, playsinline=1&rel=0&modestbranding=1), `vimeo`, plus Google Drive (`/file/d/ID/preview` iframe) and direct .mp4. Iframe/video loads only on open, paused + unloaded on close; YouTube thumbs maxresdefault → hqdefault fallback; Drive without thumb → dark glass tile.
- Intro background video: muted seamless loop, robust play() retry chain, poster as first frame, paused when Intro not visible; `prefers-reduced-motion` shows poster only. Dark overlay + blue gradient.
- Mobile (<768px): 72px solid-gradient header, content 88px from top, `padding-bottom: 120px` (nothing behind tab bar), 20px side padding, body 15px/1.6, 100dvh, `-webkit-backdrop-filter`, no horizontal scroll at 360/390/430. Profil caption removed from DOM. Page counter "01 / 04" removed; footer row keeps left label + line + right text (line hidden on mobile).
- Skill tiles: 6 apps; 48px mobile / 52px desktop, radius 12px, 1px rgba(255,255,255,0.25) border hugging logo (gap 0–2px), object-fit contain, no extra ring. Filmora now uses `/public/images/icons/filmora-v2.png` (cache-busting rename; old file deleted). Photoshop "Ps" fallback tile (bg #001E36, #31A8FF) still in use — icon file missing.
- Contact social rows: 4 rows in order — Instagram (@rukute.111), X (@vedansh574), Discord ("Join my Discord server"), WhatsApp ("Chat on WhatsApp") with exact URLs in content.ts. Whole row is a real `<a>` (target="_blank", rel="noopener noreferrer"), no onClick/window.open/overlay; 52px tall rows, 15px name + 13px gray second line, external-link arrow right, 36px round glass icon buttons (react-icons/fa6; WhatsApp tinted #25D366); `-webkit-tap-highlight-color` transparent; no square-bracket placeholder text anywhere; old copy-to-clipboard Discord fallback removed.
- Accessibility: keyboard nav, semantic HTML, alt text, SEO meta, `prefers-reduced-motion`, lazy media.

## Decisions, constraints & rationale

- Stack: React + Vite + TS + Tailwind; approved extras framer-motion + react-icons (social brand icons); lucide-react otherwise; `@/` alias per `.bolt/prompt`.
- Single content source `src/data/content.ts`; socials keyed `instagram`/`x`/`discord`/`whatsapp`; no hard-coded text in components; no square-bracket placeholders shown.
- content.ts schema: `{ id, title, category, type, source, src, thumbnail, orientation, duration? }`. Comment above projects array: "To add a video: 1) upload to YouTube (unlisted) or Google Drive (anyone with the link), 2) paste link in src, 3) set category: 'video'." /shorts/ links become category `reels`, portrait. Optional `src/data/photos.ts` captions (filename → {title, client, year}); photos sorted by filename; collages collage-01…04.
- Reusable `<VideoPlayer />` / `<VideoLightbox />`; photos reuse lightbox design.
- Image assets under `/images/*` mostly absent; safe fallbacks — never fake/redraw logos.
- Hard rules: change only requested items; never alter background/colors/fonts; never break navigation, video playback, lightbox, keyboard control, animations. ErrorBoundary safety net mandatory — failures show "Something went wrong" + Reload, never a blank screen. (Prior modal crash root cause: un-imported refs/crash + iOS backdrop-filter broke position:fixed — modal no longer exists, but lesson stands.)
- Prior session fixed broken syntax in `photos.ts` (missing quotes/braces).

## Open questions & assumptions

- Video entries added earlier had placeholder titles/links inside brackets and were skipped per rule — real video links still pending.
- Photos/collages not yet in `/src/assets/photography/` — gallery renders empty; counters and "VIEW ALL PHOTOS" depend on real totals.
- `/images/icons/photoshop.png` still missing — fallback tile in use.
- Prior Options-removal pass was build/lint-verified but visual click-through at 390×844 and 1366×768 (intro menu routing, no blank screens, social links, Filmora tile, lightbox playback) still pending user confirmation.