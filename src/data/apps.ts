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
  role?: string;
  tagline: string;
  description: string;
  category: AppCategory;
  /** professional = enterprise/client work · personal = open-source products */
  kind: AppKind;
  platforms: string[];
  tech: string[];
  status: AppStatus;
  version?: string;
  license?: string;
  updated: string; // ISO date
  featured?: boolean;
  /** True when a personal app does not yet have a dedicated public website */
  needsPublicSite?: boolean;
  /** card/detail thumbnail under /thumbs — live site screenshots or coming-soon placeholder */
  thumbnail?: string;
  links: AppLink;
  highlights?: string[];
}

/**
 * The catalog — CV-first Enterprise & Client case studies lead, followed by
 * Personal / Open-Source products strictly ordered in descending order of impact.
 */
export const apps: CatalogApp[] = [
  // ─── Professional · Enterprise & Client Systems (CV-First) ────────
  {
    slug: "hishabi",
    name: "Hishabi",
    role: "Lead Developer & Team Lead · Softzino",
    tagline:
      "Multi-tenant inventory, stock management, e-commerce & POS platform serving real retail and pharmacy businesses.",
    description:
      "Lead developer and team lead on Hishabi — Softzino's flagship multi-tenant stock management, e-commerce, and POS platform serving ~10 active retail and pharmacy tenant environments. Built on a multi-package Laravel 13 + Vue 3 + Inertia architecture with B2B multi-tier pricing, tax calculation, financial ledgers, subscriptions, POS hardware integration (barcode scanners & receipt printers), and Softzino Platform OIDC SSO.",
    category: "web",
    kind: "professional",
    platforms: ["Web", "POS Hardware"],
    tech: [
      "Laravel",
      "Vue 3",
      "Inertia.js",
      "TypeScript",
      "PostgreSQL",
      "Redis",
      "Typesense",
    ],
    status: "live",
    updated: "2026-11-01",
    featured: true,
    thumbnail: "/thumbs/hishabi.jpg",
    links: {
      site: "https://hishabi.com",
    },
    highlights: [
      "Multi-tenant inventory, stock management, e-commerce & POS serving ~10 active retail and pharmacy tenants",
      "Core transactional engine: B2B multi-tier pricing, tax rules, financial ledgers & subscription lifecycles",
      "Hardware-level retail POS integration for barcode scanners and thermal receipt printing",
      "Two-tier M2M auth, OIDC SSO integration, and 90%+ backend test coverage with PHPUnit & Pest",
    ],
  },
  {
    slug: "softzino-platform",
    name: "Softzino Platform",
    role: "Primary Architect · Softzino ERP Suite",
    tagline:
      "Central identity (OIDC SSO), workspace provisioning & billing uniting the entire Softzino ERP ecosystem.",
    description:
      "Primary engineer and architect behind Softzino's central ERP platform — a monorepo combining a console service and an OAuth2/OIDC identity provider. Powers single sign-on, automated workspace provisioning, subscription lifecycles, and centralized billing across Hishabi, HRMS, Jibon Sheba, Petty Cash, and Accounting on a database-per-tenant architecture.",
    category: "web",
    kind: "professional",
    platforms: ["Web"],
    tech: [
      "Laravel",
      "React",
      "Inertia.js",
      "TypeScript",
      "PostgreSQL",
      "Redis",
      "OAuth2/OIDC",
    ],
    status: "live",
    updated: "2026-11-01",
    featured: true,
    thumbnail: "/thumbs/softzino-platform.svg",
    links: {},
    highlights: [
      "OpenID Connect single sign-on uniting Hishabi, HRMS, Jibon Sheba, Petty Cash & Accounting",
      "Automated database-per-tenant workspace provisioning and subscription billing workflows",
      "Docker Compose + Nginx host-routing gateway engineered for multi-product isolation",
      "Centralized permission boundaries and inter-service token governance",
    ],
  },
  {
    slug: "jibon-sheba",
    name: "Jibon Sheba",
    role: "Founding Developer · Hospital & Diagnostic ERP",
    tagline:
      "Hospital and diagnostic management software — founded from Phase 1 architecture through production launch.",
    description:
      "Founding developer of Jibon Sheba, an end-to-end hospital and diagnostic center management platform. Architected and shipped Phase 1 into production: granular role-based access control, diagnostic lab test tracking, automated billing & report workflows, patient management, and clinic hardware/printer integrations — now integrated with Softzino SSO and Softzino Pay.",
    category: "web",
    kind: "professional",
    platforms: ["Web", "Clinic Hardware"],
    tech: ["Laravel", "Vue", "Inertia.js", "TypeScript", "PostgreSQL"],
    status: "live",
    updated: "2024-06-01",
    featured: true,
    thumbnail: "/thumbs/jibonsheba.jpg",
    links: {
      site: "https://jibonsheba.com",
    },
    highlights: [
      "Founded Phase 1 end-to-end — domain modeling, architecture, and production rollout",
      "Hospital & diagnostic operations: RBAC, lab test pipelines, patient records & automated reports",
      "Hardware-level integration for lab report & receipt printing workflows",
      "Transitioned cleanly to a dedicated team while remaining integrated with Softzino SSO & Pay",
    ],
  },
  {
    slug: "limadi",
    name: "Limadi",
    role: "Full-Stack Web & Flutter · Denmark",
    tagline:
      "Delivery & fleet management ecosystem across 3 mobile apps and 3 web portals with real-time GPS tracking.",
    description:
      "Built for an international client in Denmark (Genie InfoTech): a full-scale delivery and fleet management platform uniting 3 Flutter mobile applications (Customer, Company, and Driver) with 3 dedicated web portals (Customer Web, Company Web, and Admin Panel). Powered by a Laravel API, React web surfaces, and Firebase real-time dispatch & GPS tracking.",
    category: "web",
    kind: "professional",
    platforms: ["Web", "Android", "iOS"],
    tech: ["Laravel", "Flutter", "React", "MySQL", "Firebase"],
    status: "live",
    updated: "2023-02-01",
    featured: true,
    thumbnail: "/thumbs/limadi.jpg",
    links: {
      site: "https://limadi.dk",
    },
    highlights: [
      "International production deployment in Denmark (limadi.dk)",
      "3 Flutter mobile apps (Customer, Company, Driver) synchronized in real time",
      "3 web portals (Customer, Company, Admin) with live fleet & delivery tracking",
      "End-to-end dispatch, route status updates, and Firebase real-time notifications",
    ],
  },
  {
    slug: "virtualq",
    name: "VirtualQ",
    role: "Full-Stack Web, API & Flutter · Genie InfoTech",
    tagline:
      "Smart virtual queue management — web portal, REST API, display flow, and mobile app eliminating physical lines.",
    description:
      "Engineered a complete virtual queue management platform spanning a web dashboard, REST API, and Flutter mobile application. Customers join queues remotely, receive live wait-time & turn updates, and check in smoothly — replacing physical waiting rooms with a predictable digital queue flow.",
    category: "web",
    kind: "professional",
    platforms: ["Web", "Android", "iOS"],
    tech: ["Laravel", "REST API", "Flutter", "MySQL"],
    status: "live",
    updated: "2023-06-01",
    featured: true,
    thumbnail: "/thumbs/virtualq.svg",
    links: {
      site: "https://vq.atiar.info",
    },
    highlights: [
      "Eliminates physical waiting lines with remote token booking and live turn progression",
      "Unified Laravel REST API serving web counter portals and Flutter mobile clients",
      "Real-time queue status updates and multi-counter queue orchestration",
    ],
  },
  {
    slug: "maway",
    name: "Maway",
    role: "Full-Stack Web & Flutter · Denmark",
    tagline:
      "International driving-school management platform across 3 Flutter mobile apps and 2 web panels.",
    description:
      "A driving-school management ecosystem built for Maway in Denmark. Connects schools, instructors, and students across 3 Flutter mobile apps (School, Instructor, Student) and 2 web applications (Admin & School Panel) for skill listings, lesson scheduling, and bookings.",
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
      "3 Flutter mobile apps: School, Instructor, and Student",
      "Admin and school web panels backed by Laravel & Firebase",
    ],
  },
  {
    slug: "softzino-pay",
    name: "Softzino Pay",
    role: "Lead Backend Engineer · Payment Gateway",
    tagline:
      "Hosted payment service — one checkout API for every Softzino ERP product.",
    description:
      "The hosted payment service behind pay.softzino.com. Products like NeoComerz, Jibon Sheba, and HRMS never touch raw gateway code: they open a checkout session over one API, redirect the payer to the hosted checkout, and listen for signed webhooks. SSLCommerz and bKash tokenized checkout settle into one unified merchant pipeline.",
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
      "Hosted checkout — new ERP products integrate via a single API call",
      "SSLCommerz (card, bank, MFS) and bKash tokenized checkout unified",
      "Signed webhook callbacks with client_credentials Bearer authentication",
    ],
  },
  {
    slug: "biphip",
    name: "BipHip",
    role: "Full-Stack Engineer · Social Platform",
    tagline:
      "Facebook-style social media platform with real-time WebSocket messaging at its core.",
    description:
      "Full-featured social media platform built with a Next.js front end on a Laravel backend: real-time messaging over WebSocket, dynamic news feed, rich user profiles, and interactive social graphs.",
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
      "Real-time WebSocket chat and instant social notifications",
      "News feed, profiles, and community interactions",
      "Next.js client paired with a scalable Laravel API",
    ],
  },
  {
    slug: "fe-pay",
    name: "FE-Pay",
    role: "Full-Stack & Mobile Engineer · Fintech",
    tagline:
      "Cross-platform international money transfer — Flutter app, Laravel API, and admin panel.",
    description:
      "A cross-platform money transfer product built end-to-end for an international client: Flutter Android & iOS mobile app, Laravel REST API, payment-gateway & WebSocket integrations, and a full operations admin panel.",
    category: "mobile",
    kind: "professional",
    platforms: ["Android", "iOS", "Web"],
    tech: ["Laravel", "Flutter", "Dart", "REST API"],
    status: "live",
    updated: "2023-07-01",
    thumbnail: "/thumbs/fe-pay.svg",
    links: {},
    highlights: [
      "Cross-platform money transfer on Android & iOS",
      "Payment gateway, WebSocket & third-party API integrations",
      "Full admin panel for compliance and transaction oversight",
    ],
  },
  {
    slug: "gifty",
    name: "Gifty",
    role: "Full-Stack & Mobile Engineer · E-Commerce",
    tagline:
      "Gift-card e-commerce platform with customer, shop, and admin surfaces.",
    description:
      "An e-commerce platform for digital gift cards spanning a customer web storefront, shop partner panel, admin panel, and Flutter mobile app powered by one Laravel REST API.",
    category: "web",
    kind: "professional",
    platforms: ["Web", "Android", "iOS"],
    tech: ["Laravel", "React", "Flutter", "MySQL"],
    status: "live",
    updated: "2023-06-01",
    thumbnail: "/thumbs/gifty.svg",
    links: {},
    highlights: [
      "Gift-card commerce across customer, shop, and admin portals",
      "Single Laravel API powering web and Flutter mobile apps",
    ],
  },
  {
    slug: "qetaty",
    name: "Qetaty",
    role: "Full-Stack & Mobile Engineer · Middle East",
    tagline: "Car-parts vertical e-commerce for a Middle East client.",
    description:
      "Automotive parts e-commerce ecosystem built for Qetaty in the Middle East: customer, shop, and admin portals across mobile and web applications.",
    category: "web",
    kind: "professional",
    platforms: ["Web", "Android", "iOS"],
    tech: ["Laravel", "Flutter", "React", "MySQL"],
    status: "live",
    updated: "2023-06-01",
    thumbnail: "/thumbs/qetaty.svg",
    links: {},
    highlights: [
      "Automotive vertical e-commerce for a Middle East client",
      "Customer, shop, and admin portals across web & mobile",
    ],
  },
  {
    slug: "petty-cash",
    name: "Petty Cash",
    role: "Package & Platform Engineer · Softzino",
    tagline:
      "Petty cash ERP module shipped as a Packagist package, Vue UI library, and standalone app.",
    description:
      "Softzino's petty cash module engineered three ways: a reusable Laravel package (softzino/pettycash-core on Packagist) owning the domain, a Vue UI package, and a standalone deployment. Integrates with Hishabi over a custom two-tier M2M authentication protocol.",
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
      "Two-tier M2M auth integrating cleanly with Hishabi tenants",
      "One domain, three surfaces: package, UI library, standalone app",
    ],
  },
  {
    slug: "garage-inventory",
    name: "Garage Inventory",
    role: "Backend Engineer · Modernization",
    tagline:
      "Modernizing a legacy multi-tenant inventory codebase with zero tenant downtime.",
    description:
      "Refactored a legacy multi-tenant garage inventory codebase into clean, maintainable Laravel modules — delivering substantial query performance gains while preserving 100% backward compatibility for active tenants.",
    category: "web",
    kind: "professional",
    platforms: ["Web"],
    tech: ["Laravel", "Multi-tenancy", "Refactoring", "Performance"],
    status: "live",
    updated: "2025-06-01",
    thumbnail: "/thumbs/garage-inventory.svg",
    links: {},
    highlights: [
      "Zero-downtime modernization of a multi-tenant legacy codebase",
      "Clean module boundaries and database performance tuning",
    ],
  },
  {
    slug: "fooditown",
    name: "FoodiTown",
    role: "Full-Stack & Mobile Engineer · Delivery",
    tagline:
      "Food delivery ecosystem — customer, rider, kitchen, and admin apps in one flow.",
    description:
      "An online food-delivery platform covering the entire lifecycle: customer ordering app, rider delivery app, restaurant kitchen panel, and full admin portal + Laravel API.",
    category: "web",
    kind: "professional",
    platforms: ["Web", "Android", "iOS"],
    tech: ["Laravel", "Flutter", "React", "REST API"],
    status: "live",
    updated: "2023-06-01",
    thumbnail: "/thumbs/fooditown.svg",
    links: {},
    highlights: [
      "Four coordinated surfaces: Customer, Rider, Kitchen, Admin",
      "End-to-end order orchestration from kitchen to doorstep",
    ],
  },
  {
    slug: "g-pos",
    name: "G-POS",
    role: "Full-Stack Engineer · Retail POS",
    tagline: "An e-commerce point-of-sale system for retail counters.",
    description:
      "A retail point-of-sale and e-commerce system combining counter checkout, stock tracking, and online order management in one platform.",
    category: "web",
    kind: "professional",
    platforms: ["Web"],
    tech: ["PHP", "Laravel", "POS system"],
    status: "live",
    updated: "2023-06-01",
    thumbnail: "/thumbs/g-pos.svg",
    links: {},
    highlights: [
      "Counter sales and live inventory synchronized in one system",
      "Unified e-commerce and in-store order management",
    ],
  },
  {
    slug: "autoofix",
    name: "AutoOfix",
    role: "Frontend Engineer · Nuxt 3",
    tagline: "A content-driven company site on the Nuxt 3 stack.",
    description:
      "Website for AutoOfix built on Nuxt 3 and Nuxt Content — markdown-driven pages, static generation, and an effortless editing workflow.",
    category: "web",
    kind: "professional",
    platforms: ["Web"],
    tech: ["Nuxt 3", "Nuxt Content", "Vue"],
    status: "live",
    updated: "2026-11-01",
    thumbnail: "/thumbs/autoofix.svg",
    links: {},
    highlights: [
      "Nuxt 3 + Nuxt Content markdown-driven architecture",
      "Self-serve content workflow without component changes",
    ],
  },
  {
    slug: "ibm-school",
    name: "IBM",
    role: "Full-Stack Engineer · EdTech",
    tagline: "School management for Ibrahim Memorial Shikkha Niketon.",
    description:
      "A school management system for Ibrahim Memorial Shikkha Niketon handling students, teachers, parents, admissions, and school events in one platform.",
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
      "Students, teachers, and parents unified in one portal",
      "Admissions and school-event administration",
    ],
  },
  {
    slug: "unimass",
    name: "Unimass",
    role: "Web Engineer · Corporate",
    tagline: "Corporate web presence for Unimass Holdings Ltd.",
    description:
      "Corporate portfolio site for Unimass Holdings Ltd. — showcasing real-estate value for clients, landowners, and stakeholders.",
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
      "Corporate web presence for an established real-estate holdings group",
      "Tailored sections for clients, landowners, and stakeholders",
    ],
  },
  {
    slug: "ebox-live",
    name: "Ebox-Live",
    role: "Web Engineer · Media",
    tagline: "An FTP media server for movies, series, and documentaries.",
    description:
      "An FTP media portal to browse and stream movies, TV series, and documentaries with a continuously updated multimedia library.",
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
      "Movies, TV series, and documentaries indexed in one fast portal",
      "Regularly updated multimedia catalog",
    ],
  },
  {
    slug: "rqbm",
    name: "RQBM",
    role: "Backend Engineer · Hospitality & Vending",
    tagline: "QR-based menu and vending — order at the table, no app needed.",
    description:
      "A QR-code menu and ordering platform where guests scan, browse, and order instantly — extended with a vending-machine variant.",
    category: "web",
    kind: "professional",
    platforms: ["Web"],
    tech: ["PHP", "QR ordering", "Vending"],
    status: "live",
    updated: "2023-06-01",
    thumbnail: "/thumbs/rqbm.svg",
    links: {},
    highlights: [
      "Frictionless scan-to-order restaurant flow",
      "Vending-machine variant sharing the same core engine",
    ],
  },
  {
    slug: "crg",
    name: "CRG",
    role: "Full-Stack Engineer · PropTech",
    tagline: "House rental management — properties, tenants, and payments.",
    description:
      "A house rental management platform organizing properties, tenant agreements, and rent payment tracking for landlords and managers.",
    category: "web",
    kind: "professional",
    platforms: ["Web"],
    tech: ["PHP", "Property management"],
    status: "live",
    updated: "2023-06-01",
    thumbnail: "/thumbs/crg.svg",
    links: {},
    highlights: [
      "Properties, tenant records, and rent schedules in one place",
      "Purpose-built for landlords and property managers",
    ],
  },
  {
    slug: "e-touch",
    name: "E-Touch",
    role: "Full-Stack Engineer · Inventory",
    tagline: "Inventory site for Etouch Engineering Ltd.",
    description:
      "An inventory management system and public product catalog built for Etouch Engineering Ltd.",
    category: "web",
    kind: "professional",
    platforms: ["Web"],
    tech: ["PHP", "Inventory"],
    status: "live",
    updated: "2023-06-01",
    thumbnail: "/thumbs/e-touch.svg",
    links: {},
    highlights: [
      "Stock & product management for an engineering firm",
      "Public-facing catalog front end",
    ],
  },

  // ─── Personal · Open-Source Products (Descending Impact) ──────────
  {
    slug: "mumin-mate",
    name: "MuminMate",
    nativeName: "মুমিন মেট",
    role: "Creator & Maintainer · Native Android + PWA",
    tagline:
      "Automated prayer-time silent/vibrate scheduling & daily Islamic companion — zero phone rings in the masjid.",
    description:
      "MuminMate automatically switches your Android phone to silent or vibrate before each prayer begins and restores your ringer mode once prayer ends — paired with a clean Quran reader, Qibla compass, daily tracker, and bilingual বাংলা & English UI. Ships as both a native Android APK and an installable PWA.",
    category: "mobile",
    kind: "personal",
    platforms: ["Android", "PWA", "Web"],
    tech: ["Flutter", "Dart", "Android DND", "PWA", "Offline-first"],
    status: "beta",
    version: "0.1.0-beta.1",
    updated: "2026-12-25",
    featured: true,
    thumbnail: "/thumbs/mumin-mate.png",
    links: {
      site: "https://tamzidpeace.github.io/mumin-mate/",
      repo: "https://github.com/tamzidpeace/mumin-mate",
      download: "https://github.com/tamzidpeace/mumin-mate/releases",
      docs: "https://github.com/tamzidpeace/mumin-mate#readme",
    },
    highlights: [
      "Automatic prayer-time DND / vibrate scheduling with safe ringer restoration",
      "Complete Quran reader, Qibla direction, and daily worship tracking",
      "Available as both a Native Android APK and an installable Web PWA",
      "Bilingual বাংলা & English interface with zero ads or tracking",
    ],
  },
  {
    slug: "tohobil",
    name: "Tohobil",
    nativeName: "তহবিল",
    role: "Creator & Maintainer · Native Android + PWA",
    tagline:
      "Local-first personal & family finance manager — track every taka across accounts, budgets, loans & voice entry.",
    description:
      "Tohobil (formerly Hisheb) is a private, local-first personal and family expense manager built with Flutter Clean Architecture + Riverpod. Supports multi-account balances, budgets, loans, recurring bills, voice expense logging, CSV/PDF reports, and optional cloud sync — shipping as both a native Android APK and an installable PWA.",
    category: "mobile",
    kind: "personal",
    platforms: ["Android", "PWA", "Web"],
    tech: ["Flutter", "Dart", "Riverpod", "PWA", "Local-first"],
    status: "beta",
    version: "0.2.0-beta.1",
    updated: "2026-12-25",
    featured: true,
    thumbnail: "/thumbs/tohobil.png",
    links: {
      site: "https://tamzidpeace.github.io/tohobil/",
      repo: "https://github.com/tamzidpeace/tohobil-app",
      download: "https://github.com/tamzidpeace/tohobil-app/releases",
      docs: "https://github.com/tamzidpeace/tohobil-app#readme",
    },
    highlights: [
      "Local-first personal & family ledger covering accounts, budgets, loans & shopping lists",
      "Quick voice entry, recurring transactions, and visual spending analytics",
      "Available as a Native Android APK alongside an installable Web PWA",
      "Clean Architecture + Riverpod with bilingual বাংলা & English support",
    ],
  },
  {
    slug: "chirkut",
    name: "Chirkut",
    nativeName: "চিরকুট",
    role: "Creator & Maintainer · Cross-Platform Notes",
    tagline:
      "Sticky notes that stay on your device — pin floating notes, encrypt privately, trilingual across desktop, Android & PWA.",
    description:
      "Chirkut is a privacy-first sticky notes app for macOS, Linux, Windows, Android, and Web PWA. Pin floating notes above other windows, encrypt private notes individually, and write in English, Bengali, or Arabic — stored locally in SQLite (native apps) or IndexedDB (PWA) with zero account or telemetry.",
    category: "desktop",
    kind: "personal",
    platforms: ["macOS", "Linux", "Windows", "Android", "PWA"],
    tech: ["TypeScript", "Tauri", "SQLite", "IndexedDB", "PWA"],
    status: "beta",
    version: "0.1.0-beta.5",
    license: "MIT",
    updated: "2026-12-20",
    featured: true,
    thumbnail: "/thumbs/chirkut.png",
    links: {
      site: "https://tamzidpeace.github.io/chirkut/",
      repo: "https://github.com/tamzidpeace/chirkut",
      download: "https://github.com/tamzidpeace/chirkut/releases",
      docs: "https://github.com/tamzidpeace/chirkut#readme",
    },
    highlights: [
      "Pin floating sticky notes above other windows with per-note encryption",
      "Trilingual UI in English, বাংলা, and العربية with zero telemetry",
      "Local-first storage in SQLite (native macOS/Linux/Windows/Android) and IndexedDB (PWA)",
    ],
  },
  {
    slug: "agy-lens",
    name: "Agy Lens",
    role: "Creator & Maintainer · AI Observability Plugin",
    tagline:
      "Real-time AI context-window monitor, token bloat inspector & loop guardrails for Antigravity.",
    description:
      "Agy Lens is an observability cockpit and MCP plugin for Antigravity that tracks live context-window usage, quota burn rate, setup footprint (skills, rules, MCPs), cross-chat search, and configurable loop/threshold guardrails before a session degrades.",
    category: "plugin",
    kind: "personal",
    platforms: ["Antigravity", "MCP"],
    tech: ["TypeScript", "MCP", "Observability", "Plugin"],
    status: "beta",
    version: "2.0.0-beta.1",
    updated: "2026-12-26",
    featured: true,
    thumbnail: "/thumbs/agy-lens.png",
    links: {
      site: "https://tamzidpeace.github.io/agy-lens/",
      repo: "https://github.com/tamzidpeace/agy-lens",
      docs: "https://github.com/tamzidpeace/agy-lens#readme",
      download: "https://github.com/tamzidpeace/agy-lens/releases",
    },
    highlights: [
      "Live context-window meter and token bloat breakdown",
      "Cross-chat search and one-click session handoff summaries",
      "Configurable threshold alerts and agent loop guardrails",
    ],
  },
  {
    slug: "tadhkirah",
    name: "Tadhkirah",
    nativeName: "তাযকিরাহ",
    role: "Creator & Maintainer · Offline Islamic PWA",
    tagline:
      "73 concise cards of dua, ayat & hadith with meaning and source — 100% offline remembrance PWA.",
    description:
      "Tadhkirah brings 73 curated cards of daily dua, ayat, and authentic hadith organized by time of day (dawn, morning, noon, evening, night) with Bangla & English meanings and verified sources. Works 100% offline with zero ads and zero accounts.",
    category: "pwa",
    kind: "personal",
    platforms: ["Web", "PWA", "Android", "iOS"],
    tech: ["TypeScript", "PWA", "Offline-first", "Static Web"],
    status: "beta",
    version: "0.1.0-beta.2",
    updated: "2026-12-18",
    featured: true,
    thumbnail: "/thumbs/tadhkirah.png",
    links: {
      site: "https://tamzidpeace.github.io/tadhkirah/",
      repo: "https://github.com/tamzidpeace/tadhkirah",
      download: "https://github.com/tamzidpeace/tadhkirah/releases",
      docs: "https://github.com/tamzidpeace/tadhkirah#readme",
    },
    highlights: [
      "100% offline-capable PWA — works reliably without internet",
      "Calm, distraction-free layout with zero ads and zero analytics tracking",
      "Installable on Android, iOS, and desktop browsers",
    ],
  },
  {
    slug: "traceoff",
    name: "TraceOff",
    role: "Creator & Maintainer · Privacy Web Tool",
    tagline:
      "Scrub hidden GPS, EXIF & author metadata from images and PDFs — 100% in your browser.",
    description:
      "Inspect and losslessly scrub GPS coordinates, camera/device EXIF, XMP, AI & C2PA Content Credentials, and deep PDF metadata directly inside your browser. Zero uploads, zero accounts, works offline as a PWA under MIT.",
    category: "web",
    kind: "personal",
    platforms: ["Web", "Offline-ready"],
    tech: ["TypeScript", "Client-side only", "Privacy", "PWA-ready"],
    status: "live",
    license: "MIT",
    updated: "2026-12-10",
    featured: true,
    thumbnail: "/thumbs/traceoff.png",
    links: {
      site: "https://tamzidpeace.github.io/traceoff/",
      repo: "https://github.com/tamzidpeace/traceoff",
      docs: "https://github.com/tamzidpeace/traceoff#readme",
    },
    highlights: [
      "100% client-side — files never touch a remote server",
      "Scrubs hidden metadata from JPEG, PNG, WebP, and PDF",
      "Works offline right in the browser",
    ],
  },
  {
    slug: "hawa-aqi",
    name: "Hawa",
    nativeName: "হাওয়া",
    role: "Creator & Maintainer · Bilingual AQI PWA",
    tagline:
      "Live neighborhood air quality and practical health guidance in বাংলা & English.",
    description:
      "A progressive web app delivering real-time Air Quality Index readings and actionable health guidance tailored for Bangladesh. Bilingual by default, installable on any phone, and powered by Open-Meteo open data.",
    category: "pwa",
    kind: "personal",
    platforms: ["Web", "Android", "iOS"],
    tech: ["React", "Vite", "TypeScript", "PWA", "Open-Meteo API"],
    status: "live",
    updated: "2026-11-13",
    thumbnail: "/thumbs/hawa-aqi.png",
    links: {
      site: "https://hawa-aqi.vercel.app",
      repo: "https://github.com/tamzidpeace/hawa-aqi",
      docs: "https://github.com/tamzidpeace/hawa-aqi#readme",
    },
    highlights: [
      "Real-time AQI with practical health advice in বাংলা and English",
      "Installable PWA — fast and offline-tolerant after first load",
      "Powered by open air-quality telemetry (Open-Meteo)",
    ],
  },
  {
    slug: "clipo",
    name: "Clipo",
    role: "Creator & Maintainer · Native Desktop Utility",
    tagline:
      "Clipboard history & snippet manager that lives in your menubar — native Rust + Tauri v2.",
    description:
      "A cross-platform clipboard history and snippet manager built natively with Rust, Tauri v2, and Svelte 5. Searchable history, pinned snippets, and instant recall across Windows, macOS, and Linux with a tiny memory footprint.",
    category: "desktop",
    kind: "personal",
    platforms: ["Windows", "macOS", "Linux"],
    tech: ["Rust", "Tauri v2", "Svelte 5", "TypeScript"],
    status: "building",
    updated: "2026-12-26",
    thumbnail: "/thumbs/clipo.png",
    links: {
      site: "https://tamzidpeace.github.io/clipo/",
      repo: "https://github.com/tamzidpeace/clipo",
      docs: "https://github.com/tamzidpeace/clipo#readme",
      download: "https://github.com/tamzidpeace/clipo/releases",
    },
    highlights: [
      "Searchable clipboard history with pinned reusable snippets",
      "Native Rust + Tauri v2 performance with minimal RAM usage",
      "Single codebase targeting macOS, Windows, and Linux",
    ],
  },
  {
    slug: "lekhok",
    name: "Lekhok",
    nativeName: "লেখক",
    role: "Creator & Maintainer · Native Markdown Editor",
    tagline:
      "A ~6MB native, distraction-free Markdown writing studio built with Rust & Tauri v2.",
    description:
      "Lekhok is an ultra-lightweight (~6MB) native Markdown editor tuned for fast writing on macOS (including Intel Macs). Built with Rust and Tauri v2 for instant startup, clean typography, and local file ownership.",
    category: "desktop",
    kind: "personal",
    platforms: ["macOS", "Desktop"],
    tech: ["Rust", "Tauri v2", "TypeScript", "Markdown"],
    status: "beta",
    version: "0.8.0-l2",
    updated: "2026-12-26",
    thumbnail: "/thumbs/lekhok.png",
    links: {
      site: "https://tamzidpeace.github.io/lekhok/",
      repo: "https://github.com/tamzidpeace/lekhok",
      docs: "https://github.com/tamzidpeace/lekhok#readme",
      download: "https://github.com/tamzidpeace/lekhok/releases",
    },
    highlights: [
      "~6MB native binary with instant startup and low memory footprint",
      "First-class Intel Mac support via Rust + Tauri v2",
      "Distraction-free Markdown editing with local file ownership",
    ],
  },
  {
    slug: "llm-watch",
    name: "LLM Watch",
    role: "Creator & Maintainer · Native Linux Rust App",
    tagline:
      "Native Linux GTK4/libadwaita desktop monitor for AI coding usage, quotas & costs.",
    description:
      "LLM Watch is a native Rust desktop application built with GTK4 and libadwaita to track AI model usage, token spend, and rate limits across coding workflows directly from the Linux desktop.",
    category: "desktop",
    kind: "personal",
    platforms: ["Linux"],
    tech: ["Rust", "GTK4", "libadwaita", "AI Telemetry"],
    status: "beta",
    version: "0.3.0-beta.1",
    updated: "2026-12-26",
    thumbnail: "/thumbs/llm-watch.png",
    links: {
      site: "https://tamzidpeace.github.io/llm-watch/",
      repo: "https://github.com/tamzidpeace/llm-watch",
      docs: "https://github.com/tamzidpeace/llm-watch#readme",
      download: "https://github.com/tamzidpeace/llm-watch/releases",
    },
    highlights: [
      "Native GTK4 + libadwaita UI written in Rust",
      "Monitors LLM token burn, quotas, and coding session costs",
      "Fast, lightweight Linux-first developer utility",
    ],
  },
  {
    slug: "commit-craft",
    name: "CommitCraft",
    role: "Creator & Maintainer · VS Code Extension",
    tagline:
      "Stage your Git diff and let AI craft structured Conventional Commits directly inside VS Code.",
    description:
      "CommitCraft is a BYOK Visual Studio Code extension that inspects your staged Git changes (git diff --staged), generates detailed Conventional Commit messages with subject lines and bulleted reasoning using Gemini 2.5 Flash, and inserts them straight into VS Code's Source Control input box with zero proxy server.",
    category: "plugin",
    kind: "personal",
    platforms: ["VS Code", "macOS", "Windows", "Linux"],
    tech: [
      "TypeScript",
      "VS Code API",
      "Gemini 2.5 Flash",
      "simple-git",
      "Conventional Commits",
    ],
    status: "beta",
    version: "0.0.1-beta",
    license: "MIT",
    updated: "2026-12-26",
    thumbnail: "/thumbs/commit-craft.png",
    links: {
      site: "https://tamzidpeace.github.io/Commit-Craft/",
      repo: "https://github.com/tamzidpeace/Commit-Craft",
      docs: "https://github.com/tamzidpeace/Commit-Craft#readme",
      download: "https://github.com/tamzidpeace/Commit-Craft/releases/tag/v0.0.1-beta",
    },
    highlights: [
      "Reads git diff --staged exclusively and injects commits into VS Code Source Control",
      "Enforces Conventional Commits with imperative subject line and bulleted what/why body",
      "BYOK privacy-first architecture with Gemini 2.5 Flash active and multi-provider settings schema",
    ],
  },
  {
    slug: "potrika",
    name: "Potrika",
    nativeName: "পত্রিকা",
    role: "Creator & Maintainer · Static Web",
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
    thumbnail: "/thumbs/potrika.png",
    links: {
      site: "https://potrika-web.vercel.app",
      repo: "https://github.com/tamzidpeace/potrika-web",
      docs: "https://github.com/tamzidpeace/potrika-web#readme",
      download: "https://github.com/tamzidpeace/potrika-web/releases",
    },
    highlights: [
      "Ad-free reading across major Bangladeshi newspapers",
      "Hourly static rebuilds — zero database, zero tracking",
      "Open source under MIT",
    ],
  },
  {
    slug: "touch-block",
    name: "Touch Block",
    role: "Creator & Maintainer · Android Utility",
    tagline:
      "Lock the screen against stray fingers — hand your phone over safely.",
    description:
      "An Android utility that blocks accidental screen taps so you can hand your phone to a kid, show a photo, or play a video without interruptions. Configurable overlay settings and battery-friendly.",
    category: "mobile",
    kind: "personal",
    platforms: ["Android"],
    tech: ["Flutter", "Dart", "Android"],
    status: "live",
    version: "1.0.0+2",
    updated: "2026-12-26",
    thumbnail: "/thumbs/touch-block.png",
    links: {
      site: "https://tamzidpeace.github.io/touch-block/",
      repo: "https://github.com/tamzidpeace/touch-block",
      docs: "https://github.com/tamzidpeace/touch-block#readme",
      download: "https://github.com/tamzidpeace/touch-block/releases",
      privacy: "/touch-block/privacy",
    },
    highlights: [
      "One-tap full-screen touch lock with floating unlock control",
      "Configurable overlay behavior and minimal battery impact",
      "Built for handing phones safely to kids or watching videos",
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
  professional: { label: "Professional" },
  personal: { label: "Personal" },
};

export const catalogStats = {
  shipped: apps.length,
  professional: apps.filter((a) => a.kind === "professional").length,
  personal: apps.filter((a) => a.kind === "personal").length,
};

export function getApp(slug: string): CatalogApp | undefined {
  const normalized = slug.toLowerCase();
  if (normalized === "hisheb") {
    return apps.find((a) => a.slug === "tohobil");
  }
  return apps.find((a) => a.slug.toLowerCase() === normalized);
}

export function getFeaturedApps(count = 5): CatalogApp[] {
  const featured = apps.filter((a) => a.featured);
  return (featured.length >= count ? featured : [...featured, ...apps]).slice(0, count);
}

export interface JourneyChapter {
  id: string;
  kicker: string;
  title: string;
  subtitle: string;
  items: CatalogApp[];
}

const HOME_ENTERPRISE_SLUGS = [
  "hishabi",
  "softzino-platform",
  "jibon-sheba",
  "limadi",
  "virtualq",
];

const HOME_PERSONAL_SLUGS = [
  "mumin-mate",
  "tohobil",
  "chirkut",
  "tadhkirah",
  "traceoff",
];

export function getHomeJourneyChapters(): JourneyChapter[] {
  const pick = (slugs: string[]) =>
    slugs.map((s) => apps.find((a) => a.slug === s)).filter((a): a is CatalogApp => Boolean(a));

  return [
    {
      id: "enterprise",
      kicker: "chapter 01 · enterprise & client systems",
      title: "Production systems I've architected & led.",
      subtitle:
        "ERP, multi-tenant POS, stock & e-commerce, hospital diagnostics, international fleet/delivery, queue management, mobile apps & hardware integrations.",
      items: pick(HOME_ENTERPRISE_SLUGS),
    },
    {
      id: "personal",
      kicker: "chapter 02 · personal & open-source products",
      title: "Tools I build & ship independently.",
      subtitle:
        "Ranked by impact — native Android APKs, cross-platform desktop tools, and offline-first PWAs with live public websites.",
      items: pick(HOME_PERSONAL_SLUGS),
    },
  ];
}

export function getRelatedApps(slug: string, count = 3): CatalogApp[] {
  const current = getApp(slug);
  if (!current) return apps.slice(0, count);
  const others = apps.filter((a) => a.slug !== current.slug);
  const scored = others.map((a) => ({
    app: a,
    score: (a.kind === current.kind ? 2 : 0) + (a.category === current.category ? 1 : 0),
  }));
  scored.sort((x, y) => y.score - x.score);
  return scored.slice(0, count).map((s) => s.app);
}
