import { useEffect } from "react";
import {
  SITE_URL,
  SITE_NAME,
  SITE_TITLE,
  SITE_DESCRIPTION,
  DEFAULT_OG_IMAGE,
  TWITTER_HANDLE,
  absoluteUrl,
} from "@/data/site.ts";

export type PageMeta = {
  /** Page title; ` — ${SITE_NAME}` is appended when `fullTitle` is false. */
  title: string;
  description?: string;
  /** Canonical path starting with "/", defaults to the current pathname. */
  path?: string;
  /** OG/Twitter image, root-relative ("/thumbs/x.png") or absolute. */
  image?: string;
  /** og:type, defaults to "website". */
  type?: "website" | "article";
  /** article:published_time for type "article". */
  publishedTime?: string;
  /** Skip ` — Arafat Kamal` suffix for already-complete titles. */
  fullTitle?: boolean;
  /** Emit <meta name="robots" content="noindex"> (soft-404 states). */
  noindex?: boolean;
  /** JSON-LD structured data object(s) injected for this page. */
  jsonLd?: Record<string, unknown> | Record<string, unknown>[];
};

function upsertMeta(attr: "name" | "property", key: string, content: string): void {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

function upsertCanonical(href: string): void {
  let el = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!el) {
    el = document.createElement("link");
    el.setAttribute("rel", "canonical");
    document.head.appendChild(el);
  }
  el.setAttribute("href", href);
}

const toAbsolute = (image: string): string =>
  image.startsWith("http") ? image : absoluteUrl(image);

/**
 * Per-route SEO: title, description, canonical, Open Graph, Twitter cards,
 * optional robots noindex and JSON-LD. Safe for SPA routes — crawlers that
 * render JS (Google) get accurate per-route metadata; social scrapers fall
 * back to the static tags in index.html.
 */
export default function usePageMeta(meta: PageMeta): void {
  const key = JSON.stringify(meta);

  useEffect(() => {
    const m: PageMeta = JSON.parse(key);
    const title = m.fullTitle ? m.title : `${m.title} — ${SITE_NAME}`;

    document.title = title;
    upsertMeta("name", "description", m.description ?? SITE_DESCRIPTION);
    upsertCanonical(absoluteUrl(m.path ?? window.location.pathname));

    const image = toAbsolute(m.image ?? DEFAULT_OG_IMAGE);
    upsertMeta("property", "og:title", title);
    upsertMeta("property", "og:description", m.description ?? SITE_DESCRIPTION);
    upsertMeta("property", "og:type", m.type ?? "website");
    upsertMeta("property", "og:url", absoluteUrl(m.path ?? window.location.pathname));
    upsertMeta("property", "og:site_name", SITE_NAME);
    upsertMeta("property", "og:image", image);
    if (m.type === "article" && m.publishedTime) {
      upsertMeta("property", "article:published_time", m.publishedTime);
    }

    upsertMeta("name", "twitter:card", "summary_large_image");
    upsertMeta("name", "twitter:site", `@${TWITTER_HANDLE}`);
    upsertMeta("name", "twitter:title", title);
    upsertMeta("name", "twitter:description", m.description ?? SITE_DESCRIPTION);
    upsertMeta("name", "twitter:image", image);

    upsertMeta("name", "robots", m.noindex ? "noindex, follow" : "index, follow");

    // JSON-LD: one managed script tag, removed when the page unmounts/changes.
    const existing = document.head.querySelectorAll('script[data-page-jsonld="true"]');
    existing.forEach((el) => el.remove());
    if (m.jsonLd) {
      const blocks = Array.isArray(m.jsonLd) ? m.jsonLd : [m.jsonLd];
      for (const block of blocks) {
        const script = document.createElement("script");
        script.type = "application/ld+json";
        script.setAttribute("data-page-jsonld", "true");
        script.textContent = JSON.stringify(block);
        document.head.appendChild(script);
      }
    }
  }, [key]);
}

export const personJsonLd = (): Record<string, unknown> => ({
  "@context": "https://schema.org",
  "@type": "Person",
  name: SITE_NAME,
  url: SITE_URL,
  jobTitle: "Software Engineer",
  sameAs: [
    "https://github.com/tamzidpeace",
    "https://www.linkedin.com/in/arafat-kamal-8a7184194/",
    "https://twitter.com/arafat_kamal_",
  ],
});
