import { Link, useParams } from "react-router-dom";
import {
  FiArrowLeft,
  FiArrowUpRight,
  FiBookOpen,
  FiDownload,
  FiExternalLink,
  FiShield,
  FiCheck,
  FiLock,
} from "react-icons/fi";
import { AiFillGithub } from "react-icons/ai";
import AppCard from "./AppCard.tsx";
import Reveal from "@/components/ui/Reveal.tsx";
import {
  getApp,
  getRelatedApps,
  statusMeta,
  categoryMeta,
  kindMeta,
  type CatalogApp,
} from "@/data/apps.ts";
import usePageMeta from "@/hooks/usePageMeta.ts";
import { SITE_URL, absoluteUrl } from "@/data/site.ts";

function ActionLink({
  href,
  icon,
  children,
  primary = false,
}: {
  href: string;
  icon: React.ReactNode;
  children: React.ReactNode;
  primary?: boolean;
}) {
  const external = href.startsWith("http");
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={`btn ${primary ? "btn-solid" : "btn-ghost"}`}
    >
      {icon} {children}
      {external && <FiArrowUpRight className="text-sm opacity-70" />}
    </a>
  );
}

function formatUpdated(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });
}

function MetaRow({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div className="flex items-center justify-between gap-4 py-2.5 border-b border-line last:border-b-0">
      <span className="font-mono text-[0.68rem] uppercase tracking-[0.16em] text-faint shrink-0">
        {label}
      </span>
      <span className="text-sm text-ink text-right">{value}</span>
    </div>
  );
}

