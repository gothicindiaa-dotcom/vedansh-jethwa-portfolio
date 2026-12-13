# Project memory

## Product intent & audience

- Cinematic, game-menu-style personal portfolio for Vedansh Jethwa, video editor / content creator. Four screens (not long-scroll): INTRO, PROFIL, PROJECT, CONTACT via top pill tabs (fixed bottom tab bar on mobile). Audience: recruiters, clients, collaborators.
- Intro menu: **PORTFOLIO / PROJECT / CONTACT** plain text (no pills), small uppercase letter-spaced vertical stack, ">" arrow + soft glow on hover/focus; arrow-key + Enter nav; mobile: centered, 48px tap height, keyboard hint hidden.
- Self-hosted + embedded videos (showreel, reels, projects), photography gallery; no backend.

## Brand personality & voice

- Bold cinematic gamer/editor aesthetic; "game main menu" framing. Uppercase condensed letter-spaced headings; game-menu copy ("EVERY FRAME HAS A PULSE"). "Options", "Sound", "Music" banned from UI; "YouTube" banned from labels/chips/subtitles (kept in Experience text).

## Visual design & UX direction

- **Background (current sanctioned spec, latest):** uniform near-black base ~#04060a across full width/height on all 4 pages, implemented as a final CSS-only override; fixed layer `position:fixed; inset:0; pointer-events:none; z-index:-1`. Subtle dark dot/grid texture kept; very faint dark red/maroon bottom-left glow ~rgba(120,20,40,0.10). **All blue glows/gradients removed** (including the prior V11 right-side blue glow, teal center glows, vignette removed or replaced by this spec). Small bright white dots removed. Film grain inline SVG feTurbulence previously used; keep only if part of current override.
- Accents: crimson #B3122B, light-blue pill/CTA #BFDFFF, white; silver-gradient condensed display headings (Anton/Bebas Neue), body Montserrat; small labels monospace.
- **Settings system fully removed**: no Options modal, SettingsContext, localStorage settings, Web Audio. Glass styles unconditional; animations always on (only `prefers-reduced-motion` respected); showreel autoplays muted in view; root font-size 16px.
- **Intro desktop hero:** top-right "VISUAL STORYTELLER · JETHWA" monospace 11px label, letter-spacing 0.2em, rgba(255,255,255,0.55), intro-only. Left vertical rail (hidden on phones): "INDEPENDENT VISUAL ARCHIVE" / "SCROLL / SELECT", monospace 10px, `writing-mode: vertical-rl` + rotate(180deg), left 28px. Labels in editable content fields.
- Intro hero mobile: feathered PNG `/public/images/workspace-hero-v2.png` sole hero image; one column, 20px shared left edge; dual-gradient mask on hero `<img>` only; "PORTFOLIO" + "2025" one inline row, `clamp(3rem,15vw,4.6rem)`. Desktop additions scoped ≥640px.
- Hero menu spacing: items min-height 36px, ~40px/row; About→menu gap ~32px; hero fits one screen at 1366×768.
- Profil portrait: plain `<img>` `/images/me-night.png`, no mask/border/frame; fade-in on viewport entry. Contact circle photo `/images/me-lifestyle.jpg`, `object-position: 50% 100%`, radius 50%, glowing ring; 240px desktop, mobile 64vw capped 280px.
- Social link cards: whole card real `<a target="_blank" rel="noopener noreferrer">`, 72px height, hrefs in one editable array (Instagram, X, Discord, WhatsApp). "THANK YOU" clamp()-fitted.
- Responsive: clamp() fonts/paddings; content padding 20/32/64px, max 1200px; no horizontal scroll at 360/390/430. Bottom nav: last section `padding-bottom: calc(120px + env(safe-area-inset-bottom))`.
- Project grid: 2 cols phone, 3 tablet, 3–4 laptop; gap 12/20px. Reel cards 3/4; wide video spans all; glass labels; play button 34/44px. Chips ALL / REELS / VIDEO / PHOTO; landscape → `video` (16/9 spans 2), portrait → `reels`.
- Photography: CSS columns masonry 2/3/4 cols (768/1280px), 8px gap, radius 14px; hover zoom 1.04, staggered fade-in; LOAD MORE (+12); failed loads → dark glass tile. PHOTO filter: heading + count + tagline + 4 collage cards then masonry.
- Lightbox: contain fit, counter, PREV/NEXT within filter, pinch/double-tap zoom, swipe nav + swipe-down/ESC close, arrow keys, preloading; sources `local`, `url`, `youtube` (youtube-nocookie), `vimeo`, Drive /file/d/ID/preview, direct .mp4.
- Mobile (<768px): 72px solid-gradient header, content 88px from top, 20px side padding, body 15px/1.6, 100dvh, `-webkit-backdrop-filter`.
- Skill tiles: 6 apps; 48/52px, radius 12px, 1px rgba(255,255,255,0.25) border, contain. Filmora `/images/icons/filmora-v2.png`; Photoshop "Ps" fallback tile.
- Accessibility: keyboard nav, semantic HTML, alt text, SEO meta, `prefers-reduced-motion`, lazy media.

## Decisions, constraints & rationale

- Stack: React + Vite + TS + Tailwind; approved extras framer-motion + react-icons; lucide-react otherwise; `@/` alias per `.bolt/prompt`.
- Single content source `src/data/content.ts`; socials keyed `instagram`/`x`/`discord`/`whatsapp`; no hard-coded text in components. Video schema `{ id, title, category, type, source, src, thumbnail, orientation, duration? }`; `/shorts/` → `reels`. Optional `src/data/photos.ts` captions; photos sorted by filename; collages collage-01…04.
- Reusable `<VideoPlayer />` / `<VideoLightbox />`; `SafeImage` for fallbacks; framer-motion via `motion.img`.
- Image assets under `/images/*` mostly absent; safe fallbacks — never fake/redraw logos. Verify file existence before wiring (save/confirm new images first, then delete old).
- Hard rules: change only requested items; fonts/colors may not change except the sanctioned background spec; never break navigation, video playback, lightbox, keyboard control, animations. ErrorBoundary mandatory — never blank screens. Responsive correctness on every change; user verifies at 390/768/1440px (background work targets 390/820/1440).
- Background changes must be CSS-only overrides (avoid structural edits); blue glow in the laptop/PC image is part of the image — never touch in-image lighting. Glass/pills/nav must stay readable on the darker background; content stays above background and clickable.

## Open questions & assumptions

- `/public/images/me-lifestyle.jpg` — wired in content.ts and Contact; verify on disk if placeholder appears.
- `/public/images/workspace-hero-v2.png` — feathered hero; old workspace files deleted; verify if hero shows fallback.
- `/images/me-night.png` still missing — Profil portrait renders empty until added to `/public/images/`.
- `/images/icons/photoshop.png` still missing — fallback tile in use.
- Video entries with placeholder titles/links in brackets skipped — real links pending from user.
- Latest background change (uniform near-black, all blue removed) needs user visual confirmation at 390/820/1440px on all 4 pages; typecheck + production build pass, browser check pending.