import { Link } from "react-router-dom";
import { FiArrowUpRight } from "react-icons/fi";
import { statusMeta, categoryMeta, kindMeta, type CatalogApp } from "@/data/apps.ts";

interface AppCardProps {
  app: CatalogApp;
  index?: number;
}

function AppCard({ app, index }: AppCardProps): React.ReactElement {
  const status = statusMeta[app.status];
  // Don't repeat the category in the platform list (e.g. "Web · Web")
  const platforms = app.platforms.filter(
    (p) => p.toLowerCase() !== categoryMeta[app.category].label.toLowerCase()
  );

  return (
    <Link
      to={`/apps/${app.slug}`}
      data-cursor="inspect"
      data-cursor-label="VIEW ↗"
      className="card card-hover group flex flex-col overflow-hidden p-6 sm:p-7 h-full"
      aria-label={`${app.name} — ${app.tagline}`}
    >
      {/* Thumbnail — full-bleed to the card edges */}
      {app.thumbnail && (
        <div className="relative mb-6 -mx-6 sm:-mx-7 -mt-6 sm:-mt-7 h-40 sm:h-44 overflow-hidden border-b border-line bg-raise">
          <img
            src={app.thumbnail}
            alt=""
            loading="lazy"
            className="h-full w-full object-cover object-top opacity-95 transition-transform duration-500 group-hover:scale-[1.03]"
          />
          {app.needsPublicSite && (
            <span className="absolute right-2.5 bottom-2.5 rounded-full border border-accent/40 bg-bg/85 px-2.5 py-0.5 font-mono text-[0.58rem] uppercase tracking-[0.1em] text-accent backdrop-blur-md">
              Site planned
            </span>
          )}
        </div>
      )}

      {/* Top row: index · status */}
      <div className="flex items-center justify-between mb-5">
        <span className="font-mono text-xs text-faint">
          {typeof index === "number" ? String(index + 1).padStart(2, "0") : "///"}
        </span>
        <span className="inline-flex items-center gap-2 font-mono text-[0.68rem] uppercase tracking-[0.14em] text-mute">
          <span className={`status-dot ${status.dotClass}`} />
          {status.label}
        </span>
      </div>

      {/* Name */}
      <h3 className="font-display text-2xl font-semibold tracking-tight text-ink group-hover:text-accent transition-colors">
        {app.name}
        {app.nativeName && (
          <span className="ml-2 text-base font-normal text-mute">{app.nativeName}</span>
        )}
      </h3>
      <span className="mt-1 font-mono text-[0.68rem] uppercase tracking-[0.14em] text-faint">
        {kindMeta[app.kind].label}
        <span> · {categoryMeta[app.category].label}</span>
        {platforms.length > 0 && (
          <span> · {platforms.slice(0, 3).join(" / ")}</span>
        )}
      </span>

      {/* Tagline */}
      <p className="mt-3 text-sm text-mute leading-relaxed flex-grow">
        {app.tagline}
      </p>

      {/* Tech chips */}
      <div className="mt-5 flex flex-wrap gap-1.5">
        {app.tech.slice(0, 4).map((t) => (
          <span key={t} className="chip">{t}</span>
        ))}
        {app.tech.length > 4 && (
          <span className="chip">+{app.tech.length - 4}</span>
        )}
      </div>

      {/* Footer */}
      <div className="mt-6 pt-4 border-t border-line flex items-center justify-between">
        <span className="font-mono text-[0.68rem] text-faint">
          {app.version ? `v${app.version} · ` : ""}updated {app.updated.slice(0, 7)}
        </span>
        <FiArrowUpRight className="text-lg text-faint group-hover:text-accent group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
      </div>
    </Link>
  );
}

export default AppCard;
