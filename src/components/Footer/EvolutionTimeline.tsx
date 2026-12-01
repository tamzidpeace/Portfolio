import React, { useEffect, useRef, useState } from "react";
import { FiChevronLeft, FiChevronRight, FiPause, FiPlay, FiRotateCcw } from "react-icons/fi";
import { CS_ERAS, ROLE_CSS_VAR } from "@/data/csEvolution.ts";
import EraScene3D from "./EraScene3D.tsx";

interface EvolutionTimelineProps {
  activeIndex: number;
  onSelectIndex: (index: number) => void;
  onInspectInShell?: (eraId: string) => void;
}

const AUTO_ADVANCE_MS = 4800;
const TOTAL_TICKS = 48; // 7 milestones spaced every 8 ticks: 0, 8, 16, 24, 32, 40, 48

function prefersReducedMotion(): boolean {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
    return false;
  }
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

const EvolutionTimeline: React.FC<EvolutionTimelineProps> = ({
  activeIndex,
  onSelectIndex,
  onInspectInShell,
}) => {
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const [reducedMotion, setReducedMotion] = useState<boolean>(prefersReducedMotion);
  const [inView, setInView] = useState(false);
  const [isPlaying, setIsPlaying] = useState<boolean>(() => !prefersReducedMotion());
  const [isHoverPaused, setIsHoverPaused] = useState(false);

  const era = CS_ERAS[activeIndex] ?? CS_ERAS[0];
  const accentColor = ROLE_CSS_VAR[era.accentRole];

  // Track prefers-reduced-motion changes
  useEffect(() => {
    if (typeof window === "undefined" || typeof window.matchMedia !== "function") return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onChange = () => {
      setReducedMotion(mq.matches);
      if (mq.matches) setIsPlaying(false);
    };
    mq.addEventListener?.("change", onChange);
    return () => mq.removeEventListener?.("change", onChange);
  }, []);

  // Scroll-triggered awakening when footer enters viewport
  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver !== "function") {
      setInView(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setInView(true);
          }
        }
      },
      { threshold: 0.15 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Auto-advance timer when in view & playing
  useEffect(() => {
    if (!inView || !isPlaying || isHoverPaused || reducedMotion) return;
    const id = window.setInterval(() => {
      onSelectIndex((activeIndex + 1) % CS_ERAS.length);
    }, AUTO_ADVANCE_MS);
    return () => window.clearInterval(id);
  }, [activeIndex, inView, isPlaying, isHoverPaused, reducedMotion, onSelectIndex]);

  const stepBy = (delta: number) => {
    setIsPlaying(false);
    const next = (activeIndex + delta + CS_ERAS.length) % CS_ERAS.length;
    onSelectIndex(next);
  };

  const handleRulerKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      stepBy(1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      stepBy(-1);
    } else if (e.key === "Home") {
      e.preventDefault();
      setIsPlaying(false);
      onSelectIndex(0);
    } else if (e.key === "End") {
      e.preventDefault();
      setIsPlaying(false);
      onSelectIndex(CS_ERAS.length - 1);
    }
  };

  const progressPct = (activeIndex / (CS_ERAS.length - 1)) * 100;

  return (
    <section
      ref={sectionRef}
      aria-label="Interactive evolution of computer science timeline"
      onMouseEnter={() => setIsHoverPaused(true)}
      onMouseLeave={() => setIsHoverPaused(false)}
      className={`card relative overflow-hidden p-5 sm:p-8 lg:p-10 transition-all duration-700 ${
        inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
      }`}
    >
      {/* Atmospheric top spotlight (Resend / Daylight cue) */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-56 transition-all duration-500"
        style={{
          background: `radial-gradient(ellipse 65% 80% at 50% 0%, color-mix(in srgb, ${accentColor} 15%, transparent), transparent 75%)`,
        }}
        aria-hidden="true"
      />

      <div className="relative">
        {/* Top bar: kicker + story title + playback controls */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 pb-6 border-b border-line">
          <div>
            <span className="kicker mb-3">1843 → now · evolution of computation</span>
            <h3 className="h-display text-2xl sm:text-3xl text-ink">
              How code evolved from{" "}
              <span className="text-accent">brass gears</span> to{" "}
              <span className="text-magic">reasoning AI</span>.
            </h3>
          </div>

          {/* Playback + Step Controls (WCAG 2.2.2 pause control) */}
          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setIsPlaying((p) => !p)}
              className="chip inline-flex items-center gap-1.5 px-3 py-1.5 text-ink hover:border-accent cursor-pointer"
              aria-label={isPlaying ? "Pause timeline animation" : "Play timeline animation"}
            >
              {isPlaying ? <FiPause className="text-xs" /> : <FiPlay className="text-xs" />}
              <span>{isPlaying ? "Pause" : "Play"}</span>
            </button>

            <button
              type="button"
              onClick={() => stepBy(-1)}
              className="chip inline-flex items-center justify-center p-1.5 text-ink cursor-pointer"
              aria-label="Previous computing era"
            >
              <FiChevronLeft className="text-sm" />
            </button>
            <button
              type="button"
              onClick={() => stepBy(1)}
              className="chip inline-flex items-center justify-center p-1.5 text-ink cursor-pointer"
              aria-label="Next computing era"
            >
              <FiChevronRight className="text-sm" />
            </button>

            <button
              type="button"
              onClick={() => {
                onSelectIndex(0);
                if (!reducedMotion) setIsPlaying(true);
              }}
              className="chip inline-flex items-center gap-1.5 px-2.5 py-1.5 cursor-pointer"
              aria-label="Replay evolution from 1843"
            >
              <FiRotateCcw className="text-xs" />
              <span>Replay</span>
            </button>
          </div>
        </div>

        {/* Precision Ruler Scrubber (V7 + Grok inspired) */}
        <div
          role="tablist"
          aria-label="Computer science eras"
          onKeyDown={handleRulerKeyDown}
          className="relative py-6 border-b border-line select-none"
        >
          {/* Ruler tick marks */}
          <div className="relative h-8 flex items-end justify-between px-1" aria-hidden="true">
            {/* Illuminated progress line behind ticks */}
            <div className="pointer-events-none absolute left-1 right-1 bottom-0 h-[2px] bg-line">
              <div
                className="h-full transition-all duration-500 ease-out"
                style={{
                  width: `${progressPct}%`,
                  backgroundColor: accentColor,
                }}
              />
            </div>

            {Array.from({ length: TOTAL_TICKS + 1 }, (_, tick) => {
              const isMilestone = tick % 8 === 0;
              const milestoneIdx = tick / 8;
              const isPastOrCurrent = milestoneIdx <= activeIndex;
              const isCurrent = isMilestone && milestoneIdx === activeIndex;
              return (
                <span
                  key={tick}
                  className="w-[1.5px] transition-all duration-300"
                  style={{
                    height: isCurrent ? "26px" : isMilestone ? "20px" : tick % 4 === 0 ? "12px" : "7px",
                    backgroundColor: isCurrent
                      ? accentColor
                      : isMilestone && isPastOrCurrent
                        ? accentColor
                        : "var(--line-strong)",
                    opacity: isCurrent ? 1 : isMilestone ? 0.85 : 0.45,
                  }}
                />
              );
            })}
          </div>

          {/* Clickable Era Nodes */}
          <div className="mt-3 flex sm:grid sm:grid-cols-7 gap-2 overflow-x-auto pb-1 sm:pb-0 snap-x">
            {CS_ERAS.map((item, idx) => {
              const selected = idx === activeIndex;
              const itemColor = ROLE_CSS_VAR[item.accentRole];
              return (
                <button
                  key={item.id}
                  role="tab"
                  type="button"
                  aria-selected={selected}
                  onClick={() => {
                    setIsPlaying(false);
                    onSelectIndex(idx);
                  }}
                  className={`group shrink-0 snap-start flex flex-col items-start rounded-xl px-2.5 sm:px-2 py-1.5 text-left transition-colors cursor-pointer ${
                    selected ? "bg-raise border border-line-strong" : "border border-transparent hover:bg-raise/50"
                  }`}
                >
                  <span className="inline-flex items-center gap-1.5 font-mono text-[0.65rem] sm:text-[0.68rem] font-semibold whitespace-nowrap">
                    <span
                      className={`inline-flex h-3 w-3 shrink-0 items-center justify-center rounded-[3px] border transition-all ${
                        selected ? "scale-105" : "opacity-60 group-hover:opacity-100"
                      }`}
                      style={{
                        borderColor: selected ? itemColor : "var(--line-strong)",
                        backgroundColor: selected
                          ? `color-mix(in srgb, ${itemColor} 20%, transparent)`
                          : "transparent",
                      }}
                    >
                      <span
                        className="h-1 w-1 rounded-full"
                        style={{ backgroundColor: selected ? itemColor : "var(--faint)" }}
                      />
                    </span>
                    <span style={{ color: selected ? itemColor : "var(--mute)" }}>
                      {item.year}
                    </span>
                  </span>
                  <span
                    className={`mt-0.5 block font-mono text-[0.6rem] sm:text-[0.62rem] whitespace-nowrap sm:truncate sm:w-full ${
                      selected ? "text-ink" : "text-faint group-hover:text-mute"
                    }`}
                  >
                    {item.shortLabel}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Split Storytelling Stage: 3D Motion Graphic (left) + Narrative & Telemetry (right) */}
        <div className="grid lg:grid-cols-[1.1fr_1fr] gap-7 lg:gap-10 pt-7 items-center">
          <EraScene3D
            era={era}
            isPlaying={isPlaying && inView && !isHoverPaused}
            reducedMotion={reducedMotion}
          />

          <div key={era.id} className="cs-story-enter min-w-0 flex flex-col justify-between">
            <div className="min-w-0">
              {/* Continuity Bridge Pill */}
              <div className="flex flex-wrap items-center gap-2 mb-3">
                <span
                  className="chip font-semibold"
                  style={{
                    color: accentColor,
                    borderColor: `color-mix(in srgb, ${accentColor} 45%, transparent)`,
                    backgroundColor: `color-mix(in srgb, ${accentColor} 10%, transparent)`,
                  }}
                >
                  {era.evolvesFrom}
                </span>
                <span className="font-mono text-[0.68rem] text-faint">
                  {era.pioneers}
                </span>
              </div>

              <h4 className="h-display text-xl sm:text-2xl text-ink">
                {era.title}
              </h4>

              <p className="mt-3 text-sm sm:text-[0.95rem] leading-relaxed text-mute">
                {era.story}
              </p>

              {/* Authentic Era Code / Logic Artifact */}
              <div className="mt-4 min-w-0 rounded-xl border border-line bg-raise/80 px-3.5 py-2.5">
                <div className="flex items-center justify-between gap-2 font-mono text-[0.6rem] uppercase tracking-[0.14em] text-faint mb-1">
                  <span className="truncate">{era.codeLabel}</span>
                  {onInspectInShell && (
                    <button
                      type="button"
                      onClick={() => onInspectInShell(era.id)}
                      className="shrink-0 text-accent hover:underline cursor-pointer normal-case tracking-normal"
                    >
                      $ era {era.year.toLowerCase()}
                    </button>
                  )}
                </div>
                <code className="block max-w-full font-mono text-[0.72rem] text-ink overflow-x-auto whitespace-nowrap">
                  {era.codeArtifact}
                </code>
              </div>
            </div>

            {/* 3-Column Telemetry Grid */}
            <div className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-4 border-t border-line">
              {era.telemetry.map((m) => (
                <div key={m.label} className="min-w-0 rounded-xl border border-line bg-bg/60 px-3 py-2">
                  <div className="font-mono text-[0.58rem] uppercase tracking-[0.14em] text-faint">
                    {m.label}
                  </div>
                  <div className="mt-1 font-mono text-[0.68rem] font-medium text-ink leading-snug break-words">
                    {m.value}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default EvolutionTimeline;
