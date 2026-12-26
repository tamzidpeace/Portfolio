# Portfolio v4 Refresh — Design Spec

**Date:** 2026-12-26  
**Branch:** `feat/portfolio-v4-refresh` (off `master` @ `475a9cc`)  
**Live Target:** `https://curious-arafat.vercel.app`

---

## 1. Intent & Why

Transform the portfolio from a static-grid catalog with heavy 3D widgets into a memorable, fast, recruiter- and builder-friendly showcase that:
1. **Establishes enterprise credibility immediately** — leading with Arafat Kamal's biggest professional achievements from his CV (Softzino's Hishabi POS/Inventory/E-Commerce, Softzino ERP Platform, Jibon Sheba Hospital/Diagnostic software, Genie InfoTech's Limadi Delivery/Fleet, Maway, VirtualQ — spanning Frontend, Backend, Mobile, ERP, and Hardware-level integrations).
2. **Showcases personal open-source products in descending order of impact** — with real screenshots and direct links to their live public websites (MuminMate, Tohobil, Chirkut, Tadhkirah, TraceOff, Hawa), and clean placeholder previews for apps awaiting public websites.
3. **Creates instant delight on first visit and at the bottom of the page** — replacing the heavy 3D Hero rig and CS Evolution footer with a 10-second Hero mini-puzzle (`Bit Flip 3×3`), a subtly animated cosmic + `0/1` digital canvas background, a scroll-driven "Road / Journey" for apps, and a playable `2048: Bit Merge` game in the footer.

---

## 2. Goals, Non-Goals & Anti-Goals

### Goals
- Global fixed **Cosmic + `0/1` Digital Canvas** across the entire site (stars + sparse floating binary bits, theme-aware for dark/light mode, throttled ~24fps, pauses when tab is hidden, respects `prefers-reduced-motion`).
- **Hero Mini-Puzzle (`Bit Flip 3×3`)** replacing `HeroStage3D`: fast 3×3 Lights-Out binary grid (`0` / `1`), clickable cells flipping self + orthogonal neighbors, move counter, instant reset/shuffle, and a `"System Booted ✓"` celebration state when all 9 bits reach `1`.
- **Scroll-Driven App Journey** on Home (curated flagship journey) and `/apps` (Journey default + optional Grid view + All/Professional/Personal tabs + Search & Category filters).
- **CV-First Catalog Hierarchy (`src/data/apps.ts`)**:
  - Top 5–10 **Professional** enterprise projects first (with rich case-study copy, roles, architecture, and hardware/POS/mobile breadth).
  - **Personal** open-source projects second, strictly ordered in **descending value/impact**.
  - `Hisheb` renamed/replaced by **Tohobil (`তহবিল`)**; **Chirkut (`চিরকুট`)**, **Tadhkirah (`তাযকিরাহ`)**, and **LLM Watch** added; **MuminMate**, **TraceOff**, **Agy Lens**, **Lekhok**, **Clipo** updated to latest versions and live links.
- **Thumbnails Policy**:
  - Real high-res screenshots captured from live public websites for apps with public sites (`MuminMate`, `Tohobil`, `Chirkut`, `Tadhkirah`, `TraceOff`, `Hawa`, plus existing live professional screenshots).
  - Clean, intentional blank/placeholder frame (`"Public website coming soon"`) for personal apps without a public website yet, tracked in `docs/public-sites-todo.md`.
- **Footer Arcade Game (`2048: Bit Merge`)** replacing `EvolutionTimeline` (`1843 → now`): playable via arrow keys, WASD, on-screen controls, and mobile swipe, with score + `localStorage` best score + New Game + Undo/Hint polish.
- Keep existing `FooterTerminal` interactive (replace `era`/`evolve` commands cleanly with `play`, `puzzle`, `apps`, etc.) and keep Jest + Vite build green.

### Non-Goals
- No Next.js / database / admin backend migration in this PR (remains Vite + React 19 + Tailwind 4 SPA).
- Do not build public websites for the 6 missing personal apps in this PR (tracked for the next phase in `docs/public-sites-todo.md`).
- Do not build multiple puzzles/games simultaneously right now — ship the chosen 1 puzzle + 1 game cleanly first, with backup ideas documented below.

### Anti-Goals
- No distracting "Matrix rain" clutter that hurts text readability.
- No scroll-jacking (`wheel` hijacking) that breaks native scrolling on mobile or trackpads — use CSS `position: sticky` + `IntersectionObserver` / scroll progress for smooth, native scroll-driven storytelling.
- No heavy WebGL/Three.js bundle overhead.

---

## 3. Approaches Considered

