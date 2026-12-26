import { useEffect, useRef } from "react";

interface Star {
  x: number;
  y: number;
  radius: number;
  vx: number;
  vy: number;
  alpha: number;
  phase: number;
  twinkleSpeed: number;
  tint: "ink" | "accent" | "info";
}

interface BinaryGlyph {
  x: number;
  y: number;
  vy: number;
  vx: number;
  bit: "0" | "1";
  size: number;
  alpha: number;
  flipCooldown: number;
  accent: boolean;
}

const FRAME_INTERVAL_MS = 1000 / 24; // ~24fps throttled for low CPU & battery

function prefersReducedMotion(): boolean {
  if (
    typeof window === "undefined" ||
    typeof window.matchMedia !== "function"
  ) {
    return false;
  }
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/**
 * Global fixed cosmic starfield + subtle floating 0/1 binary glyphs.
 * Theme-aware (dark & light), ~24fps throttled, pauses when tab is hidden,
 * and falls back to a calm static frame under prefers-reduced-motion.
 */
function CosmicBinaryCanvas(): React.ReactElement {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (typeof navigator !== "undefined" && /jsdom/i.test(navigator.userAgent)) {
      return;
    }

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const readPalette = () => {
      const root = document.documentElement;
      const isLight = root.classList.contains("light");
      const styles = getComputedStyle(root);
      return {
        isLight,
        accent: styles.getPropertyValue("--accent").trim() || (isLight ? "#0b9e56" : "#46e08c"),
        info: styles.getPropertyValue("--info").trim() || (isLight ? "#2563eb" : "#6ea8fe"),
        ink: styles.getPropertyValue("--ink").trim() || (isLight ? "#16161a" : "#f0f0ec"),
        faint: styles.getPropertyValue("--faint").trim() || (isLight ? "#8d8d96" : "#64646e"),
      };
    };

    let palette = readPalette();
    let width = window.innerWidth;
    let height = window.innerHeight;
    let stars: Star[] = [];
    let glyphs: BinaryGlyph[] = [];
    let rafId = 0;
    let lastDraw = 0;
    let reduced = prefersReducedMotion();

    const seedScene = (w: number, h: number) => {
      const compact = w < 640;
      const starCount = compact ? 52 : 92;
      const glyphCount = compact ? 16 : 28;

      stars = Array.from({ length: starCount }, (_, i) => {
        const tier = i % 3; // 0 = far, 1 = mid, 2 = near
        const radius = tier === 0 ? 0.65 : tier === 1 ? 1.05 : 1.55;
        const speed = tier === 0 ? 0.05 : tier === 1 ? 0.11 : 0.18;
        return {
          x: Math.random() * w,
          y: Math.random() * h,
          radius,
          vx: -speed * (0.45 + Math.random() * 0.5),
          vy: -speed * (0.65 + Math.random() * 0.6),
          alpha: tier === 0 ? 0.24 : tier === 1 ? 0.42 : 0.65,
          phase: Math.random() * Math.PI * 2,
          twinkleSpeed: 0.0008 + Math.random() * 0.0014,
          tint: i % 9 === 0 ? "accent" : i % 11 === 0 ? "info" : "ink",
        };
      });

      glyphs = Array.from({ length: glyphCount }, (_, i) => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.08,
        vy: -(0.12 + Math.random() * 0.2),
        bit: i % 2 === 0 ? "0" : "1",
        size: 10 + (i % 3) * 2,
        alpha: 0.065 + (i % 4) * 0.022,
        flipCooldown: 140 + Math.floor(Math.random() * 260),
        accent: i % 3 === 0,
      }));
    };

    const resize = () => {
      width = Math.max(1, window.innerWidth);
      height = Math.max(1, window.innerHeight);
      const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      seedScene(width, height);
    };

    resize();

    const drawFrame = (now: number, step: boolean) => {
      ctx.clearRect(0, 0, width, height);

      // Soft cosmic nebula vignette
      const topGlow = ctx.createRadialGradient(
        width * 0.5,
        height * 0.08,
        0,
        width * 0.5,
        height * 0.08,
        Math.max(width, height) * 0.68,
      );
      if (palette.isLight) {
        topGlow.addColorStop(0, "rgba(11, 158, 86, 0.06)");
        topGlow.addColorStop(0.55, "rgba(37, 99, 235, 0.025)");
        topGlow.addColorStop(1, "transparent");
      } else {
        topGlow.addColorStop(0, "rgba(70, 224, 140, 0.08)");
        topGlow.addColorStop(0.45, "rgba(110, 168, 254, 0.04)");
        topGlow.addColorStop(1, "transparent");
      }
      ctx.fillStyle = topGlow;
      ctx.fillRect(0, 0, width, height);

      const lowerGlow = ctx.createRadialGradient(
        width * 0.86,
        height * 0.82,
        0,
        width * 0.86,
        height * 0.82,
        Math.max(width, height) * 0.5,
      );
      if (palette.isLight) {
        lowerGlow.addColorStop(0, "rgba(124, 58, 237, 0.035)");
        lowerGlow.addColorStop(1, "transparent");
      } else {
        lowerGlow.addColorStop(0, "rgba(167, 139, 250, 0.055)");
        lowerGlow.addColorStop(1, "transparent");
      }
      ctx.fillStyle = lowerGlow;
      ctx.fillRect(0, 0, width, height);

      // Depth-layered drifting stars
      const starAlphaScale = palette.isLight ? 0.32 : 1;
      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];
        if (step) {
          s.x += s.vx;
          s.y += s.vy;
          if (s.x < -4) s.x = width + 4;
          if (s.y < -4) s.y = height + 4;
        }
        const twinkle = step ? 0.72 + 0.28 * Math.sin(now * s.twinkleSpeed + s.phase) : 0.85;
        ctx.globalAlpha = s.alpha * twinkle * starAlphaScale;
        ctx.fillStyle =
          s.tint === "accent"
            ? palette.accent
            : s.tint === "info"
              ? palette.info
              : palette.ink;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.radius, 0, Math.PI * 2);
        ctx.fill();
      }

      // Sparse floating 0 / 1 binary glyphs
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      const glyphScale = palette.isLight ? 0.75 : 1;
      for (let i = 0; i < glyphs.length; i++) {
        const g = glyphs[i];
        if (step) {
          g.x += g.vx;
          g.y += g.vy;
          if (g.y < -16) {
            g.y = height + 16;
            g.x = Math.random() * width;
          }
          if (g.x < -16) g.x = width + 16;
          if (g.x > width + 16) g.x = -16;
          g.flipCooldown -= 1;
          if (g.flipCooldown <= 0) {
            g.bit = g.bit === "0" ? "1" : "0";
            g.flipCooldown = 160 + Math.floor(Math.random() * 280);
          }
        }
        ctx.font = `500 ${g.size}px "JetBrains Mono", ui-monospace, monospace`;
        ctx.fillStyle = g.accent ? palette.accent : palette.faint;
        ctx.globalAlpha = g.alpha * glyphScale;
        ctx.fillText(g.bit, g.x, g.y);
      }

      ctx.globalAlpha = 1;
    };

    const tick = (now: number) => {
      if (document.hidden || reduced) return;
      if (now - lastDraw >= FRAME_INTERVAL_MS) {
        lastDraw = now;
        drawFrame(now, true);
      }
      rafId = requestAnimationFrame(tick);
    };

    const startOrSnapshot = () => {
      cancelAnimationFrame(rafId);
      if (reduced || document.hidden) {
        drawFrame(performance.now(), false);
      } else {
        lastDraw = 0;
        rafId = requestAnimationFrame(tick);
      }
    };

    const onVisibility = () => startOrSnapshot();
    const onResize = () => {
      resize();
      drawFrame(performance.now(), false);
    };

    const mq =
      typeof window.matchMedia === "function"
        ? window.matchMedia("(prefers-reduced-motion: reduce)")
        : null;
    const onMotionChange = () => {
      reduced = Boolean(mq?.matches);
      startOrSnapshot();
    };

    const themeObserver = new MutationObserver(() => {
      palette = readPalette();
      if (reduced || document.hidden) {
        drawFrame(performance.now(), false);
      }
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });

    document.addEventListener("visibilitychange", onVisibility);
    window.addEventListener("resize", onResize);
    mq?.addEventListener?.("change", onMotionChange);

    startOrSnapshot();

    return () => {
      cancelAnimationFrame(rafId);
      themeObserver.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("resize", onResize);
      mq?.removeEventListener?.("change", onMotionChange);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      data-testid="cosmic-binary-canvas"
      className="pointer-events-none fixed inset-0 -z-10 h-full w-full"
      aria-hidden="true"
    />
  );
}

export default CosmicBinaryCanvas;
