# Project memory

## Product intent & audience

- Cinematic, game-menu-style personal portfolio for Vedansh Jethwa, video editor / content creator. Four screens (not long-scroll): INTRO, PROFIL, PROJECT, CONTACT via top pill tabs (fixed bottom tab bar on mobile). Audience: recruiters, clients, collaborators.
- Intro menu: **PORTFOLIO / PROJECT / CONTACT** plain text (no pills), small uppercase letter-spaced vertical stack, ">" arrow + soft glow on hover/focus; arrow-key + Enter nav; mobile: centered, 48px tap height, keyboard hint hidden.
- Self-hosted + embedded videos (showreel, reels, projects), photography gallery; no backend.

## Brand personality & voice

- Bold cinematic gamer/editor aesthetic; "game main menu" framing. Uppercase condensed letter-spaced headings; game-menu copy ("EVERY FRAME HAS A PULSE"). "Options", "Sound", "Music" banned from UI; "YouTube" banned from labels/chips/subtitles (kept in Experience text).

## Visual design & UX direction

- Background black → deep navy radial glow (#000 → #021a30 → #0b3a63), film grain, ember particles. **Theme, background, fonts locked — user forbids changes.**
- Accents: crimson #B3122B, light-blue pill/CTA #BFDFFF, white; silver-gradient condensed display headings (Anton/Bebas Neue), body Montserrat; small labels use monospace.
- **Settings system fully removed**: no Options modal, SettingsContext, localStorage settings, Web Audio code. Glass styles unconditional; particles/glow/animations always on (only `prefers-reduced-motion` respected); showreel autoplays muted in view; root font-size 16px.
- **Intro desktop hero (latest additions):** top-right "VISUAL STORYTELLER · JETHWA" label beside existing white dot — monospace 11px, letter-spacing 0.2em, rgba(255,255,255,0.55), 12px gap, absolute, right edge aligned to page padding (20/64px), vertically centered with logo, intro-only so it never collides with other pages' top nav pill. Left vertical rail (hidden on phones): "INDEPENDENT VISUAL ARCHIVE" / "SCROLL / SELECT", two lines side by side 14px gap, monospace 10px, letter-spacing 0.25em, rgba(255,255,255,0.45), `writing-mode: vertical-rl` + rotate(180deg) (reads bottom-to-top), absolute left 28px, top 50%, pointer-events none. Labels stored in editable content fields.
- **Intro hero (mobile) unchanged by desktop additions:** feathered PNG `/public/images/workspace-hero-v2.png` only hero image; one column, shared 20px left edge; image directly under logo row, 16px gap, width 100% (max 440px); dual-gradient mask on hero `<img>` only (`mask-composite: intersect`), no border/shadow. "PORTFOLIO" + "2025" one inline flex row, baseline aligned, gap 12px; PORTFOLIO `clamp(3rem, 15vw, 4.6rem)` fits one line at 360px. All new desktop styling scoped to ≥640px; phone media rules untouched.
- **Hero menu spacing (latest):** each menu item min-height 36px, padding 6px 0, 4px gap between items (~40px/row); About Me paragraph → menu gap ~32px; whole hero fits one screen at 1366×768 without scrolling. Arrow, letter-spacing, fonts, colors, keyboard nav, tap targets unchanged.
- Profil portrait: plain `<img>` `/images/me-night.png`, soft blue radial glow behind only; fade-in on viewport entry; no mask/border/frame/shadow.
- Contact circle photo: `/images/me-lifestyle.jpg` (JPG), cropped from BOTTOM (`object-position: 50% 100%`), square container aspect-ratio 1/1, radius 50%, overflow hidden, thin glowing ring; 240px desktop, mobile 64vw capped 280px, centered; 40px above, 28px below.
- Social link cards: icon + platform name only, external-link arrow; 72px height, full width phone / max-width 520px laptop; whole card real `<a target="_blank" rel="noopener noreferrer">`; hrefs in one editable array (Instagram, X, Discord, WhatsApp order). "THANK YOU" uses clamp() to fit one screen width on phone.
- **Responsive system: clamp() for fonts/paddings/gaps; content padding 20/32/64px (phone/tablet/laptop), max width 1200px centered; no horizontal scroll; images max-width 100%. Bottom nav: last section of every page gets `padding-bottom: calc(120px + env(safe-area-inset-bottom))`.**
- Project grid: 2 cols phone, 3 tablet, 3–4 laptop; gap 12px phone / 20px larger. Reel cards aspect-ratio 3/4; lone last card spans full row; wide video spans all columns. Glass label bottom-left; play button 34px phone / 44px larger.
- Photography gallery: CSS columns masonry 2/3/4 cols (768/1280px), 8px gap, radius 14px; hover zoom 1.04, staggered fade-in; LOAD MORE (+12); failed loads → dark glass tile. PHOTO filter: heading + count + tagline + 4 collage cards then masonry; counter uses real totals.
- Photo lightbox: contain fit, counter, PREV/NEXT within filter, pinch/double-tap zoom, swipe nav + swipe-down/ESC close, arrow keys, preloading.
- Project categories: chips ALL / REELS / VIDEO / PHOTO; landscape video → `video`, portrait → `reels`. VIDEO 16/9 spanning 2 cols; REELS 3/4 single col; title over dark gradient, duration badge.
- Lightbox video sources: `local`, `url`, `youtube` (youtube-nocookie), `vimeo`, Google Drive /file/d/ID/preview, direct .mp4; loads only on open, unloaded on close.
- Mobile (<768px): 72px solid-gradient header, content 88px from top, side padding 20px, body 15px/1.6, 100dvh, `-webkit-backdrop-filter`, no horizontal scroll at 360/390/430.
- Skill tiles: 6 apps; 48px mobile / 52px desktop, radius 12px, 1px rgba(255,255,255,0.25) border, object-fit contain. Filmora uses `/images/icons/filmora-v2.png`; Photoshop "Ps" fallback tile.
- Accessibility: keyboard nav, semantic HTML, alt text, SEO meta, `prefers-reduced-motion`, lazy media.

## Decisions, constraints & rationale

- Stack: React + Vite + TS + Tailwind; approved extras framer-motion + react-icons; lucide-react otherwise; `@/` alias per `.bolt/prompt`.
- Single content source `src/data/content.ts`; socials keyed `instagram`/`x`/`discord`/`whatsapp`; no hard-coded text in components — new hero labels added to content source (repurposed existing archive-label fields for vertical copy). Schema: `{ id, title, category, type, source, src, thumbnail, orientation, duration? }`; documented upload-and-paste-link workflow; `/shorts/` links become `reels`. Optional `src/data/photos.ts` captions; photos sorted by filename; collages collage-01…04.
- Reusable `<VideoPlayer />` / `<VideoLightbox />`; photos reuse lightbox design; `SafeImage` for fallbacks; framer-motion images via `motion.img`.
- Image assets under `/images/*` mostly absent; safe fallbacks — never fake/redraw logos. Bolt attachments sometimes fail to land on disk; **verify file existence and loadability before wiring** (user mandates: save/confirm new images first, then delete old files).
- Hard rules: change only requested items; never alter background/colors/fonts; never break navigation, video playback, lightbox, keyboard control, animations. ErrorBoundary mandatory — never a blank screen. Responsive correctness across laptop/tablet/phone is explicit on every change; user verifies at 390/768/1440px; current test targets: 1366/1024/820 (hero label, vertical rail, menu density, overlap checks) and 390 (must remain unchanged).
- Latest session (completed): top-right hero label, left vertical archive text, tighter intro menu spacing (36px rows / 4px gaps / 32px about→menu gap); desktop styling scoped ≥640px; typecheck + production build pass. User notified no live screenshots were possible — viewport checks pending on user side.

## Open questions & assumptions

- `/public/images/me-lifestyle.jpg` — wired everywhere in content.ts and Contact; verify on disk if placeholder appears.
- `/public/images/workspace-hero-v2.png` — feathered hero; old workspace files deleted; verify presence if hero shows fallback.
- `/images/me-night.png` still missing — Profil portrait renders empty until file dropped into `/public/images/`.
- `/images/icons/photoshop.png` still missing — fallback tile in use.
- Video entries with placeholder titles/links inside brackets were skipped — real video links still pending from …