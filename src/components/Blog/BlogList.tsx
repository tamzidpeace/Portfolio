import { Link } from "react-router-dom";
import { FiArrowUpRight, FiClock, FiExternalLink } from "react-icons/fi";
import type { BlogPostMeta } from "@/types/blog";

interface BlogListProps {
  posts: BlogPostMeta[];
}

function formatDate(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

function BlogList({ posts }: BlogListProps): React.ReactElement {
  const rowClassName =
    "group grid grid-cols-[auto_1fr_auto] items-baseline gap-5 sm:gap-10 py-8 border-b border-line hover:border-line-strong transition-colors";

  return (
    <div className="border-t border-line">
      {posts.map((post) => {
        const isExternal = Boolean(post.externalUrl);
        const content = (
          <>
            {/* Date */}
            <span className="font-mono text-[0.7rem] text-faint w-20 sm:w-28 shrink-0">
              {formatDate(post.date)}
            </span>

            {/* Title + 2-line overview */}
            <span className="min-w-0">
              <span className="block font-display text-xl sm:text-3xl font-semibold tracking-tight text-ink group-hover:text-accent transition-colors leading-snug">
                {post.title}
              </span>
              <span className="mt-2 block text-sm text-mute leading-relaxed line-clamp-2">
                {post.excerpt}
              </span>
              <span className="mt-3 flex flex-wrap items-center gap-2.5">
                {post.source && (
                  <span className="chip inline-flex items-center gap-1.5 border-accent/40 text-accent">
                    <FiExternalLink className="text-[0.65rem]" />
                    {post.source}
                  </span>
                )}
                {post.tags?.slice(0, 3).map((tag) => (
                  <span key={tag} className="chip">
                    #{tag}
                  </span>
                ))}
                {post.readingTime && (
                  <span className="font-mono text-[0.68rem] text-faint inline-flex items-center gap-1.5">
                    <FiClock /> {post.readingTime}
                  </span>
                )}
              </span>
            </span>

            {/* Read more */}
            <span className="inline-flex items-center gap-2 font-mono text-[0.7rem] font-semibold text-accent self-center shrink-0">
              <span className="hidden sm:inline">
                {isExternal && post.source ? `Read on ${post.source}` : "Read more"}
              </span>
              <FiArrowUpRight className="text-base group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </span>
          </>
        );

        if (isExternal && post.externalUrl) {
          return (
            <a
              key={post.slug}
              href={post.externalUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="inspect"
              data-cursor-label="LINKEDIN ↗"
              className={rowClassName}
            >
              {content}
            </a>
          );
        }

        return (
          <Link
            key={post.slug}
            to={`/blogs/${post.slug.toLowerCase()}`}
            data-cursor="inspect"
            data-cursor-label="READ ↗"
            className={rowClassName}
          >
            {content}
          </Link>
        );
      })}
    </div>
  );
}

export default BlogList;