| Area | Considered Options | Selected Approach & Why |
|---|---|---|
| **Apps Journey Motion** | (A) Full GSAP/Lenis scroll-jacking · (B) Native scroll + glowing vertical SVG road rail + `IntersectionObserver` progressive stage reveal (Thumbnail/Name → Overview/Highlights → CTA) | **(B) Native Scroll + Progressive Road Rail.** Zero scroll-jacking, 60fps on mobile & desktop, works seamlessly with browser back/forward and `prefers-reduced-motion`, and lets users scan naturally while still feeling like a guided road journey. |
| **Background Vibe** | (A) CSS animated gradients only · (B) Fixed viewport `<canvas>` combining MuminMate-style drifting depth-layered stars with sparse, soft `0`/`1` binary glyphs (theme-aware) | **(B) Lightweight `<canvas>` (`CosmicBinaryCanvas`).** Mirrors MuminMate's refined cosmic depth while blending subtle coding `0/1` flavor; ~24fps throttled, pauses off-tab, negligible CPU. |
| **Footer Game** | (A) Embed external iframe · (B) Self-contained React + CSS/Canvas `2048: Bit Merge` (`2..2048` binary powers) styled in Builder Console tokens | **(B) Native React `BitMerge2048`.** Instant load, dark/light theme match, keyboard + touch swipe, zero external dependency, easily testable in Jest. |

---

## 4. Detailed Component Design

### 4.1 Global Background (`src/components/ui/CosmicBinaryCanvas.tsx`)
- Mounted once at root in `src/AppModern.tsx` behind `<main>` (`fixed inset-0 -z-10 pointer-events-none`).
- Renders:
  1. Soft radial cosmic nebula vignette (subtle emerald/sapphire glow in dark mode; ultra-soft parchment/mint aura in light mode).
  2. ~90 depth-layered drifting stars (2–3 speed layers, subtle twinkle) inspired by MuminMate's `sky.js`.
  3. ~28 sparse, low-opacity floating monospace `0` and `1` glyphs drifting gently upward/diagonally so the background feels both cosmic and developer-authentic without reducing text contrast.
- Respects `prefers-reduced-motion` (renders a single static frame) and `document.hidden` (pauses `rAF`).
- `body` becomes transparent over a fixed `body::before` base gradient (`z-index: -2`) so the canvas at `-z-10` / `-1` is always visible cleanly.

### 4.2 Hero Mini-Puzzle (`src/components/Home/BitFlipPuzzle.tsx`)
- Replaces `HeroStage3D` in `Hero.tsx` (retires `HeroStage3D.tsx` and `heroDomains.ts`).
- Compact, centered Builder Console card beneath the Hero CTAs:
  - Header bar: `~/boot-puzzle · bit-flip 3×3`, move counter (`moves: 00`), `Shuffle` button, and a quick `?` rule hint (`Click a bit to flip it + neighbors. Set all to 1.`).
  - Guaranteed-solvable puzzle generator: starts from all-`1` solved state and applies 3–5 random valid flips (never starting already solved), so every visitor gets a fair, 5–15 second solvable challenge.
  - Tactile `3×3` monospace tile grid (`0` muted/outlined vs `1` glowing phosphor accent), keyboard-accessible buttons (`aria-pressed`, `aria-label="Row X Col Y, bit 0"`).
  - On all-`1` win: `"SYSTEM BOOTED ✓"` banner with moves taken, subtle pulse animation, a fun dev micro-message, and `"Play another"` + `"Jump to Journey ↓"` actions.

### 4.3 Scroll-Driven App Journey (`src/components/Apps/AppJourney.tsx`)
- Visual structure:
  - A continuous glowing **Journey Road / Track** running down the left side (mobile) / center spine (desktop) with milestone nodes (`01`, `02`, ...) that illuminate as each project enters the viewport.
  - **Each Journey Stop (2-stage progressive scroll feel):**
    1. **Identity & Visual Stage:** Large 16:10 thumbnail frame with real live-site screenshot (or clean `"Public Website Coming Soon"` architectural placeholder for apps without a public site yet), status pill (`Live` / `Beta` / `Building`), kind badge (`Enterprise` / `Open Source`), app name + native Bangla name, and tagline.
    2. **Overview & Action Stage:** Staggered reveal (as you scroll slightly further into the stop) showing the concise case-study overview, 3–4 key highlights (architecture, scale, hardware/mobile/web scope), tech stack chips, and prominent action buttons: **Visit Public Website ↗** (primary when available), **Case Study / Details →**, and **GitHub / Download** when applicable.
