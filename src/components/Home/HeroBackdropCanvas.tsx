import { useEffect, useRef } from "react";

interface HeroBackdropCanvasProps {
  pointerRef: React.RefObject<{ x: number; y: number; active: boolean }>;
  paused: boolean;
  reducedMotion: boolean;
}

interface LatticeNode {
  x: number;
  y: number;
  baseAlpha: number;
  phase: number;
  accentKind: "accent" | "info";
}

/**
 * Ambient pointer-reactive coordinate lattice overlaid on the hero grid.
 * Reads pointerRef directly inside requestAnimationFrame for zero React re-renders.
 */
function HeroBackdropCanvas({
  pointerRef,
  paused,
  reducedMotion,
}: HeroBackdropCanvasProps): React.ReactElement {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const inViewRef = useRef(true);

  useEffect(() => {
    if (typeof navigator !== "undefined" && /jsdom/i.test(navigator.userAgent)) {
      return;
    }

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const readPalette = () => {
      const styles = getComputedStyle(document.documentElement);
      return {
        accent: styles.getPropertyValue("--accent").trim() || "#46e08c",
        info: styles.getPropertyValue("--info").trim() || "#6ea8fe",
        line: styles.getPropertyValue("--line-strong").trim() || "rgba(240,240,235,0.18)",
      };
    };

    let palette = readPalette();
    let width = 0;
    let height = 0;
    let nodes: LatticeNode[] = [];
    let rafId = 0;

    const buildNodes = (w: number, h: number): LatticeNode[] => {
      const spacing = w < 640 ? 68 : 56;
      const cols = Math.ceil(w / spacing) + 1;
      const rows = Math.ceil(h / spacing) + 1;
      const result: LatticeNode[] = [];
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          result.push({
            x: c * spacing,
            y: r * spacing,
            baseAlpha: 0.14 + ((r + c) % 3) * 0.05,
            phase: (r * 0.7 + c * 0.45) % (Math.PI * 2),
            accentKind: (r + c) % 4 === 0 ? "info" : "accent",
          });
        }
      }
      return result;
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      nodes = buildNodes(width, height);
    };

    resize();

    const drawFrame = (timeMs: number) => {
      ctx.clearRect(0, 0, width, height);

      const ptr = pointerRef.current;
      const px = ptr.x * width;
      const py = ptr.y * height;
      const radius = width < 640 ? 150 : 220;
      const t = timeMs * 0.0014;

      if (ptr.active && !reducedMotion) {
        const halo = ctx.createRadialGradient(px, py, 0, px, py, radius);
        halo.addColorStop(0, "rgba(70, 224, 140, 0.08)");
        halo.addColorStop(0.55, "rgba(110, 168, 254, 0.03)");
        halo.addColorStop(1, "transparent");
        ctx.fillStyle = halo;
        ctx.fillRect(0, 0, width, height);
      }

      // Draw lattice intersection nodes & soft pointer filaments
      for (let i = 0; i < nodes.length; i++) {
        const node = nodes[i];
        const edgeFadeX = 1 - Math.abs(node.x / width - 0.5) * 0.85;
        const edgeFadeY = Math.max(0, 1 - (node.y / height) * 0.75);
        const mask = Math.max(0, Math.min(1, edgeFadeX * edgeFadeY));
        if (mask < 0.06) continue;

        let proximity = 0;
        let dx = 0;
        let dy = 0;
        if (ptr.active) {
          dx = node.x - px;
          dy = node.y - py;
          const dist = Math.hypot(dx, dy);
          if (dist < radius) {
            proximity = 1 - dist / radius;
          }
        }

        const wave = reducedMotion || paused ? 0 : Math.sin(t + node.phase) * 0.08;
        const alpha = Math.min(0.95, (node.baseAlpha + wave + proximity * 0.72) * mask);
        const dotRadius = 1.2 + proximity * 2.1;

        if (proximity > 0.25 && ptr.active) {
          ctx.beginPath();
          ctx.moveTo(node.x, node.y);
          ctx.lineTo(px, py);
          ctx.strokeStyle = node.accentKind === "info" ? palette.info : palette.accent;
          ctx.globalAlpha = proximity * 0.22 * mask;
          ctx.lineWidth = 0.85;
          ctx.stroke();
        }

        ctx.beginPath();
        ctx.arc(node.x, node.y, dotRadius, 0, Math.PI * 2);
        ctx.fillStyle =
          proximity > 0.18
            ? node.accentKind === "info"
              ? palette.info
              : palette.accent
            : palette.line;
        ctx.globalAlpha = alpha;
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    };

    const tick = (timeMs: number) => {
      drawFrame(timeMs);
      if (!reducedMotion && !paused && inViewRef.current) {
        rafId = requestAnimationFrame(tick);
      }
    };

    const startOrSnapshot = () => {
      cancelAnimationFrame(rafId);
      if (reducedMotion || paused || !inViewRef.current) {
        drawFrame(performance.now());
      } else {
        rafId = requestAnimationFrame(tick);
      }
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        inViewRef.current = entry.isIntersecting;
        startOrSnapshot();
      },
      { threshold: 0.01 }
    );
    observer.observe(canvas);

    const themeObserver = new MutationObserver(() => {
      palette = readPalette();
      if (reducedMotion || paused || !inViewRef.current) {
        drawFrame(performance.now());
      }
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });

    window.addEventListener("resize", resize);
    startOrSnapshot();

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
      themeObserver.disconnect();
      window.removeEventListener("resize", resize);
    };
  }, [paused, reducedMotion]);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none absolute inset-0 h-full w-full"
      aria-hidden="true"
    />
  );
}

export default HeroBackdropCanvas;
