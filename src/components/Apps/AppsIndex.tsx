import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { FiBriefcase, FiCode, FiGrid, FiMap, FiSearch } from "react-icons/fi";
import AppCard from "./AppCard.tsx";
import AppJourney from "./AppJourney.tsx";
import Reveal from "@/components/ui/Reveal.tsx";
import {
  apps,
  catalogStats,
  categoryMeta,
  type AppCategory,
  type AppKind,
} from "@/data/apps.ts";
import usePageMeta from "@/hooks/usePageMeta.ts";

type Filter = AppCategory | "all";
type ViewMode = "journey" | "grid";

const filters: Filter[] = ["all", "web", "mobile", "desktop", "pwa", "plugin"];

const kindTabs: { id: AppKind; label: string; icon: React.ReactNode }[] = [
  {
    id: "professional",
    label: "Professional",
    icon: <FiBriefcase className="text-xs" />,
  },
  {
    id: "personal",
    label: "Personal",
    icon: <FiCode className="text-xs" />,
  },
];

function AppsIndex(): React.ReactElement {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<Filter>("all");
  const [kind, setKind] = useState<AppKind>("professional");
  const [viewMode, setViewMode] = useState<ViewMode>("journey");
  const [showFloating, setShowFloating] = useState(false);

  const sectionRef = useRef<HTMLElement | null>(null);
  const topSwitcherRef = useRef<HTMLDivElement | null>(null);
  const contentStartRef = useRef<HTMLDivElement | null>(null);

  usePageMeta({
    title: "The catalog — enterprise systems & open-source apps",
    description: `${catalogStats.shipped} shipped projects — ${catalogStats.professional} enterprise/client systems and ${catalogStats.personal} open-source apps by Arafat Kamal.`,
    path: "/apps",
  });

  // Track scroll position so the floating bottom switcher appears once the user
  // scrolls past the top category switcher while still inside the catalog section.
  useEffect(() => {
    if (typeof window === "undefined") return;

    const updateFloating = () => {
      const topEl = topSwitcherRef.current;
      const sectionEl = sectionRef.current;
      if (!topEl || !sectionEl) return;

      const topRect = topEl.getBoundingClientRect();
      const sectionRect = sectionEl.getBoundingClientRect();

      const passedTopSwitcher = topRect.bottom < 72;
      const stillInCatalog = sectionRect.bottom > 180;
      setShowFloating(passedTopSwitcher && stillInCatalog);
    };

    updateFloating();
    window.addEventListener("scroll", updateFloating, { passive: true });
    window.addEventListener("resize", updateFloating);
    return () => {
      window.removeEventListener("scroll", updateFloating);
      window.removeEventListener("resize", updateFloating);
    };
  }, []);

  const kindApps = useMemo(
    () => apps.filter((app) => app.kind === kind),
    [kind],
  );

  // Only show category chips relevant to the active kind (or "all")
  const availableFilters = useMemo(() => {
    const present = new Set(kindApps.map((a) => a.category));
    return filters.filter((f) => f === "all" || present.has(f));
  }, [kindApps]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return kindApps.filter((app) => {
      const matchesCategory = filter === "all" || app.category === filter;
      const matchesQuery =
        q.length === 0 ||
        app.name.toLowerCase().includes(q) ||
        (app.nativeName ?? "").includes(q) ||
        (app.role ?? "").toLowerCase().includes(q) ||
        app.tagline.toLowerCase().includes(q) ||
        app.tech.some((t) => t.toLowerCase().includes(q));
      return matchesCategory && matchesQuery;
    });
  }, [kindApps, query, filter]);

  const kindCount = (id: AppKind): number =>
    id === "professional" ? catalogStats.professional : catalogStats.personal;

  const handleSelectKind = useCallback(
    (nextKind: AppKind, scrollToStart = false) => {
      if (nextKind !== kind) {
        setKind(nextKind);
        // Reset category filter if the target kind has no projects in that category
        if (
          filter !== "all" &&
          !apps.some((a) => a.kind === nextKind && a.category === filter)
        ) {
          setFilter("all");
        }
      }
      if (scrollToStart && typeof contentStartRef.current?.scrollIntoView === "function") {
        contentStartRef.current.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }
    },
    [kind, filter],
  );

  return (
    <section ref={sectionRef} className="pt-32 pb-16 sm:pt-40">
      <div className="mx-auto w-full max-w-[1200px] px-5 sm:px-8">
        {/* Top Primary Category Switcher: Professional / Personal */}
        <div
          ref={topSwitcherRef}
          className="flex flex-wrap items-center justify-between gap-4 pb-8 border-b border-line"
        >
          <span className="kicker">~/catalog</span>

          <div
            className="inline-flex items-center rounded-full border border-line-strong bg-raise/85 p-1 backdrop-blur-md"
            role="tablist"
            aria-label="Catalog category"
          >
            {kindTabs.map((t) => {
              const active = kind === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => handleSelectKind(t.id, false)}
                  className={`inline-flex items-center gap-2 rounded-full px-4 sm:px-5 py-2 font-mono text-xs uppercase tracking-[0.12em] transition-all cursor-pointer ${
                    active
                      ? "bg-accent text-accent-ink font-semibold shadow-[0_6px_20px_-6px_var(--glow)]"
                      : "text-mute hover:text-ink"
                  }`}
                >
                  {t.icon}
                  <span>{t.label}</span>
                  <span
                    className={`text-[0.65rem] tabular-nums ${
                      active ? "text-accent-ink/80" : "text-faint"
                    }`}
                  >
                    {String(kindCount(t.id)).padStart(2, "0")}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Header */}
        <Reveal>
          <h1 className="h-display text-4xl sm:text-6xl lg:text-7xl text-ink mt-8">
            {kind === "professional" ? "Professional work" : "Personal apps"}
            <span className="text-accent">.</span>
          </h1>
          <p className="mt-5 text-mute text-base sm:text-lg leading-relaxed max-w-2xl">
            {kind === "professional"
              ? "Enterprise ERP, multi-tenant POS, hospital diagnostics, international fleet & delivery systems, and full-stack client builds."
              : "Independent open-source products ranked by impact — native Android APKs, desktop utilities, and offline-first PWAs."}
          </p>
        </Reveal>

        {/* Toolbar: search + category filters + Journey/Grid toggle */}
        <div
          ref={contentStartRef}
          className="scroll-mt-24 mt-10 flex flex-col gap-4 border-y border-line py-5"
        >
          <div className="flex flex-col sm:flex-row sm:items-center gap-3">
            <label className="relative flex-1 min-w-0">
              <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-faint text-base" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={`search ${kind} projects…`}
                className="w-full bg-transparent border border-line rounded-full py-2.5 pl-11 pr-4 font-mono text-sm text-ink placeholder:text-faint focus:outline-none focus:border-accent transition-colors"
                aria-label="Search apps"
              />
            </label>

            <div
              className="inline-flex items-center self-start sm:self-auto rounded-full border border-line bg-raise/70 p-1 shrink-0"
              role="group"
              aria-label="Catalog view mode"
            >
              <button
                type="button"
                onClick={() => setViewMode("journey")}
                aria-pressed={viewMode === "journey"}
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 font-mono text-[0.68rem] uppercase tracking-[0.1em] transition-colors cursor-pointer ${
                  viewMode === "journey"
                    ? "bg-accent text-accent-ink font-semibold"
                    : "text-mute hover:text-ink"
                }`}
              >
                <FiMap className="text-xs" /> Journey
              </button>
              <button
                type="button"
                onClick={() => setViewMode("grid")}
                aria-pressed={viewMode === "grid"}
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 font-mono text-[0.68rem] uppercase tracking-[0.1em] transition-colors cursor-pointer ${
                  viewMode === "grid"
                    ? "bg-accent text-accent-ink font-semibold"
                    : "text-mute hover:text-ink"
                }`}
              >
                <FiGrid className="text-xs" /> Grid
              </button>
            </div>
          </div>

          {availableFilters.length > 2 && (
            <div
              className="flex flex-wrap gap-2"
              role="group"
              aria-label="Filter by category"
            >
              {availableFilters.map((f) => (
                <button
                  key={f}
                  type="button"
                  onClick={() => setFilter(f)}
                  className={`chip ${filter === f ? "chip-active" : ""} cursor-pointer uppercase tracking-[0.12em]`}
                  aria-pressed={filter === f}
                >
                  {f === "all" ? "All" : categoryMeta[f].label}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Content: Journey (default) or Grid */}
        {filtered.length === 0 ? (
          <div className="py-24 text-center">
            <p className="font-display text-2xl text-ink">
              Nothing matches “{query}”.
            </p>
            <p className="mt-2 text-sm text-mute">
              Try another keyword or switch category below.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setFilter("all");
              }}
              className="btn btn-ghost mt-6"
            >
              Reset filters
            </button>
          </div>
        ) : viewMode === "journey" ? (
          <div className="mt-12 sm:mt-14">
            <AppJourney key={kind} items={filtered} />
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-10">
            {filtered.map((app, i) => (
              <AppCard key={app.slug} app={app} index={i} />
            ))}
          </div>
        )}
      </div>

      {/* Floating bottom Professional <-> Personal switcher on scroll */}
      <div
        data-testid="floating-kind-switcher"
        data-visible={showFloating ? "true" : "false"}
        aria-hidden={!showFloating}
        className={`fixed bottom-5 left-1/2 z-40 -translate-x-1/2 transition-all duration-300 ease-out ${
          showFloating
            ? "opacity-100 translate-y-0 pointer-events-auto"
            : "opacity-0 translate-y-5 pointer-events-none"
        }`}
      >
        <div
          role="group"
          aria-label="Floating category switcher"
          className="inline-flex items-center gap-1 rounded-full border border-line-strong bg-bg/92 p-1.5 shadow-[0_18px_40px_-10px_rgba(0,0,0,0.7)] backdrop-blur-xl"
        >
          {kindTabs.map((t) => {
            const active = kind === t.id;
            return (
              <button
                key={t.id}
                type="button"
                tabIndex={showFloating ? 0 : -1}
                aria-pressed={active}
                onClick={() => handleSelectKind(t.id, true)}
                className={`inline-flex items-center gap-2 rounded-full px-4 sm:px-5 py-2 font-mono text-xs uppercase tracking-[0.12em] transition-all cursor-pointer ${
                  active
                    ? "bg-accent text-accent-ink font-semibold shadow-[0_4px_16px_-4px_var(--glow)]"
                    : "text-mute hover:text-ink"
                }`}
              >
                {t.icon}
                <span>{t.label}</span>
                <span
                  className={`text-[0.62rem] tabular-nums ${
                    active ? "text-accent-ink/80" : "text-faint"
                  }`}
                >
                  {String(kindCount(t.id)).padStart(2, "0")}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default AppsIndex;