- **Home Page (`FeaturedApps.tsx` → `HomeJourney.tsx`):**
  - Displays a curated 2-chapter journey:
    - **Chapter 01 — Enterprise & Client Systems** (Top 5: `Hishabi`, `Softzino Platform`, `Jibon Sheba`, `Limadi`, `VirtualQ`)
    - **Chapter 02 — Personal & Open-Source Products** (Top 5: `MuminMate`, `Tohobil`, `Chirkut`, `Tadhkirah`, `TraceOff`)
  - Ends with a `"Explore all 34 projects →"` CTA to `/apps`.
- **`/apps` Page (`AppsIndex.tsx`):**
  - Defaults to **Journey View** with a quick toggle (`Journey` | `Grid`), kind tabs (`All` | `Professional` | `Personal` — Professional listed first in `All`), category chips, and search bar.

### 4.4 Catalog Ordering & Data Updates (`src/data/apps.ts` & `src/data/profile.ts`)
- **Professional (Top Priority — ordered by impact & CV prominence):**
  1. `hishabi` — **Hishabi** (`https://hishabi.com`) — Lead Developer & Team Lead; multi-tenant Inventory, Stock Management, E-Commerce & POS across ~10 retail/pharmacy tenants, B2B multi-tier pricing, tax, ledgers, subscriptions, POS hardware integration (barcode scanners & receipt printers), Laravel 13 + Vue 3 + Inertia + PostgreSQL + Redis + Typesense + OIDC SSO.
  2. `softzino-platform` — **Softzino Platform** — Primary Architect; ERP ecosystem identity (OAuth2/OIDC SSO), workspace provisioning, subscription lifecycles & central billing uniting Hishabi, HRMS, Jibon Sheba, Petty Cash & Accounting.
  3. `jibon-sheba` — **Jibon Sheba** (`https://jibonsheba.com`) — Founding Developer; Hospital & Diagnostic Management Software (RBAC, lab test tracking, automated workflows, patient management, lab/print hardware integrations).
  4. `limadi` — **Limadi** (`https://limadi.dk`) — Full-Stack Web & Flutter (Denmark); Delivery & Fleet Management System — 3 mobile apps (Customer, Company, Driver) + 3 web portals (Customer Web, Company Web, Admin Panel) with real-time tracking.
  5. `maway` — **Maway** (`https://maway.dk`) — Full-Stack Web & Flutter (Denmark); Driving-school management across 3 Flutter mobile apps + 2 web panels.
  6. `virtualq` — **VirtualQ** (`https://vq.atiar.info`) — Full-Stack Web, REST API & Flutter Mobile; Smart Virtual Queue Management & token/display-kiosk flow eliminating physical queues.
  7. `softzino-pay` — **Softzino Pay** (`https://pay.softzino.com`) — Unified hosted payment gateway (SSLCommerz + bKash + signed webhooks).
  8. `biphip` — **BipHip** (`https://biphip.com`) — Facebook-style real-time social media platform (Next.js + Laravel + WebSocket).
  9. `fe-pay`, `gifty`, `qetaty`, `petty-cash`, `garage-inventory`, `fooditown`, `g-pos`, `autoofix`, `ibm-school`, `unimass`, `ebox-live`, `rqbm`, `crg`, `e-touch` — retained in clean descending relevance order.
