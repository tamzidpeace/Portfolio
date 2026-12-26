import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { FiArrowLeft, FiArrowUpRight, FiClock, FiExternalLink } from "react-icons/fi";
import BlogMarkdown from "./BlogMarkdown.tsx";
import type { BlogPostMeta } from "@/types/blog";
import usePageMeta from "@/hooks/usePageMeta.ts";
import { SITE_URL } from "@/data/site.ts";

const MANIFEST_URL = "/blogs/manifest.json";

function formatDate(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

function BlogPost(): React.ReactElement {
  const { slug } = useParams<{ slug: string }>();
  const [meta, setMeta] = useState<BlogPostMeta | null>(null);
  const [content, setContent] = useState<string>("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [progress, setProgress] = useState(0);

  usePageMeta(
    meta
      ? {
          title: meta.title,
          description: meta.excerpt,
          path: `/blogs/${meta.slug}`,
          type: "article",
          publishedTime: meta.date,
          jsonLd: {
            "@context": "https://schema.org",
            "@type": "BlogPosting",
            headline: meta.title,
            datePublished: meta.date,
            author: { "@type": "Person", name: "Arafat Kamal", url: SITE_URL },
          },
        }
      : { title: "Writing", path: "/blogs", noindex: true },
  );

  // Reading progress bar
  useEffect(() => {
    const onScroll = () => {
      const total = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(total > 0 ? Math.min(1, window.scrollY / total) : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!slug) {
      setError("No post specified.");
      setLoading(false);
      return;
    }

    let cancelled = false;
    setLoading(true);
    setError(null);
    setContent("");
    setMeta(null);

    fetch(MANIFEST_URL)
      .then((res) => {
        if (!res.ok) throw new Error(`Failed to load manifest (${res.status})`);
        return res.json() as Promise<BlogPostMeta[]>;
      })
      .then((manifest) => {
        const normalizedSlug = slug.toLowerCase();
        const found = manifest.find((p) => p.slug.toLowerCase() === normalizedSlug);
        if (!found) throw new Error("Post not found");
        if (cancelled) return;
        setMeta(found);
        if (!found.file) return undefined;
        return fetch(found.file);
      })
      .then((res) => {
        if (!res) return undefined;
        if (!res.ok) throw new Error(`Failed to load post (${res.status})`);
        return res.text();
      })
      .then((text) => {
        if (cancelled || text === undefined) return;
        setContent(text);
      })
      .catch((err: unknown) => {
        if (cancelled) return;
        setError(err instanceof Error ? err.message : "Failed to load post");
      })
      .finally(() => {
        if (cancelled) return;
        setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [slug]);

  return (
    <div className="pt-32 sm:pt-40 pb-10">
      {/* Reading progress */}
      <div
        className="fixed top-16 left-0 right-0 h-[2px] z-40 origin-left"
        style={{ transform: `scaleX(${progress})`, background: "var(--accent)" }}
        aria-hidden="true"
      />

      <div className="mx-auto w-full max-w-[760px] px-5 sm:px-8">
        {loading && (
          <div className="route-loader">
            <div className="pulse" role="status">
              <span className="sr-only">Loading…</span>
            </div>
          </div>
        )}

        {!loading && error && (
          <div className="text-center py-16">
            <p className="font-mono text-xs text-faint mb-5">
              {error === "Post not found" ? "404" : "error"}
            </p>
            <h2 className="h-display text-3xl sm:text-4xl text-ink mb-4">
              {error === "Post not found" ? "Post not found." : "Something went wrong."}
            </h2>
            <p className="text-mute mb-8">{error}</p>
            <Link to="/blogs" className="btn btn-ghost">
              <FiArrowLeft /> Back to all posts
            </Link>
          </div>
        )}

        {!loading && !error && meta && (
          <article>
            {/* Back link */}
            <Link
              to="/blogs"
              className="inline-flex items-center gap-2 font-mono text-xs text-faint hover:text-accent transition-colors"
            >
              <FiArrowLeft /> ~/blog
            </Link>

            {/* Post header */}
            <header className="mt-8 mb-12 pb-10 border-b border-line">
              <h1 className="h-display text-3xl sm:text-5xl text-ink leading-tight">
                {meta.title}
              </h1>

              <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 font-mono text-[0.72rem] text-faint">
                <span className="text-accent">{formatDate(meta.date)}</span>
                {meta.readingTime && (
                  <span className="inline-flex items-center gap-1.5">
                    <FiClock /> {meta.readingTime}
                  </span>
                )}
              </div>

              {meta.tags?.length > 0 && (
                <div className="flex flex-wrap items-center gap-2 mt-5">
                  {meta.tags.map((tag) => (
                    <span key={tag} className="chip">#{tag}</span>
                  ))}
                </div>
              )}
            </header>

            {/* Markdown content or external redirect card */}
            {meta.externalUrl && !content ? (
              <div className="card p-7 sm:p-9">
                <p className="text-ink/90 text-base sm:text-lg leading-relaxed">
                  {meta.excerpt}
                </p>
                <a
                  href={meta.externalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-solid mt-6"
                >
                  <FiExternalLink className="text-base" />
                  Read full post on {meta.source ?? "external site"}
                  <FiArrowUpRight className="text-base" />
                </a>
              </div>
            ) : (
              <div data-cursor="prose">
                <BlogMarkdown content={content} />
              </div>
            )}

            {/* Footer nav */}
            <div className="mt-16 pt-8 border-t border-line flex flex-wrap items-center justify-between gap-4">
              <Link
                to="/blogs"
                className="inline-flex items-center gap-2 font-mono text-xs font-semibold text-accent"
              >
                <FiArrowLeft /> All posts
              </Link>
              <p className="font-mono text-[0.7rem] text-faint">
                written by Arafat Kamal
              </p>
            </div>
          </article>
        )}
      </div>
    </div>
  );
}

export default BlogPost;
