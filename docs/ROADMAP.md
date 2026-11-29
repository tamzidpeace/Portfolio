# Portfolio — Roadmap, Improvements & Ideas

> Working notes for what comes next. Current line: **v1.0.0-beta** (Builder Console redesign, `redesign-v3` → PR #39 → `master` = Vercel Production). Stable **v1.0.0** ships when the beta proves itself.

---

## Phase 2 — Dynamic content backend (confirmed next)

Goal: manage **projects, blog posts and media** from an admin panel instead of editing `src/data/apps.ts` / `public/blogs/manifest.json` by hand.

### Recommended stack (fits a NestJS learning path)

| Concern | Choice | Why |
|---|---|---|
| API | **NestJS** + Prisma | Modular DI architecture, guards for auth, class-validator for DTOs — a good real-world project to learn the ecosystem (testing, config, interceptors) |
| Database | **PostgreSQL — Neon** (via Vercel Marketplace) or a free Neon project | Serverless-friendly, branches for dev/prod |
| Media | **Vercel Blob** | Thumbnail/blog-image uploads without managing storage |
| Admin UI | `/admin` route in this SPA, guarded by JWT issued from a single admin login | No second frontend to maintain |
| Hosting | NestJS on **Railway / Fly.io** (container) — or adapt to Vercel functions | This repo is a static Vite SPA; it has no `api/` directory today |

Alternatives considered (2026-11 research): Vercel Blob alone (files only, no relational queries), Global Config (tiny key-value reads — good for flags, not a catalog), Supabase (DB + auth + storage bundled, fastest to ship, less NestJS practice).

### Data model sketch

- `Project` — slug, name, nativeName?, kind (personal/professional), category, status, tagline, description, highlights[], tech[], links{repo,site,download,docs,privacy}, thumbnail (Blob URL), version?, license?, platforms[], updated
- `Post` — slug, title, date, tags[], cover?, body (markdown), published flag
- `Media` — Blob URL, mime, size, alt

### Migration steps

1. Scaffold NestJS API + Prisma schema; create Neon DB; seed **from `apps.ts`** (it stays the typed source of truth for the beta site).
2. Auth: single admin user → JWT (short-lived) + refresh; `ADMIN_TOKEN` env for the bootstrap.
3. Admin CRUD screens (`/admin/projects`, `/admin/posts`, media upload to Blob).
4. Public read endpoints (`GET /projects`, `/projects/:slug`, `/posts`, `/posts/:slug`) with caching headers.
5. SPA data layer: fetch with fallback to the bundled `apps.ts` snapshot so the site still renders if the API is down.
6. Deploy API (Railway/Fly), wire env vars (`DATABASE_URL`, `JWT_SECRET`, `BLOB_READ_WRITE_TOKEN`), point Vercel at the API URL.

---

## Backlog — content

- **Hisheb & Mumin Mate**: real release dates and store/repo links (currently `2025-01-01` placeholders, no links). — *needs Arafat's input*
- **Thumbnails**: 16 projects use generated Builder-Console SVG tiles; replace with real screenshots/UI captures when available.
- **Client repos 2020–2023 (tamzidpeace GitHub)**: `limadiweb`, `maway-school`, `autoofix-web`, `School-Management-System-IBM` are already in the catalog; remaining Genie-era work lived in client/org repos — mine those next if more should be listed.
- **Blog**: one post live; add more (NestJS learning series is a natural first topic — learning in public doubles as documentation of Phase 2).
- **SEO — shipped 2026-11-29 on `feature/seo`** (old `feature/seo-enable` PR #29 closed — it targeted the v2 codebase): per-route meta via `usePageMeta`, canonical + OG/Twitter tags, JSON-LD (Person, WebSite, SoftwareApplication, BlogPosting), `robots.txt`, generated `sitemap.xml` (prebuild), real favicon + 1200×630 OG image, `vercel.json` security/cache headers, noindex on soft-404 states. **Remaining SEO decision:** full prerendering (static HTML per route for non-JS social crawlers) — defer to Phase 2, where the dynamic backend changes the data layer anyway.

## Backlog — engineering

- [ ] **CI**: GitHub Actions — `npm ci && npm run build && npm test` on every PR (currently nothing blocks a red build).
- [ ] **E2E**: a few Playwright specs over `/`, `/apps` (tabs, search, thumbnail load), detail page, footer terminal.
- [ ] **npm audit**: 18 moderates remain, all dev-only (jest ⇄ babel-jest/glob chain). `audit fix --force` downgrades babel-jest to v25 and breaks tests — revisit when Jest ships compatible bumps.
- [ ] **404 page**: route-level 404 instead of only the in-app catalog fallback.
- [ ] **Performance**: lazy routes are in; run a Lighthouse pass on production, then decide (bundle-analyzer, font loading tweaks).
- [ ] **Analytics** (optional): privacy-friendly (Plausible/Umami) if traffic data is ever wanted.
- [ ] **Terminal footer**: fun additions — `theme` command, command history with ↑/↓, `cat blog/<slug>`.

## Ideas (bigger, not committed)

- `/uses` page — the concrete setup behind "one engineer ships this much" (editor, AI tooling, hardware).
- Project detail pages could pull live repo stats (stars, last commit) once Phase 2 exists.
- Bengali/English content toggle for posts aimed at a local audience.

---

*Maintained by Arafat + ZCode. Update this file as items land — it is the single place where "what's next" lives.*