- **Personal / Open Source (Strictly Descending by Value/Impact):**
  1. `mumin-mate` — **MuminMate (`মুমিন মেট`)** — Live site `https://tamzidpeace.github.io/mumin-mate/`, PWA `/app/`, Android APK `v0.1.0-beta.1` — **Real live-site screenshot thumbnail**.
  2. `tohobil` — **Tohobil (`তহবিল`)** *(replaces `hisheb`, with `/apps/hisheb` redirect or alias safety)* — Live site `https://tamzidpeace.github.io/tohobil/`, PWA `/app/`, Android APK `v0.2.0-beta.1` — **Real live-site screenshot thumbnail**.
  3. `chirkut` *(NEW)* — **Chirkut (`চিরকুট`)** — Live site `https://tamzidpeace.github.io/chirkut/`, PWA `/app/`, `v0.1.0-beta.5` (macOS/Linux/Windows/Android) — **Real live-site screenshot thumbnail**.
  4. `agy-lens` — **Agy Lens** — `v2.0.0-beta.1`, Antigravity observability & guardrails cockpit — **Blank placeholder thumbnail** (needs public site).
  5. `tadhkirah` *(NEW)* — **Tadhkirah (`তাযকিরাহ`)** — Live site `https://tamzidpeace.github.io/tadhkirah/`, 100% offline PWA `v0.1.0-beta.2` — **Real live-site screenshot thumbnail**.
  6. `traceoff` — **TraceOff** — Live site `https://tamzidpeace.github.io/traceoff/`, 100% client-side metadata scrubber — **Real live-site screenshot thumbnail**.
  7. `hawa-aqi` — **Hawa (`হাওয়া`)** — Live site `https://hawa-aqi.vercel.app`, live neighborhood AQI PWA — **Real live-site screenshot thumbnail**.
  8. `clipo` — **Clipo** — Tauri v2 + Rust + Svelte 5 cross-platform clipboard & snippet manager — **Blank placeholder thumbnail** (needs public site).
  9. `lekhok` — **Lekhok (`লেখক`)** — `v0.8.0-l2`, ~6MB native Intel Mac Markdown editor (Tauri v2 + Rust) — **Blank placeholder thumbnail** (needs public site).
  10. `llm-watch` *(NEW)* — **LLM Watch** — `v0.3.0-beta.1`, native Linux GTK4/libadwaita Rust AI usage & cost watch — **Blank placeholder thumbnail** (needs public site).
  11. `potrika` — **Potrika (`পত্রিকা`)** — `v0.0.1-beta`, Bangladeshi ad-free newspaper directory — **Blank placeholder thumbnail** (needs public site).
  12. `touch-block` — **Touch Block** — `v1.0.0+2`, Flutter Android floating screen touch lock — **Blank placeholder thumbnail** (needs public site).
- **Home/About Profile Sync:** Ensure `Home.tsx`, `HomeAbout.tsx`, and `profile.ts` reflect updated catalog stats dynamically and highlight full-stack + ERP/POS/Hospital/Delivery + mobile + hardware-integration + AI-first breadth.

### 4.5 Footer Arcade Game (`src/components/Footer/BitMerge2048.tsx`)
- Replaces `EvolutionTimeline` (`1843 → now`) inside `Footer.tsx` (retires `EvolutionTimeline.tsx`, `EraScene3D.tsx`, `csEvolution.ts`).
- Builder Console themed **2048: Bit Merge**:
  - 4×4 board with crisp tile color ramp from `2` (`2¹`) up to `2048` (`2¹¹`) in dark & light themes.
  - Controls: Arrow keys / WASD (scoped when focused or active so normal page scrolling isn't hijacked unexpectedly!), touch swipe on the board, plus compact on-screen directional buttons for effortless click/tap play.
  - HUD: `SCORE`, `BEST` (persisted in `localStorage`), `New Game` button, win (`2048` reached — keep playing option) and game-over overlays.
- `FooterTerminal` updates: replace `era`/`evolve` with `game` (focuses/resets 2048), `apps`, `whoami`, `stack`, `theme`, `open`, `social`, `sudo hire-me`, `clear`.

---

## 5. Saved Backlog — Future Puzzles & Games

Kept here so Arafat can ask to swap or add any of these later without re-brainstorming:

### Hero Puzzle Alternatives (Next Up if Desired)
- **Option #2 — Circuit Path (`3×3` Pipe Rotate):** Click tiles to rotate trace segments and connect `SRC → SRV` power/signal path.
- **Option #3 — 1-Line Output Riddle:** Quick rotating JS/TS/CS one-liner riddle with 3 tap choices and explanation on answer.

### Footer Game Alternatives (Next Up / Multi-Game Arcade Switcher)
- **Option #1 — Bug Runner (Chrome Dino style):** Canvas endless runner jumping over `404` / `BUG` / `CORS` obstacles, Space/Tap controls, increasing speed + high score.
- **Option #8 — Packet Defender (Typing / Space Invaders):** Falling bug/packet tokens (`null`, `NaN`, `502`, `leak`) cleared by typing or tapping/firing before they hit production.

---

## 6. Verification Plan
- `npm test` (Jest + React Testing Library — update `Hero.test.tsx`, `Footer.test.tsx`, add tests for `BitFlipPuzzle`, `BitMerge2048`, and `AppJourney` / catalog ordering).
- `npm run build` (TypeScript + sitemap + Vite production build, zero errors).
- Visual & interactive verification in local browser (`npm run dev` / `vite preview`) on Desktop (`1280×800`) and Mobile (`390×844`), in both Dark and Light modes:
  - Cosmic + `0/1` canvas renders smoothly without hurting contrast.
  - `BitFlipPuzzle` playable and reaches solved state.
  - `AppJourney` scroll reveal, real live-site thumbnails, placeholder thumbnails, and external public-site links all work with zero broken images or horizontal overflow.
  - `BitMerge2048` playable via clicks/keys, scores update cleanly.
