import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  FiArrowRight,
  FiArrowUpRight,
  FiCheck,
  FiClock,
  FiDownload,
  FiExternalLink,
} from "react-icons/fi";
import { AiFillGithub } from "react-icons/ai";
import {
  categoryMeta,
  kindMeta,
  statusMeta,
  type CatalogApp,
} from "@/data/apps.ts";

interface JourneyStopProps {
  app: CatalogApp;
  stopNumber: number;
  reverseOnDesktop: boolean;
}

function JourneyStop({
  app,
  stopNumber,
  reverseOnDesktop,
}: JourneyStopProps): React.ReactElement {
  const stopRef = useRef<HTMLElement | null>(null);
  const [stage, setStage] = useState<0 | 1 | 2>(() => {
    if (
      typeof window === "undefined" ||
      typeof IntersectionObserver === "undefined"
    ) {
      return 2;
    }
    return 0;
  });

  useEffect(() => {
    const el = stopRef.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setStage(2);
      return;
    }

    const prefersReduced =
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      setStage(2);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            if (entry.intersectionRatio >= 0.28) {
              setStage(2);
            } else {
              setStage((prev) => (prev < 1 ? 1 : prev));
            }
          }
        }
      },
      {
        threshold: [0.08, 0.28],
        rootMargin: "0px 0px -6% 0px",
      },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const status = statusMeta[app.status];
  const numberLabel = String(stopNumber).padStart(2, "0");
  const platforms = app.platforms.filter(
    (p) => p.toLowerCase() !== categoryMeta[app.category].label.toLowerCase(),
  );

  const stage1Visible = stage >= 1;
  const stage2Visible = stage >= 2;

  return (
    <article
      ref={stopRef}
      data-testid={`journey-stop-${app.slug}`}
      className="relative pl-12 sm:pl-16 lg:pl-0"
    >
      {/* Milestone node on the journey road */}
      <div
        aria-hidden="true"
        className={`absolute left-[13px] top-6 z-10 flex h-8 w-8 -translate-x-1/2 items-center justify-center rounded-full border font-mono text-[0.65rem] font-semibold transition-all duration-500 lg:left-1/2 lg:top-10 ${
          stage2Visible
            ? "border-accent bg-accent text-accent-ink shadow-[0_0_24px_var(--glow)] scale-110"
            : stage1Visible
              ? "border-accent/70 bg-card text-accent scale-105"
              : "border-line-strong bg-raise text-faint"
        }`}
      >
        {numberLabel}
      </div>

      {/* Horizontal connector tick (desktop only) */}
      <span
        aria-hidden="true"
        className={`pointer-events-none hidden lg:block absolute top-[54px] h-px w-8 transition-colors duration-500 ${
          reverseOnDesktop ? "right-1/2 mr-4" : "left-1/2 ml-4"
        } ${stage1Visible ? "bg-accent/55" : "bg-line"}`}
      />

      <div className="grid gap-6 lg:grid-cols-2 lg:gap-16 items-start">
        {/* Stage 1: Identity & Visual Thumbnail */}
        <div
          className={`transition-all duration-700 ease-out ${
            reverseOnDesktop ? "lg:order-2" : "lg:order-1"
          } ${
            stage1Visible
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-6"
          }`}
        >
          <div className="card overflow-hidden !rounded-2xl bg-card/90 backdrop-blur-sm border-line hover:border-accent/45 transition-colors group">
            {/* Browser/App Preview Frame */}
            <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-line bg-raise">
              {app.thumbnail && (
                <img
                  src={app.thumbnail}
                  alt={`${app.name} preview`}
                  loading="lazy"
                  className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
              )}
              <div className="absolute left-3 top-3 flex flex-wrap items-center gap-1.5">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-line-strong bg-bg/85 px-2.5 py-1 font-mono text-[0.62rem] uppercase tracking-[0.12em] text-ink backdrop-blur-md">
                  <span className={`status-dot ${status.dotClass}`} />
                  {status.label}
                </span>
                <span className="rounded-full border border-line-strong bg-bg/85 px-2.5 py-1 font-mono text-[0.62rem] uppercase tracking-[0.12em] text-mute backdrop-blur-md">
                  {kindMeta[app.kind].label}
                </span>
              </div>

              {app.needsPublicSite && (
                <span className="absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-full border border-accent/40 bg-bg/88 px-2.5 py-1 font-mono text-[0.6rem] uppercase tracking-[0.1em] text-accent backdrop-blur-md">
                  <FiClock className="text-[0.68rem]" /> Public site planned
                </span>
              )}
            </div>

            {/* Identity Footer */}
            <div className="p-5 sm:p-6">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-ink">
                  <Link
                    to={`/apps/${app.slug}`}
                    className="hover:text-accent transition-colors"
                  >
                    {app.name}
                  </Link>
                  {app.nativeName && (
                    <span className="ml-2.5 text-lg font-normal text-mute">
                      {app.nativeName}
                    </span>
                  )}
                </h3>
                {app.version && (
                  <span className="font-mono text-[0.68rem] text-accent">
                    v{app.version}
                  </span>
                )}
              </div>

              {app.role && (
                <p className="mt-1 font-mono text-[0.7rem] text-accent/90">
                  {app.role}
                </p>
              )}

              <p className="mt-2.5 text-sm text-mute leading-relaxed">
                {app.tagline}
              </p>

              <p className="mt-3 font-mono text-[0.66rem] uppercase tracking-[0.14em] text-faint">
                {categoryMeta[app.category].label}
                {platforms.length > 0 && ` · ${platforms.join(" / ")}`}
              </p>
            </div>
          </div>
        </div>

        {/* Stage 2: Deep Overview, Highlights, Tech Stack & Direct Links */}
        <div
          className={`transition-all duration-700 delay-150 ease-out ${
            reverseOnDesktop ? "lg:order-1" : "lg:order-2"
          } ${
            stage2Visible
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-8"
          }`}
        >
          <div className="card !rounded-2xl p-6 sm:p-7 bg-card/85 backdrop-blur-sm">
            <div className="flex items-center justify-between gap-3 mb-3">
              <span className="font-mono text-[0.68rem] uppercase tracking-[0.18em] text-accent">
                // stop {numberLabel} · overview
              </span>
              <span className="font-mono text-[0.66rem] text-faint">
                {app.updated.slice(0, 7)}
              </span>
            </div>

            <p className="text-sm sm:text-[0.95rem] leading-relaxed text-ink/90">
              {app.description}
            </p>

            {app.highlights && app.highlights.length > 0 && (
              <ul className="mt-5 space-y-2.5">
                {app.highlights.slice(0, 4).map((h) => (
                  <li
                    key={h}
                    className="flex items-start gap-2.5 text-xs sm:text-sm text-mute leading-relaxed"
                  >
                    <FiCheck className="mt-1 shrink-0 text-accent text-xs" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            )}

            {/* Tech chips */}
            <div className="mt-5 flex flex-wrap gap-1.5">
              {app.tech.map((t) => (
                <span key={t} className="chip">
                  {t}
                </span>
              ))}
            </div>

            {/* Action links */}
            <div className="mt-6 pt-5 border-t border-line flex flex-wrap items-center gap-2.5">
              {app.links.site && (
                <a
                  href={app.links.site}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-solid !py-2.5 !px-4 !text-xs"
                >
                  <FiExternalLink className="text-sm" />
                  Visit website
                  <FiArrowUpRight className="text-sm" />
                </a>
              )}

              <Link
                to={`/apps/${app.slug}`}
                className={`btn ${app.links.site ? "btn-ghost" : "btn-solid"} !py-2.5 !px-4 !text-xs`}
              >
                Case study <FiArrowRight className="text-sm" />
              </Link>

              {app.links.repo && (
                <a
                  href={app.links.repo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-ghost !py-2.5 !px-4 !text-xs"
                >
                  <AiFillGithub className="text-sm" />
                  GitHub
                </a>
              )}

              {app.links.download && !app.links.site && (
                <a
                  href={app.links.download}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-ghost !py-2.5 !px-4 !text-xs"
                >
                  <FiDownload className="text-sm" />
                  Releases
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}

interface AppJourneyProps {
  items: CatalogApp[];
  startIndex?: number;
}

function AppJourney({
  items,
  startIndex = 1,
}: AppJourneyProps): React.ReactElement {
  return (
    <div className="relative" data-testid="app-journey-track">
      {/* Continuous glowing road track spine */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-4 left-[13px] top-4 w-[2px] -translate-x-1/2 lg:left-1/2"
      >
        <div className="h-full w-full bg-gradient-to-b from-accent/60 via-line-strong to-accent/25" />
        <div
          className="absolute inset-0 opacity-45"
          style={{
            backgroundImage:
              "repeating-linear-gradient(to bottom, var(--accent) 0px, var(--accent) 6px, transparent 6px, transparent 18px)",
          }}
        />
      </div>

      <div className="space-y-14 sm:space-y-20">
        {items.map((app, i) => (
          <JourneyStop
            key={app.slug}
            app={app}
            stopNumber={startIndex + i}
            reverseOnDesktop={i % 2 === 1}
          />
        ))}
      </div>
    </div>
  );
}

export default AppJourney;
