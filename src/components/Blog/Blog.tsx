import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import BlogList from "./BlogList.tsx";
import Reveal from "@/components/ui/Reveal.tsx";
import type { BlogPostMeta } from "@/types/blog";
import usePageMeta from "@/hooks/usePageMeta.ts";

const MANIFEST_URL = "/blogs/manifest.json";

function Blog(): React.ReactElement {
  const [posts, setPosts] = useState<BlogPostMeta[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [activeTag, setActiveTag] = useState<string | null>(null);

  usePageMeta({
    title: "Writing — engineering notes",
    description:
      "Articles on software engineering — PHP internals, developer tooling, and lessons from shipping production systems.",
    path: "/blogs",
  });

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    fetch(MANIFEST_URL)
      .then((res) => {
        if (!res.ok) {
          throw new Error(`Failed to load blog manifest (${res.status})`);
        }
        return res.json() as Promise<BlogPostMeta[]>;
      })
      .then((data) => {
        if (cancelled) return;
        const sorted = [...data].sort(
          (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
        );
        setPosts(sorted);
        setError(null);
      })
      .catch((err: unknown) => {
        if (cancelled) return;
        setError(err instanceof Error ? err.message : "Failed to load posts");
      })
      .finally(() => {
        if (cancelled) return;
        setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const tags = useMemo(() => {
    const set = new Set<string>();
    posts.forEach((p) => p.tags?.forEach((t) => set.add(t)));
    return Array.from(set).sort();
  }, [posts]);

  const visiblePosts = useMemo(
    () =>
      activeTag ? posts.filter((p) => p.tags?.includes(activeTag)) : posts,
    [posts, activeTag]
  );

  return (
    <div className="pt-36 sm:pt-44">
      <div className="mx-auto w-full max-w-[1200px] px-5 sm:px-8">
        {/* Header */}
        <Reveal>
          <span className="kicker">~/blog</span>
          <h1 className="h-display text-4xl sm:text-6xl lg:text-7xl text-ink mt-7">
            Notes from the<br className="hidden sm:block" /> build log
            <span className="text-accent">.</span>
          </h1>
          <p className="mt-6 text-mute text-base sm:text-lg leading-relaxed max-w-2xl">
            Thoughts on software engineering, the apps in the catalog, and
            lessons learned shipping them.
          </p>
        </Reveal>

        {loading && (
          <div className="route-loader">
            <div className="pulse" role="status">
              <span className="sr-only">Loading…</span>
            </div>
          </div>
        )}

        {!loading && error && (
          <div className="card p-10 mt-12 text-center">
            <p className="text-warn text-base mb-5">{error}</p>
            <Link to="/" className="btn btn-ghost">
              Back to Home
            </Link>
          </div>
        )}

        {!loading && !error && posts.length === 0 && (
          <div className="card p-10 mt-12 text-center text-mute text-sm">
            No posts yet. The first ones are on the way — check back soon!
          </div>
        )}

        {!loading && !error && posts.length > 0 && (
          <>
            {/* Tag filter */}
            {tags.length > 0 && (
              <Reveal delay={100}>
                <div className="mt-10 flex flex-wrap items-center gap-2">
                  <button
                    onClick={() => setActiveTag(null)}
                    className={`chip cursor-pointer uppercase tracking-[0.12em] ${
                      activeTag === null ? "chip-active" : ""
                    }`}
                  >
                    All
                  </button>
                  {tags.map((tag) => (
                    <button
                      key={tag}
                      onClick={() => setActiveTag(activeTag === tag ? null : tag)}
                      aria-pressed={activeTag === tag}
                      className={`chip cursor-pointer ${
                        activeTag === tag ? "chip-active" : ""
                      }`}
                    >
                      #{tag}
                    </button>
                  ))}
                </div>
              </Reveal>
            )}

            <Reveal delay={150} className="mt-8">
              <BlogList posts={visiblePosts} />
            </Reveal>

            <Reveal delay={200}>
              <p className="mt-8 font-mono text-[0.7rem] text-faint">
                {visiblePosts.length} post{visiblePosts.length === 1 ? "" : "s"}
                {activeTag ? ` tagged #${activeTag}` : ""}
              </p>
            </Reveal>
          </>
        )}
      </div>
    </div>
  );
}

export default Blog;
