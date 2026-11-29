export type AppStatus = "live" | "beta" | "building";

export type AppCategory = "desktop" | "web" | "pwa" | "mobile" | "plugin";

export type AppKind = "personal" | "professional";

export interface AppLink {
  repo?: string;
  site?: string;
  docs?: string;
  download?: string;
  releases?: string;
  privacy?: string;
}

export interface CatalogApp {
  slug: string;
  name: string;
  nativeName?: string;
  tagline: string;
  description: string;
  category: AppCategory;
  /** personal = open-source side projects · professional = client/company work */
  kind: AppKind;
  platforms: string[];
  tech: string[];
  status: AppStatus;
  version?: string;
  license?: string;
  updated: string; // ISO date
  featured?: boolean;
  /** card/detail thumbnail under /thumbs — screenshots, store art or generated tiles */
  thumbnail?: string;
  links: AppLink;
  highlights?: string[];
}

/**
 * The catalog. Add a new entry here whenever a new app ships —
 * the index and detail pages render straight from this file.
 */
export const apps: CatalogApp[] = [
  // ─── Personal · open source ───────────────────────────────────────
  {
    slug: "clipo",
    name: "Clipo",
    tagline: "Clipboard history & snippet manager that lives in your menubar.",
    description:
      "A cross-platform clipboard history and snippet manager. Paste smarter: searchable history, pinned snippets, and instant recall across Windows, macOS and Linux — built natively with Tauri v2.",
    category: "desktop",
    kind: "personal",
    platforms: ["Windows", "macOS", "Linux"],
    tech: ["Rust", "Tauri v2", "Svelte 5", "TypeScript"],
    status: "building",
    updated: "2026-11-26",
    featured: true,
    thumbnail: "/thumbs/clipo.png",
    links: {
      repo: "https://github.com/tamzidpeace/clipo",
      docs: "https://github.com/tamzidpeace/clipo#readme",
      download: "https://github.com/tamzidpeace/clipo/releases",
    },
    highlights: [
      "Searchable clipboard history with pinned snippets",
      "Native performance via Rust + Tauri v2 — tiny footprint",
      "Cross-platform: Windows, macOS, Linux from one codebase",
    ],
  },
  {
    slug: "potrika",
    name: "Potrika",
    nativeName: "পত্রিকা",
    tagline: "Every Bangladeshi newspaper, one ad-free reading room.",
    description:
      "A directory of Bangladeshi newspapers with clean, ad-free reading. Rebuilt statically every hour — no database, no tracking, no clutter. Free and MIT-licensed.",
    category: "web",
    kind: "personal",
    platforms: ["Web"],
    tech: ["TypeScript", "Static site", "Hourly rebuilds"],
    status: "beta",
    version: "0.0.1-beta",
    license: "MIT",
    updated: "2026-11-28",
    featured: true,
    thumbnail: "/thumbs/potrika.png",
    links: {
      repo: "https://github.com/tamzidpeace/potrika-web",
      docs: "https://github.com/tamzidpeace/potrika-web#readme",
      download: "https://github.com/tamzidpeace/potrika-web/releases",
    },
    highlights: [
      "Ad-free reading across all major Bangladeshi newspapers",
      "Hourly static rebuilds — zero database, zero tracking",
      "Open source under MIT",
    ],
  },
  {
    slug: "traceoff",
    name: "TraceOff",
    tagline: "Scrub hidden metadata from your files — 100% in your browser.",
    description:
      "An offline-ready metadata scrubber for JPEG, PNG, WebP and PDF files. Everything runs client-side: your files never leave your device. Strip GPS tags, author names, device info before sharing.",
    category: "web",
    kind: "personal",
    platforms: ["Web", "Offline-ready"],
    tech: ["TypeScript", "Client-side only", "PWA-ready"],
    status: "live",
    updated: "2026-11-26",
    featured: true,
    thumbnail: "/thumbs/traceoff.png",
    links: {
      repo: "https://github.com/tamzidpeace/traceoff",
      docs: "https://github.com/tamzidpeace/traceoff#readme",
    },
    highlights: [
      "100% client-side — files never leave the browser",
      "Supports JPEG, PNG, WebP and PDF",
      "Works offline — scrub anywhere, anytime",
    ],
  },
  {
    slug: "hawa-aqi",
    name: "Hawa",
    nativeName: "হাওয়া",
    tagline: "Live air quality for your neighborhood, in Bangla & English.",
    description:
      "A progressive web app showing real-time Air Quality Index with practical health advice. Built for Bangladesh's air, bilingual by default, installable and works on any phone.",
    category: "pwa",
    kind: "personal",
    platforms: ["Web", "Android", "iOS"],
    tech: ["React", "Vite", "TypeScript", "PWA", "Open-Meteo API"],
    status: "live",
    updated: "2026-11-13",
    thumbnail: "/thumbs/hawa-aqi.png",
    links: {
      repo: "https://github.com/tamzidpeace/hawa-aqi",
      site: "https://hawa-aqi.vercel.app",
      docs: "https://github.com/tamzidpeace/hawa-aqi#readme",
    },
    highlights: [
      "Real-time AQI with health advice in বাংলা and English",
      "Installable PWA — works offline after first load",
      "Powered by open data (Open-Meteo)",
    ],
  },
  {
    slug: "agy-lens",
    name: "Agy Lens",
    tagline: "See your AI context window before it fills up.",
    description:
      "A real-time context-window monitor, bloat inspector and configurable threshold guard for Antigravity. Know exactly how much context your agent session is burning — before it degrades.",
    category: "plugin",
    kind: "personal",
    platforms: ["Antigravity"],
    tech: ["HTML", "TypeScript", "Editor tooling"],
    status: "live",
    updated: "2026-11-26",
    thumbnail: "/thumbs/agy-lens.png",
    links: {
      repo: "https://github.com/tamzidpeace/agy-lens",
      docs: "https://github.com/tamzidpeace/agy-lens#readme",
    },
    highlights: [
      "Real-time context window monitoring",
      "Bloat inspector finds what's eating your tokens",
      "Configurable threshold guards",
    ],
  },
  {
    slug: "touch-block",
    name: "Touch Block",
    tagline: "Lock the screen against stray fingers — hand your phone over safely.",
    description:
      "An Android app that blocks touch input so you can hand your phone to a kid, show a photo, or play a video without accidental taps. Overlay settings, simple and battery-friendly.",
    category: "mobile",
    kind: "personal",
    platforms: ["Android"],
    tech: ["Flutter", "Dart", "Android"],
    status: "live",
    version: "1.0.0",
    updated: "2026-09-16",
    thumbnail: "/thumbs/touch-block.png",
    links: {
      repo: "https://github.com/tamzidpeace/touch-block",
      docs: "https://github.com/tamzidpeace/touch-block#readme",
      download: "https://github.com/tamzidpeace/touch-block/releases",
      privacy: "/touch-block/privacy",
    },
    highlights: [
      "One-tap full-screen touch lock",
      "Configurable overlay settings",
      "Perfect for handing your phone to kids",
    ],
  },
  {
    slug: "lekhok",
    name: "Lekhok",
    nativeName: "লেখক",
    tagline: "A writing tool — early days, shipping soon.",
    description:
      "An early-stage, open-source writing project. Scope and write-ups are landing in the repository as it takes shape.",
    category: "web",
    kind: "personal",
    platforms: ["Web"],
    tech: ["TypeScript"],
    status: "building",
    updated: "2026-11-01",
    thumbnail: "/thumbs/lekhok.png",
    links: {
      repo: "https://github.com/tamzidpeace/lekhok",
    },
  },
  {
    slug: "hisheb",
    name: "Hisheb",
    nativeName: "হিসেব",
    tagline: "A personal expense manager — know where every taka goes.",
    description:
      "A native Android expenditure manager designed, built and published independently — one of four personal mobile apps. Track daily spending, keep a running ledger of জমা-খরচ, and see where the month actually went.",
    category: "mobile",
    kind: "personal",
    platforms: ["Android"],
    tech: ["Flutter", "Dart", "Android"],
    status: "live",
    updated: "2025-01-01",
    thumbnail: "/thumbs/hisheb.svg",
    links: {},
    highlights: [
      "Designed and deployed end-to-end as an independent developer",
      "Local-first expense tracking — a digital খাতা for daily spending",
      "Built for quick entry: log an expense in seconds",
    ],
  },
  {
    slug: "mumin-mate",
    name: "Mumin Mate",
    nativeName: "মুমিন মেট",
    tagline: "An Islamic lifestyle companion for daily practice.",
    description:
      "An Islamic lifestyle platform designed and deployed independently — part of a suite of four personal mobile apps. Built as a quiet daily companion for practice and habit-building, in Bangla and English.",
    category: "mobile",
    kind: "personal",
    platforms: ["Android"],
    tech: ["Flutter", "Dart", "Android"],
    status: "live",
    updated: "2025-01-01",
    thumbnail: "/thumbs/mumin-mate.svg",
    links: {},
    highlights: [
      "Designed and deployed end-to-end as an independent developer",
      "Islamic lifestyle platform — daily practice in your pocket",
      "Bilingual by default: বাংলা and English",
    ],
  },

  // ─── Professional · client & company work ─────────────────────────
  {
    slug: "softzino-platform",
    name: "Softzino Platform",
    tagline: "Identity, console & billing for the Softzino ERP suite.",
    description:
      "Primary engineer on the central platform behind Softzino's products — a monorepo of a console service and an identity provider (both Laravel). It provides OAuth2/OIDC single sign-on, workspace provisioning, subscription lifecycles and centralized billing, uniting Hishabi, HRMS, Jibon Sheba, Petty Cash and Accounting into one ecosystem on a database-per-tenant architecture.",
    category: "web",
    kind: "professional",
    platforms: ["Web"],
    tech: ["Laravel", "React", "Inertia.js", "TypeScript", "PostgreSQL", "Redis", "OAuth2/OIDC"],
    status: "live",
    updated: "2026-11-01",
    thumbnail: "/thumbs/softzino-platform.svg",
    links: {},
    highlights: [
      "OpenID Connect single sign-on across every Softzino product",
      "Workspace provisioning and subscription lifecycle workflows",
      "Database-per-tenant architecture with centralized billing",
      "Docker Compose stack with an nginx gateway routing by Host",
    ],
  },
  {
    slug: "hishabi",
    name: "Hishabi",
    tagline: "Multi-tenant inventory & POS platform serving real businesses.",
    description:
      "Lead developer on Hishabi — a multi-tenant inventory and POS platform for retail and pharmacy, built with Laravel and Vue 3. Multi-package architecture, B2B multi-tier pricing, tax calculation, financial ledgers and real-time reporting for ~10 active tenant environments, with authentication flowing through Softzino Platform's OIDC SSO.",
    category: "web",
    kind: "professional",
    platforms: ["Web"],
    tech: ["Laravel", "Vue 3", "Inertia.js", "TypeScript", "PostgreSQL", "Redis", "Typesense"],
    status: "live",
    updated: "2026-11-01",
    thumbnail: "/thumbs/hishabi.jpg",
    links: {
      site: "https://hishabi.com",
    },
    highlights: [
      "Multi-tenant architecture serving ~10 active tenant businesses",
      "Core transactional modules: B2B pricing, tax, ledgers, subscriptions",
      "Two-tier M2M authentication design for inter-app integration",
      "90%+ backend test coverage with PHPUnit and Pest",
    ],
  },
  {
    slug: "softzino-pay",
    name: "Softzino Pay",
    tagline: "Hosted payment service — one checkout for every Softzino product.",
    description:
      "The hosted payment service behind pay.softzino.com. Products like NeoComerz, JibonSheba and HRMS never touch a payment gateway: they open a checkout session over the API, redirect the payer to the hosted page, and wait for a signed webhook. Adding a product means registering it — not writing gateway code again. SSLCommerz and bKash settle into one shared merchant account.",
    category: "web",
    kind: "professional",
    platforms: ["Web"],
    tech: ["Laravel", "REST API", "SSLCommerz", "bKash", "Webhooks"],
    status: "live",
    updated: "2026-11-01",
    thumbnail: "/thumbs/softzino-pay.svg",
    links: {
      site: "https://pay.softzino.com",
    },
    highlights: [
      "Hosted checkout — products integrate via one API call",
      "SSLCommerz (card, bank, mobile banking) and bKash tokenized checkout",
      "Signed webhooks tell each product when payment settles",
      "client_credentials Bearer auth for merchant apps",
    ],
  },
  {
    slug: "petty-cash",
    name: "Petty Cash",
    tagline: "Petty cash management as a package, a UI and a standalone app.",
    description:
      "Softzino's petty cash module, built three ways: a Laravel package (softzino/pettycash-core on Packagist) owning the domain, a Vue-based UI package, and a standalone deployment. Integrates with Hishabi over a two-tier M2M authentication design — IP-whitelisted master-secret for tenant provisioning, per-tenant credential rotation for daily API calls.",
    category: "web",
    kind: "professional",
    platforms: ["Web"],
    tech: ["Laravel", "Package development", "Vue", "M2M auth"],
    status: "live",
    updated: "2026-11-01",
    thumbnail: "/thumbs/petty-cash.svg",
    links: {},
    highlights: [
      "Reusable Laravel package published on Packagist",
      "Two-tier M2M authentication with Hishabi integration",
      "Custom Laravel middleware over Passport/Sanctum for leaner auth",
      "Same domain, three shapes: package, UI library, standalone app",
    ],
  },
  {
    slug: "jibon-sheba",
    name: "Jibon Sheba",
    tagline: "Diagnostic management platform — founded end-to-end.",
    description:
      "Founding developer of Jibon Sheba, a diagnostic management system. Led Phase 1 from architecture through production launch: role-based access control, lab test tracking, automated workflows and patient management — then transitioned ownership to a dedicated team to focus on Hishabi. Now part of the Softzino ecosystem behind platform SSO and Softzino Pay checkout.",
    category: "web",
    kind: "professional",
    platforms: ["Web"],
    tech: ["Laravel", "Vue", "Inertia.js", "TypeScript", "PostgreSQL"],
    status: "live",
    updated: "2024-06-01",
    thumbnail: "/thumbs/jibonsheba.jpg",
    links: {
      site: "https://jibonsheba.com",
    },
    highlights: [
      "Led Phase 1 end-to-end — architecture to production launch",
      "Role-based access control and lab test tracking",
      "Automated workflows and patient management",
    ],
  },
  {
    slug: "garage-inventory",
    name: "Garage Inventory",
    tagline: "Modernizing a legacy multi-tenant codebase without breaking tenants.",
    description:
      "Took a legacy multi-tenant garage inventory codebase and refactored messy patterns into clean, maintainable modules — applying performance optimizations while preserving backward compatibility for every existing tenant. No rewrites, no downtime, just patient archaeology.",
    category: "web",
    kind: "professional",
    platforms: ["Web"],
    tech: ["Laravel", "Multi-tenancy", "Refactoring", "Performance"],
    status: "live",
    updated: "2025-06-01",
    thumbnail: "/thumbs/garage-inventory.svg",
    links: {},
    highlights: [
      "Legacy multi-tenant codebase modernization",
      "Clean, maintainable modules from messy patterns",
      "Backward compatibility preserved for existing tenants",
    ],
  },
  {
    slug: "autoofix",
    name: "AutoOfix",
    tagline: "A content-driven company site on the Nuxt 3 stack.",
    description:
      "Website for AutoOfix built on Nuxt 3 and Nuxt Content — markdown-driven pages, static generation and a clean content workflow the team can edit without touching components.",
    category: "web",
    kind: "professional",
    platforms: ["Web"],
    tech: ["Nuxt 3", "Nuxt Content", "Vue"],
    status: "live",
    updated: "2026-11-01",
    thumbnail: "/thumbs/autoofix.svg",
    links: {},
    highlights: [
      "Nuxt 3 + Nuxt Content — markdown-driven pages",
      "Content workflow the team can own without code changes",
    ],
  },
  {
    slug: "maway",
    name: "Maway",
    tagline: "Driving-school management across 3 mobile apps and 2 web panels.",
    description:
      "A driving-school management platform for Maway, deployed internationally in Denmark. Three mobile apps — school, instructor and student — plus two web applications (admin and school panel): instructors publish their skills, students book lessons from renowned schools.",
    category: "web",
    kind: "professional",
    platforms: ["Web", "Android", "iOS"],
    tech: ["Laravel", "Flutter", "MySQL", "Firebase"],
    status: "live",
    updated: "2022-11-01",
    thumbnail: "/thumbs/maway.jpg",
    links: {
      site: "https://maway.atiar.info/",
    },
    highlights: [
      "International deployment in Denmark (maway.dk)",
      "3 Flutter apps: school, instructor and student",
      "Admin and school web panels",
    ],
  },
  {
    slug: "limadi",
    name: "Limadi",
    tagline: "Fleet management with real-time tracking across 3 apps and web panels.",
    description:
      "A comprehensive fleet management system for Limadi (Denmark): three mobile apps — customer, company and driver — plus web panels, with real-time tracking and fleet operations management on a Laravel backend.",
    category: "web",
    kind: "professional",
    platforms: ["Web", "Android", "iOS"],
    tech: ["Laravel", "Flutter", "React", "MySQL", "Firebase"],
    status: "live",
    updated: "2023-02-01",
    thumbnail: "/thumbs/limadi.jpg",
    links: {
      site: "https://limadi.dk",
    },
    highlights: [
      "Real-time tracking and fleet operations management",
      "3 mobile apps: customer, company and driver",
      "Web panels on a Laravel API",
    ],
  },
  {
    slug: "fe-pay",
    name: "FE-Pay",
    tagline: "Cross-platform money transfer — app, API and admin panel.",
    description:
      "A money transfer product built end-to-end for an international client: a Flutter mobile app for users, a Laravel REST API, and a full admin panel. Payment-gateway, WebSocket and third-party integrations under the hood.",
    category: "mobile",
    kind: "professional",
    platforms: ["Android", "iOS", "Web"],
    tech: ["Laravel", "Flutter", "Dart", "REST API"],
    status: "live",
    updated: "2023-07-01",
    thumbnail: "/thumbs/fe-pay.svg",
    links: {},
    highlights: [
      "Cross-platform money transfer (Android & iOS)",
      "API + admin panel alongside the mobile app",
      "Built for an international client",
    ],
  },
  {
    slug: "gifty",
    name: "Gifty",
    tagline: "Gift-card e-commerce with customer, shop and admin panels.",
    description:
      "An e-commerce platform for gift cards: customer web storefront, shop panel and admin panel, with a mobile app alongside. Laravel API serving both web and mobile clients.",
    category: "web",
    kind: "professional",
    platforms: ["Web", "Android", "iOS"],
    tech: ["Laravel", "React", "Flutter", "MySQL"],
    status: "live",
    updated: "2023-06-01",
    thumbnail: "/thumbs/gifty.svg",
    links: {},
    highlights: [
      "Gift-card commerce: customer, shop and admin surfaces",
      "One Laravel API behind web and mobile",
    ],
  },
  {
    slug: "qetaty",
    name: "Qetaty",
    tagline: "Car-parts e-commerce for a Middle East client.",
    description:
      "E-commerce platform for car parts built for Qetaty in the Middle East: customer, shop and admin panels across mobile and web applications.",
    category: "web",
    kind: "professional",
    platforms: ["Web", "Android", "iOS"],
    tech: ["Laravel", "Flutter", "React", "MySQL"],
    status: "live",
    updated: "2023-06-01",
    thumbnail: "/thumbs/qetaty.svg",
    links: {},
    highlights: [
      "Car-parts vertical e-commerce",
      "Customer, shop and admin panels",
      "International client — Middle East",
    ],
  },
  {
    slug: "biphip",
    name: "BipHip",
    tagline: "A social platform with real-time messaging at its core.",
    description:
      "Full-featured social media application: real-time messaging over WebSocket, news feed, user profiles and social interactions — a Next.js front end on a Laravel backend.",
    category: "web",
    kind: "professional",
    platforms: ["Web"],
    tech: ["Laravel", "Next.js", "MySQL", "WebSocket"],
    status: "live",
    updated: "2023-01-01",
    thumbnail: "/thumbs/biphip.png",
    links: {
      site: "https://biphip.com",
    },
    highlights: [
      "Real-time messaging over WebSocket",
      "News feed, profiles and social interactions",
      "Next.js on a Laravel API",
    ],
  },
  {
    slug: "virtualq",
    name: "VirtualQ",
    tagline: "Virtual queue management — web, API and mobile.",
    description:
      "A queue management system that keeps people out of physical lines: a web app and API paired with a mobile app, so customers take a virtual spot and arrive when it's their turn.",
    category: "web",
    kind: "professional",
    platforms: ["Web", "Android", "iOS"],
    tech: ["Laravel", "REST API", "Flutter"],
    status: "live",
    updated: "2023-06-01",
    thumbnail: "/thumbs/virtualq.svg",
    links: {},
    highlights: [
      "Virtual queues instead of physical lines",
      "Web app + API + mobile client",
    ],
  },
  {
    slug: "fooditown",
    name: "FoodiTown",
    tagline: "Food delivery platform — four apps, one flow.",
    description:
      "An online food-delivery platform spanning the whole flow: a customer app to order, a delivery app for riders, a restaurant panel for kitchens and a full admin panel + API to run it all.",
    category: "web",
    kind: "professional",
    platforms: ["Web", "Android", "iOS"],
    tech: ["Laravel", "Flutter", "React", "REST API"],
    status: "live",
    updated: "2023-06-01",
    thumbnail: "/thumbs/fooditown.svg",
    links: {},
    highlights: [
      "Customer, delivery, restaurant and admin surfaces",
      "Order flow end-to-end: kitchen → rider → door",
    ],
  },
  {
    slug: "g-pos",
    name: "G-POS",
    tagline: "An e-commerce POS system for retail counters.",
    description:
      "A point-of-sale system for e-commerce retail: counter sales, inventory and order management in one place.",
    category: "web",
    kind: "professional",
    platforms: ["Web"],
    tech: ["PHP", "Laravel", "POS system"],
    status: "live",
    updated: "2023-06-01",
    thumbnail: "/thumbs/g-pos.svg",
    links: {},
    highlights: [
      "Counter sales and inventory in one system",
      "E-commerce order management",
    ],
  },
  {
    slug: "ibm-school",
    name: "IBM",
    tagline: "School management for Ibrahim Memorial Shikkha Niketon.",
    description:
      "A school management system for Ibrahim Memorial Shikkha Niketon. The school manages students, teachers and parents in one place — plus admissions and school events.",
    category: "web",
    kind: "professional",
    platforms: ["Web"],
    tech: ["Web application", "Admissions", "Parent portal"],
    status: "live",
    updated: "2021-12-01",
    thumbnail: "/thumbs/ibm-school.jpg",
    links: {
      site: "https://ibm.orbitsource.net/",
    },
    highlights: [
      "Students, teachers and parents managed in one system",
      "Admission and school-event management",
    ],
  },
  {
    slug: "unimass",
    name: "Unimass",
    tagline: "Corporate web presence for Unimass Holdings Ltd.",
    description:
      "Corporate portfolio site for Unimass Holdings Ltd. — creating greater value of living for clients, landowners and stakeholders since 2010, built on long-term, mutually beneficial relationships.",
    category: "web",
    kind: "professional",
    platforms: ["Web"],
    tech: ["Corporate site"],
    status: "live",
    updated: "2022-08-01",
    thumbnail: "/thumbs/unimass.jpg",
    links: {
      site: "https://unimassportfolio.atiar.info/",
    },
    highlights: [
      "Corporate presence for an established holdings company",
      "Content for clients, landowners and stakeholders",
    ],
  },
  {
    slug: "ebox-live",
    name: "Ebox-Live",
    tagline: "An FTP media server for movies, series and documentaries.",
    description:
      "An FTP media server — browse and stream free movies, TV series and documentaries. Contents are regularly updated, with the latest multimedia always available.",
    category: "web",
    kind: "professional",
    platforms: ["Web"],
    tech: ["FTP", "Media server"],
    status: "live",
    updated: "2021-06-01",
    thumbnail: "/thumbs/ebox-live.jpg",
    links: {
      site: "http://103.49.168.173/home",
    },
    highlights: [
      "Movies, TV series and documentaries in one server",
      "Regularly updated content library",
    ],
  },
  {
    slug: "rqbm",
    name: "RQBM",
    tagline: "QR-based menu and vending — order at the table, no app needed.",
    description:
      "A QR-code menu and ordering platform: guests scan, browse the menu and order — with a vending variant extending the same flow to machines.",
    category: "web",
    kind: "professional",
    platforms: ["Web"],
    tech: ["PHP", "QR ordering", "Vending"],
    status: "live",
    updated: "2023-06-01",
    thumbnail: "/thumbs/rqbm.svg",
    links: {},
    highlights: [
      "Scan-to-order flow for restaurants",
      "Vending-machine variant of the same platform",
    ],
  },
  {
    slug: "crg",
    name: "CRG",
    tagline: "House rental management — properties, tenants and payments.",
    description:
      "A house rental management system: properties, tenants, agreements and payment tracking in one place for landlords and managers.",
    category: "web",
    kind: "professional",
    platforms: ["Web"],
    tech: ["PHP", "Property management"],
    status: "live",
    updated: "2023-06-01",
    thumbnail: "/thumbs/crg.svg",
    links: {},
    highlights: [
      "Properties, tenants and payments tracked together",
      "Built for landlords and rental managers",
    ],
  },
  {
    slug: "e-touch",
    name: "E-Touch",
    tagline: "Inventory site for Etouch Engineering Ltd.",
    description:
      "An inventory website built for Etouch Engineering Ltd. — products and stock managed in one place with a public catalog front end.",
    category: "web",
    kind: "professional",
    platforms: ["Web"],
    tech: ["PHP", "Inventory"],
    status: "live",
    updated: "2023-06-01",
    thumbnail: "/thumbs/e-touch.svg",
    links: {},
    highlights: [
      "Inventory management for an engineering company",
      "Public catalog front end",
    ],
  },
];

