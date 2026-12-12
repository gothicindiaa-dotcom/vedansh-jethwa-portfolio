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
- **Settings system fully removed**: no Options modal, SettingsContext, localStorage settings, Web Audio code. Glass styles unconditional; particles/glow/animations always on (only `prefers-reduced-motion` respected); showreel autoplays muted in view; root font-size 16px.
- **Intro mobile hero (latest, pending build):** new feathered PNG at `/public/images/workspace-hero-v2.png` is the ONLY hero image — all old workspace files and references deleted. Mobile: one column, shared 20px left edge; image directly under logo row, 16px gap, width 100% (max 440px), height auto, no max-height shrink. Edge-safety mask on hero `<img>` only: dual linear-gradient mask (horizontal fade 0–8% / 92–100%; bottom fade from 72%) with `mask-composite: intersect` / `-webkit-mask-composite: source-in`; no border/outline/shadow/background. Heading block `margin-top: -8px` under image. "PORTFOLIO" + "2025" in one inline flex row, baseline aligned, gap 12px, left-aligned (2025 not right-pushed); PORTFOLIO size `clamp(3rem, 15vw, 4.6rem)` to fit one line at 360px. Left-aligned kicker/heading/checkbox/tagline with gaps label 8px, heading 12px, checkbox 16px, tagline 16px, menu 28px. Desktop layout unchanged.
- Intro hero previously used a CSS radial-gradient mask approach — superseded by the v2 file + dual-gradient mask above.
- Profil portrait: plain `<img>` `/images/me-night.png`, soft blue radial glow behind only; fade-in on viewport entry; no mask/border/frame/shadow.
- **Contact circle photo (latest, pending build):** switch to river photo `/images/me-lifestyle.png`, cropped from BOTTOM (`position: absolute; inset: 0; object-fit: cover; object-position: 50% 100%`) so person, laptop and both bridges are visible — old zoomed face-crop (width 231% + negative offsets) removed, no zoom. Square container (aspect-ratio 1/1, border-radius 50%, overflow hidden), thin glowing ring kept. Size 240px desktop, mobile 64vw capped at 280px, centered; 40px margin above circle (never touches "CONTACT ME" heading), 28px below before name.
- Social link cards: icon + platform name only, external-link arrow; equal height 72px, full width phone / max-width 520px laptop, centered; whole card a real `<a target="_blank" rel="noopener noreferrer">`; hrefs in one editable array (Instagram, X, Discord, WhatsApp order). "THANK YOU" uses clamp() to fit one screen width on phone.
- **Responsive system: clamp() for fonts/paddings/gaps; content padding 20/32/64px (phone/tablet/laptop), max width 1200px centered; no horizontal scroll; images max-width 100%. Final responsive override block exists because stylesheet had conflicting breakpoint rules. Bottom nav: last section of every page gets `padding-bottom: calc(120px + env(safe-area-inset-bottom))`.**
- Project grid: 2 cols phone, 3 tablet, 3–4 laptop; gap 12px phone / 20px larger. Reel cards aspect-ratio 3/4, object-fit cover; lone last card spans full row; wide video spans all columns. Compact glass label: padding 10px 12px, radius 14px, max-width calc(100% - 64px), bottom-left 10px; meta clamp(8px, 2.2vw, 11px), title clamp(12px, 3.4vw, 16px) 2-line clamp; play button 34px phone / 44px larger.
- Profil: single column phone, two columns laptop; skill icons evenly spaced.
- Photography gallery: CSS columns masonry — 2/3/4 cols (768/1280px), 8px gap, radius 14px; hover zoom 1.04, staggered fade-in; LOAD MORE glass button (+12); failed loads → dark glass tile. PHOTO filter: heading + count + tagline + 4 collage cards then masonry; counter uses real totals.
- Photo lightbox: contain fit, counter, PREV/NEXT within filter, pinch/double-tap zoom, swipe nav + swipe-down/ESC close, arrow keys, preloading.
- Project categories: chips ALL / REELS / VIDEO / PHOTO; landscape video → `video`, portrait → `reels`. VIDEO 16/9 spanning 2 cols; REELS 3/4 single col; title over dark gradient, duration badge.
- Lightbox video sources: `local` (mp4 in /public/videos), `url`, `youtube` (youtube-nocookie), `vimeo`, Google Drive /file/d/ID/preview, direct .mp4; loads only on open, unloaded on close.
- Mobile (<768px): 72px solid-gradient header, content 88px from top, side padding 20px, body 15px/1.6, 100dvh, `-webkit-backdrop-filter`, no horizontal scroll at 360/390/430. Footer row keeps label + line + right text.
- Skill tiles: 6 apps; 48px mobile / 52px desktop, radius 12px, 1px rgba(255,255,255,0.25) border, object-fit contain. Filmora uses `/images/icons/filmora-v2.png`; Photoshop "Ps" fallback tile.
- Accessibility: keyboard nav, semantic HTML, alt text, SEO meta, `prefers-reduced-motion`, lazy media.

## Decisions, constraints & rationale

- Stack: React + Vite + TS + Tailwind; approved extras framer-motion + react-icons; lucide-react otherwise; `@/` alias per `.bolt/prompt`.
- Single content source `src/data/content.ts`; socials keyed `instagram`/`x`/`discord`/`whatsapp`; no hard-coded text in components. Schema: `{ id, title, category, type, source, src, thumbnail, orientation, duration? }`; documented upload-and-paste-link workflow; `/shorts/` links become `reels`. Optional `src/data/photos.ts` captions; photos sorted by filename; collages collage-01…04.
- Reusable `<VideoPlayer />` / `<VideoLightbox />`; photos reuse lightbox design; `SafeImage` for fallbacks; framer-motion images via `motion.img`.
- Image assets under `/images/*` mostly absent; safe fallbacks — never fake/redraw logos. Bolt attachments sometimes fail to land on disk; verify file presence before wiring.
- Hard rules: change only requested items; never alter background/colors/fonts; never break navigation, video playback, lightbox, keyboard control, animations. ErrorBoundary mandatory — never a blank screen. Responsive correctness across laptop/tablet/phone is explicit on every change; user verifies at 390/768/1440px (latest task added 360x740 / 390x844 / 430x932 test targets for Intro alignment + Contact circle).
- Latest session (plan approved, implementation pending): hero image swap to v2 file + Intro mobile alignment + Contact circle recrop. Previous sessions: fixed broken syntax in `photos.ts`; comprehensive responsive pass passed typecheck + build.

## Open questions & assumptions

- `/images/me-lifestyle.png` (river photo for Contact circle) not on disk — wired to that path; circle shows dark placeholder until user uploads it.
- `/images/me-night.png` still missing — Profil portrait renders empty until file dropped into `/public/images/`.
- `/images/icons/photoshop.png` still missing — fallback tile in use.
- `/public/images/workspace-hero-v2.png` must land on disk (user attached feathered PNG; verify presence — old workspace files to be deleted).
- Video entries with placeholder titles/links inside brackets were skipped — real video li…