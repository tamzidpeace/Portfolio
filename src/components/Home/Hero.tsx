import { Link } from "react-router-dom";
import { FiArrowRight, FiDownload } from "react-icons/fi";
import Type from "./Type.tsx";
import { profile } from "@/data/profile.ts";
import { catalogStats } from "@/data/apps.ts";

function Hero(): React.ReactElement {
  return (
    <section className="relative overflow-hidden pt-28 pb-16 sm:pt-36 sm:pb-24">
      {/* Subtle Blueprint Grid & Top Accent Glow over the global Cosmic 0/1 Canvas */}
      <div
        className="absolute inset-0 grid-lines pointer-events-none opacity-65"
        aria-hidden="true"
      />
      <div
        className="absolute inset-x-0 top-0 h-[520px] glow-accent pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto w-full max-w-[1200px] px-5 sm:px-8">
        {/* Centered Editorial Top Header (zero opacity-0 on mount for instant LCP) */}
        <header className="mx-auto max-w-3xl text-center">
          <div className="flex justify-center">
            <a
              href={profile.socials.email}
              className="inline-flex items-center gap-2.5 rounded-full border border-line bg-raise/70 px-3.5 py-1.5 font-mono text-[0.7rem] tracking-[0.06em] text-mute hover:border-line-strong hover:text-ink transition-colors backdrop-blur-sm"
            >
              <span className="status-dot status-live" aria-hidden="true" />
              <span>Dhaka, BD · Open to collaborations</span>
            </a>
          </div>

          <h1 className="h-display mx-auto mt-6 max-w-3xl text-[2.45rem] leading-[1.04] sm:text-6xl lg:text-[4.35rem] text-ink">
            {profile.headline[0]}{" "}
            <span className="u-accent text-accent">{profile.headline[1]}</span>{" "}
            <br className="hidden sm:inline" />
            {profile.headline[2]}
          </h1>

          <div className="mt-5 flex items-center justify-center gap-2 font-mono text-sm sm:text-base text-mute">
            <span className="text-accent" aria-hidden="true">
              &gt;
            </span>
            <Type />
            <span
              className="cursor-blink inline-block w-2 h-4 bg-accent"
              aria-hidden="true"
            />
          </div>

          <p className="mx-auto mt-4 max-w-xl text-sm sm:text-base leading-relaxed text-mute">
            Full-stack &amp; mobile engineer shipping enterprise ERP, POS,
            hospital, and delivery platforms alongside open-source tools.
          </p>

          {/* CTA Row */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link to="/apps" className="btn btn-solid">
              Explore apps <FiArrowRight className="text-base" />
            </Link>
            <a
              href={profile.cvUrl}
              target="_blank"
              rel="noreferrer"
              className="btn btn-ghost"
            >
              <FiDownload className="text-base" /> Download CV
            </a>
          </div>

          {/* Crisp Signal Metrics Strip */}
          <div className="mx-auto mt-10 grid max-w-2xl grid-cols-3 divide-x divide-line rounded-2xl border border-line bg-card/65 py-4 backdrop-blur-md">
            <div className="px-3">
              <div className="font-display text-2xl sm:text-3xl font-semibold text-ink tabular-nums">
                {catalogStats.professional}
              </div>
              <div className="mt-0.5 font-mono text-[0.62rem] sm:text-[0.68rem] uppercase tracking-[0.14em] text-faint">
                Enterprise Systems
              </div>
            </div>
            <div className="px-3">
              <div className="font-display text-2xl sm:text-3xl font-semibold text-accent tabular-nums">
                {catalogStats.personal}
              </div>
              <div className="mt-0.5 font-mono text-[0.62rem] sm:text-[0.68rem] uppercase tracking-[0.14em] text-faint">
                Personal Products
              </div>
            </div>
            <div className="px-3">
              <div className="font-display text-2xl sm:text-3xl font-semibold text-ink tabular-nums">
                {catalogStats.shipped}
              </div>
              <div className="mt-0.5 font-mono text-[0.62rem] sm:text-[0.68rem] uppercase tracking-[0.14em] text-faint">
                Total Shipped
              </div>
            </div>
          </div>
        </header>
      </div>
    </section>
  );
}

export default Hero;
