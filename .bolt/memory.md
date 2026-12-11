# Project memory

## Product intent & audience

- Cinematic, game-menu-style personal portfolio for Vedansh Jethwa, a video editor / content creator (some content still placeholder).
- Four screens via top pill tabs (fixed bottom tab bar on mobile) — **not** long-scrolling: INTRO, PROFIL, PROJECT, CONTACT PERSON.
- Self-hosted + embedded videos (showreel, reels, projects), photography gallery; no backend. Audience: recruiters, clients, collaborators.
- Page counter ("01 / 04") was **removed** from all screens/sizes; footer row keeps left label, thin line, right text on one line (line hidden on mobile so texts fit).

## Brand personality & voice

- Bold, cinematic, gamer/editor aesthetic — "game main menu" framing drives tone.
- Uppercase, condensed, letter-spaced headings; small clean body copy; game-menu metaphor copy (START / OPTIONS / EXIT, "EVERY FRAME HAS A PULSE", "THANK YOU 2025").

## Visual design & UX direction

- Background: black → deep navy radial glow (#000 → #021a30 → #0b3a63), film grain, ember particles. **Theme, background, and fonts are locked — user forbids changing them.**
- Accents: crimson #B3122B, light-blue pill/CTA #BFDFFF, white; silver-gradient condensed display headings (Anton/Bebas Neue), body Montserrat.
- **Photography gallery (Project screen)**: CSS columns masonry — 2 cols mobile / 3 @768px / 4 @1280px, 8px gap, break-inside avoid, radius 14px, natural aspect ratios on `<img>`. Hover zoom 1.04 + light overlay; touch press-scale 0.98; staggered IntersectionObserver fade-in (reduced-motion respected). First 12 photos then "LOAD MORE" glass button (+12 per click). Alt text: "Photography by Vedansh Jethwa, photo N"; load failures → dark glass tile with photo icon. `loading="lazy"` + `decoding="async"` except first 4.
- PHOTO filter: "PHOTOGRAPHY" heading + count, tagline, 4 collage cards (16/9 cover) then masonry. ALL filter keeps all content + trailing "VIEW ALL PHOTOS" card switching to PHOTO. "XX WORKS / 2025" counter shows real total **and updates per selected filter**.
- Photo lightbox reuses shared design: contain fit, counter "03 / 24", PREV/NEXT within filter, pinch/double-tap zoom (mobile), click-zoom + drag-pan (desktop), swipe nav, swipe-down/ESC close, arrow keys, preloading, captions in info panel only.
- **Project categories (current)**: chips in order ALL / REELS / VIDEO / PHOTO — "YOUTUBE" chip removed; "YouTube" banished from labels/chips/subtitles (use "VIDEO") but kept in Experience work-history text. Category = `reels | video | photo`; rule: landscape video → `video`, portrait video → `reels`. Old YouTube card renamed "Adops Unspoken" (subtitle "VIDEO · 2025") under VIDEO.
- **VIDEO cards**: 16/9, span 2 columns mobile + desktop, centered play button, small duration badge bottom-right (hidden if no duration). **REELS cards**: 3/4 portrait, 1 column, play icon. 8px gap. ALL mixes everything.
- **Long-video lightbox**: 16:9 player, full controls (play/pause, seek, time+duration, mute, fullscreen). Sources in content.ts: `local` (mp4 in /public/videos), `url`, `youtube`, `vimeo` — embeds use privacy hosts (youtube-nocookie.com, playsinline=1&rel=0&modestbranding=1). Iframe loads only on open; thumbnail shown before; video paused + unloaded on close.
- Intro background video: autoplaying seamless muted loop with robust play() retry chain (mount/loadeddata/canplay/pageshow/visibilitychange/Intro return; one touch/click/scroll retry for iOS Low Power Mode); poster as first frame; paused only when Intro not visible; "Showreel Autoplay" option does NOT affect it; `prefers-reduced-motion` shows poster only. Dark overlay + blue gradient on top.
- **Options modal (rebuilt after crash fix)**: rendered via createPortal into document.body; wrapper `position:fixed; inset:0; z-index:9999; flex-centered`. Backdrop solid rgba(0,0,0,0.72) — **no backdrop-filter/filter/transform on backdrop or modal ancestors** (iOS Safari position:fixed breakage caused the black screen). Mobile panel opaque rgba(12,22,38,0.96), no blur; blur desktop-only. No animation that can leave opacity 0 / height 0 / off-screen transform — simple CSS opacity transitions only. Root cause of the earlier black screen: modal referenced un-imported `useRef`, `Settings`, `setMusicVolume` → uncaught crash; ErrorBoundary now wraps app + modal showing glass "Something went wrong" card with Reload button (never black/blank). Audio (AudioContext/audio elements) created lazily inside toggle click handlers via `window.AudioContext || window.webkitAudioContext` in try/catch — failure silently switches toggle off, never throws. index.html settings inline script wrapped in try/catch, only sets data attributes on `<html>`; settings CSS (`[data-animations="off"]` etc.) must never hide/blank/recolor page or modal. Scroll lock: `overflow:hidden` on html while open, always restored on close/unmount. Close via X, backdrop tap, ESC, DONE. Toggles unchanged: particles, animations, glass, sound, music, showreel autoplay, text size, reset.
- Mobile (<768px) header: solid 72px bar with black→transparent gradient, above content; content starts 88px from top. All screens keep `padding-bottom: 120px` mobile so nothing peeks behind the bottom tab bar (Profil caption "SOCIAL MEDIA CREATOR / NEW DELHI, INDIA" fully removed from DOM).
- Skill tiles: 6 apps (CapCut, VN, Filmora, Canva, Photoshop, Alight Motion); logo-hugging borders 48/52px, radius 12px, 1px rgba(255,255,255,0.25); Photoshop fallback tile (bg #001E36, #31A8FF border + "Ps") if icon missing.
- Prior mobile rules hold: side padding 20px, body 15px/1.6, bottom tab bar (PROFIL/PROJECT/CONTACT), 100dvh, `-webkit-backdrop-filter`, no horizontal scroll at 360/390/430, one vertical scrollbar. Desktop layouts unchanged; Intro crimson "D" + circular portrait; keyboard nav; showreel hover-only pause/play; contact archive cards ~120×70.
- Accessibility: keyboard accessible, semantic HTML, alt text, SEO meta, `prefers-reduced-motion`, lazy media.

## Decisions, constraints & rationale

- Stack: React + Vite + TS + Tailwind; approved extras: framer-motion and **react-icons** (social brand icons); lucide-react otherwise; `@/` alias per `.bolt/prompt`.
- Single content source `src/data/content.ts` (socials as `instagram`/`x`/`discord`, skills list of 6). No hard-coded text in components. No square-bracket placeholder text shown anywhere.
- content.ts schema: `{ id, title, category: "reels"|"video"|"photo", type, source, src, thumbnail, orientation: "portrait"|"landscape", duration? }`. Comment above projects array documents adding long videos (upload to unlisted YouTube or Cloudinary → paste link in `src` → `category: 'video'`, `orientation: 'landscape'`). Optional captions file `src/data/photos.ts` (filename → `{ title, client, year }`); photos sorted by filename; collages collage-01…04. Gallery currently **empty** — no photo/collage attachments present.
- Reusable `<VideoPlayer />` / `<VideoLightbox />`; photos reuse lightbox design with contain fit.
- Image assets under `/images/*` mostly absent; slots render safe fallbacks/empty — never fake or redraw logos.
- Hard user rule: change only requested items; never alter background/colors/fonts or break navigation, video playback, Options modal, lightbox, keyboard control, or animations.
- Hard rule: ErrorBoundary safety net mandatory — any failure must show "Something went wrong" + Reload, never a black/blank screen.

## Open questions & assumptions

- Options modal fix verified by build/logic only — user asked to confirm no black screen at 390×844 and 1366×768 after flipping every toggle + DONE; live click-through still pending.
- Photos/collages not yet in `/src/assets/photography/` — gallery renders empty until dropped in; counters and "VIEW ALL PHOTOS" depend on real totals.
- Missing `/images/icons/photoshop.png` — "Ps" branded fallback tile in use until supplied.
- Social handles/URLs are bracket placeholders; rows render name-only/non-clickable until real values land in `c…