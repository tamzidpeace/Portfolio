// Generates public/sitemap.xml from src/data/apps.ts + public/blogs/manifest.json.
// Runs via `npm run sitemap` (wired as prebuild). Regex-parses apps.ts to stay
// dependency-free; fallback date = today if an `updated` field can't be read.
import { readFileSync, writeFileSync } from "node:fs";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const SITE_URL = "https://curious-arafat.vercel.app";

const today = () => new Date().toISOString().slice(0, 10);

const staticRoutes = [
  { loc: "/", priority: "1.0", changefreq: "weekly" },
  { loc: "/apps", priority: "0.9", changefreq: "weekly" },
  { loc: "/blogs", priority: "0.8", changefreq: "weekly" },
  { loc: "/about", priority: "0.6", changefreq: "monthly" },
  { loc: "/resume", priority: "0.7", changefreq: "monthly" },
];

// --- apps: slug + updated per entry block ---
const appsSource = readFileSync(resolve(root, "src/data/apps.ts"), "utf8");
const appBlocks = appsSource.split(/slug:\s*"/).slice(1);
const apps = appBlocks
  .map((block) => {
    const slug = block.slice(0, block.indexOf('"'));
    const updated = block.match(/updated:\s*"(\d{4}-\d{2}-\d{2})"/);
    return { slug, lastmod: updated ? updated[1] : today() };
  })
  .filter((a) => a.slug);

// --- blog posts (internal markdown routes only) ---
const manifest = JSON.parse(
  readFileSync(resolve(root, "public/blogs/manifest.json"), "utf8"),
);
const posts = manifest
  .filter((p) => !p.externalUrl)
  .map((p) => ({
    slug: p.slug,
    lastmod: /^\d{4}-\d{2}-\d{2}$/.test(p.date) ? p.date : today(),
  }));

const urls = [
  ...staticRoutes.map((r) => ({ ...r, lastmod: today() })),
  ...apps.map((a) => ({
    loc: `/apps/${a.slug}`,
    priority: "0.7",
    changefreq: "monthly",
    lastmod: a.lastmod,
  })),
  ...posts.map((p) => ({
    loc: `/blogs/${p.slug}`,
    priority: "0.6",
    changefreq: "monthly",
    lastmod: p.lastmod,
  })),
];

const esc = (s) => s.replace(/&/g, "&amp;");
const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (u) => `  <url>
    <loc>${esc(SITE_URL + u.loc)}</loc>
    <lastmod>${u.lastmod}</lastmod>
    <changefreq>${u.changefreq}</changefreq>
    <priority>${u.priority}</priority>
  </url>`,
  )
  .join("\n")}
</urlset>
`;

writeFileSync(resolve(root, "public/sitemap.xml"), xml);
console.log(`sitemap.xml written — ${urls.length} URLs (${apps.length} apps, ${posts.length} posts)`);
