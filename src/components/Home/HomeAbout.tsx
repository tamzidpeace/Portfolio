import { Link } from "react-router-dom";
import { FiArrowRight, FiMapPin } from "react-icons/fi";
import Reveal from "@/components/ui/Reveal.tsx";
import { profile } from "@/data/profile.ts";

/**
 * Bento-style profile strip (inspired by Portrait-style bento grids).
 */
function HomeAbout(): React.ReactElement {
  return (
    <section className="pb-20 sm:pb-28">
      <div className="mx-auto w-full max-w-[1200px] px-5 sm:px-8">
        <div className="grid md:grid-cols-3 gap-5">
          {/* Bio card — spans 2 */}
          <Reveal className="md:col-span-2">
            <div className="card p-7 sm:p-9 h-full flex flex-col">
              <span className="kicker mb-5">// who — about</span>
              <p className="text-ink text-lg sm:text-xl leading-relaxed font-light">
                AI-first full-stack engineer shipping <span className="text-accent font-medium">enterprise &amp; open-source software</span>{" "}
                since 2020 — PHP/Laravel, Node.js, NestJS, Next.js, React, Vue, and mobile. Guided by a simple
                purpose: building ethical tools that <span className="text-accent font-medium">genuinely help people</span>,
                for good in this world and the hereafter.
              </p>
              <div className="mt-auto pt-7 flex items-center justify-between flex-wrap gap-4">
                <span className="inline-flex items-center gap-2 font-mono text-[0.72rem] text-faint">
                  <FiMapPin className="text-accent" /> {profile.location} · {profile.currentRole}
                </span>
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 font-mono text-xs font-semibold text-accent hover:gap-3 transition-all"
                >
                  More about me <FiArrowRight />
                </Link>
              </div>
            </div>
          </Reveal>

          {/* Stats card */}
          <Reveal delay={100}>
            <div className="card p-7 sm:p-9 h-full flex flex-col justify-between gap-6">
              <span className="kicker">// numbers</span>
              <div className="space-y-6">
                {profile.stats.map((s) => (
                  <div key={s.label} className="flex items-baseline gap-4">
                    <span className="font-display text-4xl sm:text-5xl font-semibold text-accent tracking-tight">
                      {s.value}
                    </span>
                    <span className="font-mono text-[0.72rem] uppercase tracking-[0.16em] text-mute">
                      {s.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          {/* Stack card — spans 2 */}
          <Reveal delay={150} className="md:col-span-2">
            <div className="card p-7 sm:p-9 h-full">
              <span className="kicker mb-6">// daily drivers</span>
              <div className="flex flex-wrap gap-2">
                {[...profile.stack.languages.slice(0, 4), ...profile.stack.frameworks.slice(0, 8), ...profile.stack.craft.slice(0, 3)].map(
                  (tech) => (
                    <span key={tech} className="chip">{tech}</span>
                  )
                )}
              </div>
              <p className="mt-6 font-mono text-[0.72rem] text-faint leading-relaxed">
                Also fluent in agentic AI workflows — Claude Code, Codex &amp; MCP orchestration.
              </p>
            </div>
          </Reveal>

          {/* CTA card */}
          <Reveal delay={250}>
            <Link
              to="/blogs"
              className="card card-hover p-7 sm:p-9 h-full flex flex-col justify-between group"
            >
              <span className="kicker">// writing</span>
              <div>
                <p className="font-display text-xl sm:text-2xl font-semibold text-ink leading-snug group-hover:text-accent transition-colors">
                  Notes from the build log.
                </p>
                <p className="mt-3 text-sm text-mute leading-relaxed">
                  Lessons, post-mortems &amp; field notes — published as I ship.
                </p>
                <span className="mt-6 inline-flex items-center gap-2 font-mono text-xs font-semibold text-accent">
                  Read the blog <FiArrowRight />
                </span>
              </div>
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export default HomeAbout;
