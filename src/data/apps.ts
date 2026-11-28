export type AppStatus = "live" | "beta" | "building";

export type AppCategory = "desktop" | "web" | "pwa" | "mobile" | "plugin";

export interface AppLink {
  repo: string;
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
  platforms: string[];
  tech: string[];
  status: AppStatus;
  version?: string;
  license?: string;
  updated: string; // ISO date
  featured?: boolean;
  links: AppLink;
  highlights?: string[];
}

/**
 * The catalog. Add a new entry here whenever a new app ships —
 * the index and detail pages render straight from this file.
 */
export const apps: CatalogApp[] = [
  {
    slug: "clipo",
    name: "Clipo",
    tagline: "Clipboard history & snippet manager that lives in your menubar.",
    description:
      "A cross-platform clipboard history and snippet manager. Paste smarter: searchable history, pinned snippets, and instant recall across Windows, macOS and Linux — built natively with Tauri v2.",
    category: "desktop",
    platforms: ["Windows", "macOS", "Linux"],
    tech: ["Rust", "Tauri v2", "Svelte 5", "TypeScript"],
    status: "building",
    updated: "2026-11-26",
    featured: true,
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
    platforms: ["Web"],
    tech: ["TypeScript", "Static site", "Hourly rebuilds"],
    status: "beta",
    version: "0.0.1-beta",
    license: "MIT",
    updated: "2026-11-28",
    featured: true,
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
    platforms: ["Web", "Offline-ready"],
    tech: ["TypeScript", "Client-side only", "PWA-ready"],
    status: "live",
    updated: "2026-11-26",
    featured: true,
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
    platforms: ["Web", "Android", "iOS"],
    tech: ["React", "Vite", "TypeScript", "PWA", "Open-Meteo API"],
    status: "live",
    updated: "2026-11-13",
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
    platforms: ["Antigravity"],
    tech: ["HTML", "TypeScript", "Editor tooling"],
    status: "live",
    updated: "2026-11-26",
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
    platforms: ["Android"],
    tech: ["Flutter", "Dart", "Android"],
    status: "live",
    version: "1.0.0",
    updated: "2026-09-16",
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
    platforms: ["Web"],
    tech: ["TypeScript"],
    status: "building",
    updated: "2026-11-01",
    links: {
      repo: "https://github.com/tamzidpeace/lekhok",
    },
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

export const catalogStats = {
  shipped: apps.length,
  pipeline: 300,
};

export function getApp(slug: string): CatalogApp | undefined {
  const normalized = slug.toLowerCase();
  return apps.find((a) => a.slug.toLowerCase() === normalized);
}

export function getFeaturedApps(count = 3): CatalogApp[] {
  const featured = apps.filter((a) => a.featured);
  return (featured.length >= count ? featured : [...featured, ...apps]).slice(0, count);
}

export function getRelatedApps(slug: string, count = 3): CatalogApp[] {
  const current = getApp(slug);
  if (!current) return apps.slice(0, count);
  const sameCategory = apps.filter(
    (a) => a.slug !== current.slug && a.category === current.category
  );
  const others = apps.filter(
    (a) => a.slug !== current.slug && a.category !== current.category
  );
  return [...sameCategory, ...others].slice(0, count);
}