export const statusMeta: Record<AppStatus, { label: string; dotClass: string }> = {
  live: { label: "Live", dotClass: "status-live" },
  beta: { label: "Beta", dotClass: "status-beta" },
  building: { label: "Building", dotClass: "status-building" },
};

export const categoryMeta: Record<AppCategory, { label: string }> = {
  desktop: { label: "Desktop" },
  web: { label: "Web" },
  pwa: { label: "PWA" },
  mobile: { label: "Mobile" },
  plugin: { label: "Plugin" },
};

export const kindMeta: Record<AppKind, { label: string }> = {
  personal: { label: "Personal" },
  professional: { label: "Professional" },
};

export const catalogStats = {
  shipped: apps.length,
  personal: apps.filter((a) => a.kind === "personal").length,
  professional: apps.filter((a) => a.kind === "professional").length,
};

export function getApp(slug: string): CatalogApp | undefined {
  const normalized = slug.toLowerCase();
  return apps.find((a) => a.slug.toLowerCase() === normalized);
}

export function getFeaturedApps(count = 3): CatalogApp[] {
  const personal = apps.filter((a) => a.kind === "personal");
  const featured = personal.filter((a) => a.featured);
  return (featured.length >= count ? featured : [...featured, ...personal]).slice(0, count);
}

export function getRelatedApps(slug: string, count = 3): CatalogApp[] {
  const current = getApp(slug);
  if (!current) return apps.slice(0, count);
  const others = apps.filter((a) => a.slug !== current.slug);
  // Rank: same kind first, then same category
  const scored = others.map((a) => ({
    app: a,
    score: (a.kind === current.kind ? 2 : 0) + (a.category === current.category ? 1 : 0),
  }));
  scored.sort((x, y) => y.score - x.score);
  return scored.slice(0, count).map((s) => s.app);
}