function AppDetailView({ app }: { app: CatalogApp }): React.ReactElement {
  const status = statusMeta[app.status];
  const related = getRelatedApps(app.slug, 3);
  return (
    <div className="pt-32 sm:pt-40">
      <div className="mx-auto w-full max-w-[1200px] px-5 sm:px-8">
        {/* Breadcrumb */}
        <Reveal>
          <Link
            to="/apps"
            className="inline-flex items-center gap-2 font-mono text-xs text-faint hover:text-accent transition-colors"
          >
            <FiArrowLeft /> ~/catalog
          </Link>
        </Reveal>

        {/* Header */}
        <Reveal delay={80}>
          <div className="mt-8 flex flex-wrap items-center gap-2.5">
            <span className="chip inline-flex items-center gap-2">
              <span className={`status-dot ${status.dotClass}`} /> {status.label}
            </span>
            <span className="chip">{categoryMeta[app.category].label}</span>
            {app.version && <span className="chip">v{app.version}</span>}
            {app.license && <span className="chip">{app.license} license</span>}
          </div>

          <h1 className="h-display text-4xl sm:text-6xl lg:text-7xl text-ink mt-7">
            {app.name}
            {app.nativeName && (
              <span className="ml-4 text-2xl sm:text-4xl text-mute font-normal">
                {app.nativeName}
              </span>
            )}
          </h1>
          {app.role && (
            <p className="mt-3 font-mono text-xs sm:text-sm text-accent">
              {app.role}
            </p>
          )}
          <p className="mt-4 text-mute text-lg sm:text-xl max-w-2xl leading-relaxed">
            {app.tagline}
          </p>

          {/* Thumbnail banner */}
          {app.thumbnail && (
            <div className="mt-9 card overflow-hidden !rounded-2xl bg-raise">
              <img
                src={app.thumbnail}
                alt={`${app.name} preview`}
                className="aspect-[16/10] max-h-[460px] w-full object-cover object-top"
              />
            </div>
          )}
        </Reveal>

        {/* Action buttons — or an overview-only note when there's nothing to link */}
        <Reveal delay={160}>
          <div className="mt-9 flex flex-wrap items-center gap-3">
            {/* Primary action: live public website when available, otherwise GitHub repo */}
            {app.links.site ? (
              <ActionLink href={app.links.site} icon={<FiExternalLink className="text-base" />} primary>
                Visit website
              </ActionLink>
            ) : (
              app.links.repo && (
                <ActionLink href={app.links.repo} icon={<AiFillGithub className="text-base" />} primary>
                  GitHub repo
                </ActionLink>
              )
            )}
            {app.links.repo && app.links.site && (
              <ActionLink href={app.links.repo} icon={<AiFillGithub className="text-base" />}>
                GitHub repo
              </ActionLink>
            )}
            {app.links.download && (
              <ActionLink href={app.links.download} icon={<FiDownload className="text-base" />}>
                Download
              </ActionLink>
            )}
            {app.links.docs && (
              <ActionLink href={app.links.docs} icon={<FiBookOpen className="text-base" />}>
                Documentation
              </ActionLink>
            )}
            {app.links.privacy && (
              <ActionLink href={app.links.privacy} icon={<FiShield className="text-base" />}>
                Privacy
              </ActionLink>
            )}
            {app.needsPublicSite && (
              <span className="chip inline-flex items-center gap-2 text-accent border-accent/35">
                Public website coming soon
              </span>
            )}
            {!app.links.repo && !app.links.site && (
              <span className="chip inline-flex items-center gap-2">
                <FiLock className="text-accent" /> No public link — overview only
              </span>
            )}
          </div>
        </Reveal>

        {/* Body: description + meta sidebar */}
        <div className="mt-14 grid lg:grid-cols-[1fr_320px] gap-10 lg:gap-14">
          <div>
            <Reveal>
              <h2 className="font-mono text-[0.7rem] uppercase tracking-[0.2em] text-faint mb-4">
                // overview
              </h2>
              <p className="text-ink/90 text-base sm:text-lg leading-relaxed">
                {app.description}
              </p>
            </Reveal>

            {app.highlights && app.highlights.length > 0 && (
              <Reveal delay={100}>
                <h2 className="font-mono text-[0.7rem] uppercase tracking-[0.2em] text-faint mt-12 mb-5">
                  // highlights
                </h2>
                <ul className="space-y-3.5">
                  {app.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-3 text-mute">
                      <FiCheck className="text-accent text-base mt-1 shrink-0" />
                      <span className="leading-relaxed">{h}</span>
                    </li>
                  ))}
                </ul>
              </Reveal>
            )}

            <Reveal delay={150}>
              <h2 className="font-mono text-[0.7rem] uppercase tracking-[0.2em] text-faint mt-12 mb-5">
                // built with
              </h2>
              <div className="flex flex-wrap gap-2">
                {app.tech.map((t) => (
                  <span key={t} className="chip">{t}</span>
                ))}
              </div>
            </Reveal>
          </div>

          {/* Meta sidebar */}
          <Reveal delay={200}>
            <aside className="card p-6 lg:sticky lg:top-24">
              <h3 className="font-mono text-[0.7rem] uppercase tracking-[0.2em] text-faint mb-4">
                // meta
              </h3>
              <MetaRow
                label="Status"
                value={
                  <span className="inline-flex items-center gap-2">
                    <span className={`status-dot ${status.dotClass}`} /> {status.label}
                  </span>
                }
              />
              <MetaRow label="Type" value={kindMeta[app.kind].label} />
              <MetaRow label="Version" value={app.version ? `v${app.version}` : "—"} />
              <MetaRow
                label="License"
                value={app.license ?? (app.kind === "professional" ? "Client project" : "Open source")}
              />
              <MetaRow label="Platforms" value={app.platforms.join(", ")} />
              <MetaRow label="Updated" value={formatUpdated(app.updated)} />
            </aside>
          </Reveal>
        </div>

        {/* Related */}
        <div className="mt-20 pt-14 border-t border-line">
          <Reveal>
            <div className="flex items-end justify-between gap-6 mb-10">
              <h2 className="h-display text-2xl sm:text-4xl text-ink">
                More from the catalog<span className="text-accent">.</span>
              </h2>
              <Link
                to="/apps"
                className="font-mono text-xs font-semibold text-accent inline-flex items-center gap-2 hover:gap-3 transition-all shrink-0"
              >
                view all <FiArrowUpRight />
              </Link>
            </div>
          </Reveal>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {related.map((a, i) => (
              <Reveal key={a.slug} delay={i * 80}>
                <AppCard app={a} />
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function AppDetail(): React.ReactElement {
  const { slug } = useParams<{ slug: string }>();
  const app = slug ? getApp(slug) : undefined;

  usePageMeta(
    app
      ? {
          title: `${app.name}${app.nativeName ? ` · ${app.nativeName}` : ""}`,
          description: app.tagline,
          path: `/apps/${app.slug}`,
          // Social scrapers can't render SVG cards — fall back to the default PNG
          image:
            app.thumbnail && !app.thumbnail.endsWith(".svg")
              ? app.thumbnail
              : undefined,
          jsonLd: {
            "@context": "https://schema.org",
            "@type": "SoftwareApplication",
            name: app.name,
            applicationCategory: categoryMeta[app.category].label,
            operatingSystem: app.platforms.join(", "),
            description: app.description,
            image: app.thumbnail ? absoluteUrl(app.thumbnail) : undefined,
            url: absoluteUrl(`/apps/${app.slug}`),
            author: { "@type": "Person", name: "Arafat Kamal", url: SITE_URL },
          },
        }
      : {
          title: "This app isn't in the catalog",
          noindex: true,
          path: slug ? `/apps/${slug}` : "/apps",
        },
  );

  if (!app) {
    return (
      <div className="pt-40 pb-24 text-center">
        <p className="font-mono text-xs text-faint mb-4">404</p>
        <h1 className="h-display text-3xl sm:text-5xl text-ink">
          This app isn't in the catalog<span className="text-accent">.</span>
        </h1>
        <p className="mt-4 text-mute">It may not be published yet — check back soon.</p>
        <Link to="/apps" className="btn btn-solid mt-8">
          <FiArrowLeft /> Back to catalog
        </Link>
      </div>
    );
  }

  return <AppDetailView key={app.slug} app={app} />;
}

export default AppDetail;
