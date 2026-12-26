import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FiArrowRight, FiArrowUpRight, FiExternalLink } from "react-icons/fi";
import SectionHeader from "@/components/ui/Section.tsx";
import Reveal from "@/components/ui/Reveal.tsx";
import type { BlogPostMeta } from "@/types/blog.ts";

const MANIFEST_URL = "/blogs/manifest.json";

function formatDate(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString("en-US", {
    month: "short",
    day: "2-digit",
    year: "numeric",
  });
}

function HomePosts(): React.ReactElement {
  const [posts, setPosts] = useState<BlogPostMeta[]>([]);

  useEffect(() => {
    let cancelled = false;
    fetch(MANIFEST_URL)
      .then((res) =>
        res.ok ? (res.json() as Promise<BlogPostMeta[]>) : Promise.reject(),
      )
      .then((data) => {
        if (cancelled) return;
        const sorted = [...data].sort(
          (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime(),
        );
        setPosts(sorted.slice(0, 4));
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, []);

  const rowClassName =
    "group flex items-start sm:items-center gap-4 sm:gap-8 py-6 border-b border-line hover:border-line-strong transition-colors";

  return (
    <section className="pb-20 sm:pb-28">
      <div className="mx-auto w-full max-w-[1200px] px-5 sm:px-8">
        <div className="flex items-end justify-between gap-6">
          <SectionHeader
            kicker="~/blog — latest"
            title="From the build log."
            className="mb-0 flex-1"
          />
          <Reveal delay={150} className="hidden sm:block mb-1">
            <Link to="/blogs" className="btn btn-ghost">
              All writing <FiArrowRight className="text-base" />
            </Link>
          </Reveal>
        </div>

        {posts.length === 0 ? (
          <Reveal className="mt-10">
            <div className="card p-8 text-center text-mute text-sm">
              First posts are on the way — check back soon.
            </div>
          </Reveal>
        ) : (
          <div className="mt-4">
            {posts.map((post, i) => {
              const isExternal = Boolean(post.externalUrl);
              const inner = (
                <>
                  <span className="font-mono text-[0.7rem] text-faint w-20 sm:w-24 shrink-0 pt-1 sm:pt-0">
                    {formatDate(post.date)}
                  </span>
                  <span className="flex-1 min-w-0">
                    <span className="block font-display text-lg sm:text-2xl font-semibold tracking-tight text-ink group-hover:text-accent transition-colors leading-snug">
                      {post.title}
                    </span>
                    <span className="mt-1.5 block text-sm text-mute leading-relaxed line-clamp-2">
                      {post.excerpt}
                    </span>
                  </span>
                  <span className="hidden md:inline-flex items-center gap-1.5 font-mono text-[0.68rem] text-faint shrink-0">
                    {post.source ? (
                      <span className="chip inline-flex items-center gap-1 border-accent/35 text-accent">
                        <FiExternalLink className="text-[0.62rem]" />
                        {post.source}
                      </span>
                    ) : (
                      post.readingTime
                    )}
                  </span>
                  <FiArrowUpRight className="text-xl text-faint group-hover:text-accent group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0 mt-1 sm:mt-0" />
                </>
              );

              return (
                <Reveal key={post.slug} delay={i * 80}>
                  {isExternal && post.externalUrl ? (
                    <a
                      href={post.externalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-cursor="inspect"
                      data-cursor-label="LINKEDIN ↗"
                      className={rowClassName}
                    >
                      {inner}
                    </a>
                  ) : (
                    <Link
                      to={`/blogs/${post.slug.toLowerCase()}`}
                      data-cursor="inspect"
                      data-cursor-label="READ ↗"
                      className={rowClassName}
                    >
                      {inner}
                    </Link>
                  )}
                </Reveal>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}

export default HomePosts;
