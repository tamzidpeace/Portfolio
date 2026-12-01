import { useCallback, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { FiArrowRight, FiDownload } from "react-icons/fi";
import Type from "./Type.tsx";
import HeroBackdropCanvas from "./HeroBackdropCanvas.tsx";
import HeroStage3D from "./HeroStage3D.tsx";
import { HERO_DOMAINS, HeroDomainId } from "./heroDomains.ts";
import { profile } from "@/data/profile.ts";

function prefersReducedMotion(): boolean {
  if (
    typeof window === "undefined" ||
    typeof window.matchMedia !== "function"
  ) {
    return false;
  }
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function Hero(): React.ReactElement {
  const pointerRef = useRef({ x: 0.5, y: 0.5, active: false });
  const [reducedMotion, setReducedMotion] = useState<boolean>(
    prefersReducedMotion,
  );
  const [isPlaying, setIsPlaying] = useState<boolean>(
    () => !prefersReducedMotion(),
  );
  const [activeDomainId, setActiveDomainId] = useState<HeroDomainId>("web");

  useEffect(() => {
    if (
      typeof window === "undefined" ||
      typeof window.matchMedia !== "function"
    ) {
      return;
    }
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onChange = () => {
      setReducedMotion(mq.matches);
      if (mq.matches) {
        setIsPlaying(false);
      }
    };
    mq.addEventListener?.("change", onChange);
    return () => mq.removeEventListener?.("change", onChange);
  }, []);

  const handlePointerMove = useCallback(
    (e: React.PointerEvent<HTMLElement>) => {
      const rect = e.currentTarget.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      pointerRef.current.x = (e.clientX - rect.left) / rect.width;
      pointerRef.current.y = (e.clientY - rect.top) / rect.height;
      pointerRef.current.active = true;
    },
    [],
  );

  const handlePointerLeave = useCallback(() => {
    pointerRef.current.active = false;
  }, []);

  const handleTogglePlay = useCallback(() => {
    setIsPlaying((prev) => !prev);
  }, []);

  return (
    <section
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative overflow-hidden pt-28 pb-16 sm:pt-36 sm:pb-20"
    >
      {/* Ambient Blueprint Grid & Interactive Coordinate Lattice */}
      <div
        className="absolute inset-0 grid-lines pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute inset-x-0 top-0 h-[520px] glow-accent pointer-events-none"
        aria-hidden="true"
      />
      <HeroBackdropCanvas
        pointerRef={pointerRef}
        paused={!isPlaying || reducedMotion}
        reducedMotion={reducedMotion}
      />

      <div className="relative z-10 mx-auto w-full max-w-[1200px] px-5 sm:px-8">
        {/* Centered Editorial Top Header (zero opacity-0 on mount for instant LCP) */}
        <header className="mx-auto max-w-3xl text-center">
          <div className="flex justify-center">
            <a
              href={profile.socials.email}
              className="inline-flex items-center gap-2.5 rounded-full border border-line bg-raise/70 px-3.5 py-1.5 font-mono text-[0.7rem] tracking-[0.06em] text-mute hover:border-line-strong hover:text-ink transition-colors"
            >
              <span className="status-dot status-live" aria-hidden="true" />
              <span>Dhaka, BD · Open to collaborations</span>
            </a>
          </div>

          <h1 className="h-display mx-auto mt-6 max-w-3xl text-[2.45rem] leading-[1.04] sm:text-6xl lg:text-[4.25rem] text-ink">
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
            Software engineer crafting resilient web systems, native tools, and
            interactive experiences.
          </p>

          {/* CTA Row */}
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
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
        </header>

        {/* Open Interactive 3D Stage */}
        <div className="mt-8 sm:mt-10">
          <HeroStage3D
            domains={HERO_DOMAINS}
            activeDomainId={activeDomainId}
            onSelectDomain={setActiveDomainId}
            isPlaying={isPlaying}
            onTogglePlay={handleTogglePlay}
            reducedMotion={reducedMotion}
          />
        </div>
      </div>
    </section>
  );
}

export default Hero;
