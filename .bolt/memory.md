# Project memory

## Product intent & audience

- Cinematic, game-menu-style personal portfolio for Vedansh Jethwa, video editor / content creator. Four screens (not long-scroll): INTRO, PROFIL, PROJECT, CONTACT PERSON via top pill tabs (fixed bottom tab bar on mobile). Audience: recruiters, clients, collaborators.
- Intro menu: **PORTFOLIO / PROJECT / CONTACT** plain text (no pills): small uppercase, letter-spaced, vertical stack, ">" arrow + soft glow on hover/focus; arrow-key + Enter nav; mobile: centered, 48px tap height, keyboard hint hidden.
- Self-hosted + embedded videos (showreel, reels, projects), photography gallery; no backend.

## Brand personality & voice

- Bold cinematic gamer/editor aesthetic; "game main menu" framing. Uppercase condensed letter-spaced headings; game-menu copy ("EVERY FRAME HAS A PULSE"). "Options", "Sound", "Music" banned from UI; "YouTube" banned from labels/chips/subtitles (kept in Experience text).

## Visual design & UX direction

- Background black → deep navy radial glow (#000 → #021a30 → #0b3a63), film grain, ember particles. **Theme, background, fonts locked — user forbids changes.**
- Accents: crimson #B3122B, light-blue pill/CTA #BFDFFF, white; silver-gradient condensed display headings (Anton/Bebas Neue), body Montserrat.
- **Settings system fully removed**: no Options modal, SettingsContext, localStorage settings, Web Audio / audio code. Glass styles unconditional; particles/glow always on; animations always on (only `prefers-reduced-motion` respected); showreel autoplays muted in view; root font-size 16px.
- Intro hero workspace image: soft crimson glow lower-left + blue glow behind, fade-in then gentle float (reduced-motion: no float). **Now uses CSS radial-gradient mask so it fades smoothly into the dark background on all sides — no hard rectangular edges (wooden table at bottom must not show); centered, max-width 100%, object-fit contain, full monitor + laptop visible at all breakpoints; reduced vertical whitespace on mobile.** Intro background video: muted seamless loop, robust play() retry chain, poster as first frame, paused when Intro not visible.
- Profil portrait: plain `<img>` `/images/me-night.png`, soft blue radial glow behind only; fade-in on viewport entry; no mask/border/frame/shadow.
- **Contact photo (latest change): full uncropped photo in rounded-rectangle frame — border-radius 24px, 3:4 aspect ratio, object-fit contain/cover-center, width min(80vw, 380px) mobile up to 420px on tablet/laptop; keep thin glowing ring/border. "CONTACT ME" heading uses clamp() font-size with 24–32px margin-bottom above the photo so it never overlaps the ring.**
- **Social link cards: icon + platform name only (no subtitle/handle lines), vertically centered, external-link arrow right; whole card a real `<a target="_blank" rel="noopener noreferrer">`. Hrefs grouped in one editable array at top of file (Instagram, X, Discord, WhatsApp order). No square-bracket placeholders.**
- **Bottom floating nav: page/sections get padding-bottom ≥120px plus env(safe-area-inset-bottom); nav stays fixed; last card and "THANK YOU" text must never hide behind it.**
- Photography gallery: CSS columns masonry — 2/3/4 cols (768/1280px), 8px gap, radius 14px; hover zoom 1.04, staggered fade-in; LOAD MORE glass button (+12); failed loads → dark glass tile. PHOTO filter: heading + count + tagline + 4 collage cards then masonry; ALL adds "VIEW ALL PHOTOS" card; "XX WORKS / 2025" counter uses real totals.
- Photo lightbox: contain fit, counter, PREV/NEXT within filter, pinch/double-tap zoom, swipe nav + swipe-down/ESC close, arrow keys, preloading.
- Project categories: chips ALL / REELS / VIDEO / PHOTO; landscape video → `video`, portrait → `reels`. VIDEO cards 16/9 spanning 2 cols; REELS 3/4, 1 col; title over dark gradient, duration badge.
- Lightbox video sources: `local` (mp4 in /public/videos), `url`, `youtube` (youtube-nocookie, nocookie params), `vimeo`, Google Drive /file/d/ID/preview, direct .mp4; loads only on open, unloaded on close; YouTube thumbs maxresdefault → hqdefault.
- Mobile (<768px): 72px solid-gradient header, content 88px from top, side padding 20px, body 15px/1.6, 100dvh, `-webkit-backdrop-filter`, no horizontal scroll at 360/390/430. Profil caption removed from DOM. Footer row keeps label + line + right text (line hidden on mobile).
- Skill tiles: 6 apps; 48px mobile / 52px desktop, radius 12px, 1px rgba(255,255,255,0.25) border, object-fit contain. Filmora uses `/images/icons/filmora-v2.png`; Photoshop "Ps" fallback tile (missing icon).
- Accessibility: keyboard nav, semantic HTML, alt text, SEO meta, `prefers-reduced-motion`, lazy media.

## Decisions, constraints & rationale

- Stack: React + Vite + TS + Tailwind; approved extras framer-motion + react-icons (social brand icons); lucide-react otherwise; `@/` alias per `.bolt/prompt`.
- Single content source `src/data/content.ts`; socials keyed `instagram`/`x`/`discord`/`whatsapp` (URLs now in one array for easy replacement); no hard-coded text in components. Identity image keys reworked: stale `portrait`/`contactPortrait` removed; workspace-hero and me-night paths in use.
- content.ts schema: `{ id, title, category, type, source, src, thumbnail, orientation, duration? }`; documented upload-and-paste-link workflow; `/shorts/` links become `reels`. Optional `src/data/photos.ts` captions; photos sorted by filename; collages collage-01…04.
- Reusable `<VideoPlayer />` / `<VideoLightbox />`; photos reuse lightbox design; `SafeImage` for fallbacks; framer-motion images via `motion.img`.
- Image assets under `/images/*` mostly absent; safe fallbacks — never fake/redraw logos. Bolt attachments sometimes fail to land on disk; verify file presence before wiring.
- Hard rules: change only requested items; never alter background/colors/fonts; never break navigation, video playback, lightbox, keyboard control, animations. ErrorBoundary mandatory — never a blank screen. Responsive correctness across laptop/tablet/phone is an explicit requirement on every change.
- Prior session fixed broken syntax in `photos.ts`.

## Open questions & assumptions

- **`/images/me-night.png` still not on disk** — Profil portrait renders empty until user drops the file into `/public/images/` (night portrait attachment was inaccessible from Bolt).
- Video entries with placeholder titles/links inside brackets were skipped — real video links still pending.
- Photos/collages not yet in `/src/assets/photography/` — gallery renders empty; counters depend on real totals.
- `/images/icons/photoshop.png` still missing — fallback tile in use.
- Latest 5 fixes (contact frame, social cards, hero mask, bottom-nav spacing, contact heading) passed typecheck + production build; visual click-through on phone/tablet/laptop still pending user confirmation.