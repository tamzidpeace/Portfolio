import { useMemo, useState } from "react";
import { FiSearch } from "react-icons/fi";
import AppCard from "./AppCard.tsx";
import Reveal from "@/components/ui/Reveal.tsx";
import {
  apps,
  catalogStats,
  categoryMeta,
  type AppCategory,
} from "@/data/apps.ts";

type Filter = AppCategory | "all";

const filters: Filter[] = ["all", "desktop", "web", "pwa", "mobile", "plugin"];

function AppsIndex(): React.ReactElement {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<Filter>("all");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return apps.filter((app) => {
      const matchesCategory = filter === "all" || app.category === filter;
      const matchesQuery =
        q.length === 0 ||
        app.name.toLowerCase().includes(q) ||
        (app.nativeName ?? "").includes(q) ||
        app.tagline.toLowerCase().includes(q) ||
        app.tech.some((t) => t.toLowerCase().includes(q));
      return matchesCategory && matchesQuery;
    });
  }, [query, filter]);

  return (
    <section className="pt-36 pb-10 sm:pt-44">
      <div className="mx-auto w-full max-w-[1200px] px-5 sm:px-8">
        {/* Header */}
        <Reveal>
          <span className="kicker">~/catalog</span>
          <h1 className="h-display text-4xl sm:text-6xl lg:text-7xl text-ink mt-7">
            The catalog<span className="text-accent">.</span>
          </h1>
          <p className="mt-6 text-mute text-base sm:text-lg leading-relaxed max-w-2xl">
            Free and open-source software I build and maintain. Click any app
            for the full overview — repo, docs and downloads.
          </p>
        </Reveal>

        <Reveal delay={120}>
          <div className="mt-8 flex flex-wrap gap-x-8 gap-y-3 font-mono text-[0.72rem] text-faint">
            <span>
              <span className="text-accent font-semibold">
                {String(catalogStats.shipped).padStart(2, "0")}
              </span>{" "}
              shipped
            </span>
            <span>
              <span className="text-accent font-semibold">{catalogStats.pipeline}+</span> in pipeline
            </span>
            <span>
              <span className="text-accent font-semibold">∞</span> ideas
            </span>
          </div>
        </Reveal>

        {/* Toolbar: search + filters */}
        <Reveal delay={200}>
          <div className="mt-12 flex flex-col lg:flex-row lg:items-center gap-4 border-y border-line py-5">
            <label className="relative flex-1 min-w-0">
              <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-faint text-base" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="search the catalog…"
                className="w-full bg-transparent border border-line rounded-full py-2.5 pl-11 pr-4 font-mono text-sm text-ink placeholder:text-faint focus:outline-none focus:border-accent transition-colors"
                aria-label="Search apps"
              />
            </label>

            <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by category">
              {filters.map((f) => (
                <button
                  key={f}
                  onClick={() => setFilter(f)}
                  className={`chip ${filter === f ? "chip-active" : ""} cursor-pointer uppercase tracking-[0.12em]`}
                  aria-pressed={filter === f}
                >
                  {f === "all" ? "All" : categoryMeta[f].label}
                </button>
              ))}
            </div>
          </div>
        </Reveal>

        {/* Grid */}
        {filtered.length === 0 ? (
          <div className="py-24 text-center">
            <p className="font-display text-2xl text-ink">Nothing matches “{query}”.</p>
            <p className="mt-2 text-sm text-mute">Try another name or clear the filters.</p>
            <button
              onClick={() => {
                setQuery("");
                setFilter("all");
              }}
              className="btn btn-ghost mt-6"
            >
              Reset filters
            </button>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-10">
            {filtered.map((app, i) => (
              <Reveal key={app.slug} delay={(i % 3) * 80}>
                <AppCard app={app} index={apps.indexOf(app)} />
              </Reveal>
            ))}
          </div>
        )}

        {/* Pipeline note */}
        <Reveal className="mt-14">
          <div className="card p-7 sm:p-9 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5">
            <div>
              <span className="kicker mb-3">// pipeline</span>
              <p className="font-display text-xl sm:text-2xl font-semibold text-ink">
                {catalogStats.pipeline}+ more in the pipeline.
              </p>
              <p className="mt-2 text-sm text-mute leading-relaxed max-w-xl">
                The catalog grows as each app ships — new entries land here
                regularly with repo, docs and downloads.
              </p>
            </div>
            <span className="chip !text-accent !border-accent/40 whitespace-nowrap">
              ★ watch the repo
            </span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export default AppsIndex;
