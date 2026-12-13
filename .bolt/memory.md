# Project memory

## Product intent & audience

- Cinematic, game-menu-style personal portfolio for Vedansh Jethwa, video editor / content creator. Four screens (not long-scroll): INTRO, PROFIL, PROJECT, CONTACT via top pill tabs (fixed bottom tab bar on mobile). Audience: recruiters, clients, collaborators.
- Intro menu: **PORTFOLIO / PROJECT / CONTACT** plain text (no pills), small uppercase letter-spaced vertical stack, ">" arrow + soft glow on hover/focus; arrow-key + Enter nav; mobile: centered, 48px tap height, keyboard hint hidden.
- Self-hosted + embedded videos (showreel, reels, projects), photography gallery; no backend.

## Brand personality & voice

- Bold cinematic gamer/editor aesthetic; "game main menu" framing. Uppercase condensed letter-spaced headings; game-menu copy ("EVERY FRAME HAS A PULSE"). "Options", "Sound", "Music" banned from UI; "YouTube" banned from labels/chips/subtitles (kept in Experience text).

## Visual design & UX direction

- **Background (current sanctioned spec):** very dark charcoal-blue base (~#080d12 → #0f1b23), lighter center, darker corners; soft blurred dark green-teal radial glow center-right; gentle teal lower-center glow ~rgba(40,90,95,0.18); film grain (inline SVG feTurbulence, opacity ~0.07, mix-blend overlay); vignette radial-gradient; fixed layers `inset:0; pointer-events:none; z-index:-1`. Version 11's right-side blue glow restored across all 4 pages via final CSS-only override (no structural/content changes).
- **Flower video background (Versions 10–15) restoration requested:** video file + player code not present in current project; version history inaccessible — no substitution made, site unchanged. Pending user restoring version history or supplying the original flower video, to be applied as full-screen background on all pages.
- Accents: crimson #B3122B, light-blue pill/CTA #BFDFFF, white; silver-gradient condensed display headings (Anton/Bebas Neue), body Montserrat; small labels monospace.
- Settings system fully removed: no Options modal, SettingsContext, localStorage settings, Web Audio. Glass styles unconditional; animations always on (only `prefers-reduced-motion` respected); showreel autoplays muted in view; root font-size 16px.
- **Intro desktop hero:** top-right "VISUAL STORYTELLER · JETHWA" label beside white dot — monospace 11px, letter-spacing 0.2em, rgba(255,255,255,0.55), intro-only. Left vertical rail (hidden on phones): "INDEPENDENT VISUAL ARCHIVE" / "SCROLL / SELECT", monospace 10px, letter-spacing 0.25em, `writing-mode: vertical-rl` + rotate(180deg), left 28px, top 50%. Labels live in editable content fields.
- Intro hero mobile: feathered PNG `/public/images/workspace-hero-v2.png` sole hero image; one column, shared 20px left edge; image under logo row, 16px gap, width 100% (max 440px); dual-gradient mask on hero `<img>` only (`mask-composite: intersect`). "PORTFOLIO" + "2025" one inline flex row, gap 12px; PORTFOLIO `clamp(3rem, 15vw, 4.6rem)`. Desktop additions scoped ≥640px.
- Hero menu spacing: items min-height 36px, padding 6px 0, 4px gaps; About→menu gap ~32px; hero fits one screen at 1366×768.
- Profil portrait: plain `<img>` `/images/me-night.png`, soft blue radial glow behind only; fade-in on viewport entry; no mask/border/shadow.
- Contact circle photo: `/images/me-lifestyle.jpg`, cropped from bottom, square 1/1, radius 50%, thin glowing ring; 240px desktop, mobile 64vw capped 280px, centered.
- Social link cards: icon + platform + external arrow; 72px height, full width phone / 520px laptop; whole card real `<a target="_blank" rel="noopener noreferrer">`; hrefs in one editable array (Instagram, X, Discord, WhatsApp order). "THANK YOU" uses clamp() to fit one phone screen.
- Responsive: clamp() fonts/paddings/gaps; content padding 20/32/64px, max width 1200px centered; no horizontal scroll; images max-width 100%. Bottom nav: last section `padding-bottom: calc(120px + env(safe-area-inset-bottom))`.
- Project grid: 2 cols phone, 3 tablet, 3–4 laptop; gap 12/20px. Reel cards 3/4; lone last card spans row; wide video spans all. Glass label bottom-left; play button 34/44px.
- Photography: CSS columns masonry 2/3/4 cols (768/1280px), 8px gap, radius 14px; hover zoom 1.04, staggered fade-in; LOAD MORE (+12); failed loads → dark glass tile. PHOTO filter: heading + count + tagline + 4 collage cards then masonry.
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
- Image assets under `/images/*` mostly absent; safe fallbacks — never fake/redraw logos. Verify file existence before wiring (user mandates: save/confirm new images first, then delete old files).
- Hard rules: change only requested items; fonts/colors may not change except the sanctioned background spec; never break navigation, video playback, lightbox, keyboard control, animations. ErrorBoundary mandatory — never blank screens. Responsive correctness on every change; user verifies at 390/768/1440px (background work targets 390/820/1440; mobile intro otherwise unchanged).
- Prefer CSS-only overrides for background tweaks to avoid touching structure. Flower video background must be the exact original asset + code — no substitutes.

## Open questions & assumptions

- Flower video background restore (V10–15) pending: user to restore from version history or provide the original video file; then apply as full-screen background on all pages with zero other changes.
- `/public/images/me-lifestyle.jpg` — wired in content.ts and Contact; verify on disk if placeholder appears.
- `/public/images/workspace-hero-v2.png` — feathered hero; old workspace files deleted; verify if hero shows fallback.
- `/images/me-night.png` still missing — Profil portrait renders empty until dropped into `/public/images/`.
- `/images/icons/photoshop.png` still missing — fallback tile in use.
- Video entries with placeholder titles/links inside brackets skipped — real links pending from user.
- V11 blue glow + current background spec need user visual confirmation at 390/820/1440px on all 4 pages.