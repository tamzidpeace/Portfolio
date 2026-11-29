// Central site identity used for SEO/canonical URLs. Update the domain here
// (and in index.html) when arafatpeace.xyz is renewed.
export const SITE_URL = "https://curious-arafat.vercel.app";
export const SITE_NAME = "Arafat Kamal";
export const SITE_TITLE = "Arafat Kamal — Software Engineer & Open-Source Builder";
export const SITE_DESCRIPTION =
  "Full-stack engineer shipping 60+ projects across ERP, POS, e-commerce and fintech — plus a catalog of free, open-source apps for desktop, web and mobile.";
export const DEFAULT_OG_IMAGE = "/og/og-default.png";
export const TWITTER_HANDLE = "arafat_kamal_";

/** Absolute URL for a root-relative path, for canonical/og tags. */
export function absoluteUrl(path: string): string {
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}
