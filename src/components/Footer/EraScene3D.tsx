import React, { useEffect, useRef } from "react";
import { CSEra, ROLE_CSS_VAR } from "@/data/csEvolution.ts";

interface EraScene3DProps {
  era: CSEra;
  isPlaying: boolean;
  reducedMotion: boolean;
}

/** Generate clean gear tooth SVG path centered at (cx, cy). */
function buildGearPath(
  cx: number,
  cy: number,
  outerR: number,
  innerR: number,
  teeth: number,
): string {
  const step = (Math.PI * 2) / teeth;
  let d = "";
  for (let i = 0; i < teeth; i++) {
    const a0 = i * step;
    const a1 = a0 + step * 0.22;
    const a2 = a0 + step * 0.45;
    const a3 = a0 + step * 0.72;
    const p = (r: number, a: number) =>
      `${(cx + r * Math.cos(a)).toFixed(2)},${(cy + r * Math.sin(a)).toFixed(2)}`;
    d += i === 0 ? `M ${p(innerR, a0)} ` : `L ${p(innerR, a0)} `;
    d += `L ${p(outerR, a1)} L ${p(outerR, a2)} L ${p(innerR, a3)} `;
  }
  return `${d}Z`;
}

const BIG_GEAR_PATH = buildGearPath(112, 118, 66, 54, 12);
const SMALL_GEAR_PATH = buildGearPath(206, 152, 42, 33, 8);

/** Real 3D projected rotating neural attention sphere for Modern AI era. */
const AttentionConstellation3D: React.FC<{
  isPlaying: boolean;
  reducedMotion: boolean;
}> = ({ isPlaying, reducedMotion }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pointerRef = useRef({ x: 0, y: 0, active: false });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    if (typeof navigator !== "undefined" && /jsdom/i.test(navigator.userAgent)) {
      return;
    }

    let ctx: CanvasRenderingContext2D | null = null;
    try {
      ctx = canvas.getContext("2d");
    } catch {
      ctx = null;
    }
    if (!ctx) return;

    const count = 34;
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));
    const basePoints = Array.from({ length: count }, (_, i) => {
      const y = 1 - (i / (count - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      const theta = goldenAngle * i;
      return {
        x: Math.cos(theta) * r,
        y,
        z: Math.sin(theta) * r,
        phase: (i * 0.43) % (Math.PI * 2),
      };
    });

    // Sparse attention links across the 3D sphere
    const edges: Array<[number, number]> = [];
    for (let i = 0; i < count; i++) {
      for (let j = i + 1; j < count; j++) {
        const dx = basePoints[i].x - basePoints[j].x;
        const dy = basePoints[i].y - basePoints[j].y;
        const dz = basePoints[i].z - basePoints[j].z;
        const dist = Math.hypot(dx, dy, dz);
        if (dist < 0.72) edges.push([i, j]);
      }
    }

    const getThemeColors = () => {
      const styles = getComputedStyle(document.documentElement);
      return {
        magic: styles.getPropertyValue("--magic").trim() || "#a78bfa",
        accent: styles.getPropertyValue("--accent").trim() || "#46e08c",
        info: styles.getPropertyValue("--info").trim() || "#6ea8fe",
        ink: styles.getPropertyValue("--ink").trim() || "#f0f0ec",
      };
    };

    let rafId = 0;
    let angleY = 0.4;
    let angleX = 0.25;

    const draw = (time: number) => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = canvas.clientWidth || 320;
      const h = canvas.clientHeight || 220;
      if (canvas.width !== w * dpr || canvas.height !== h * dpr) {
        canvas.width = w * dpr;
        canvas.height = h * dpr;
      }
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx!.clearRect(0, 0, w, h);

      const colors = getThemeColors();
      if (isPlaying && !reducedMotion) {
        angleY += 0.0085;
        angleX = 0.25 + Math.sin(time * 0.0007) * 0.16;
      }

      const targetYaw = angleY + (pointerRef.current.active ? pointerRef.current.x * 0.9 : 0);
      const targetPitch = angleX + (pointerRef.current.active ? pointerRef.current.y * 0.6 : 0);

      const cosY = Math.cos(targetYaw);
      const sinY = Math.sin(targetYaw);
      const cosX = Math.cos(targetPitch);
      const sinX = Math.sin(targetPitch);

      const radius = Math.min(w, h) * 0.34;
      const fov = 260;

      const projected = basePoints.map((pt, idx) => {
        // Rotate Y then X
        const x1 = pt.x * cosY - pt.z * sinY;
        const z1 = pt.x * sinY + pt.z * cosY;
        const y2 = pt.y * cosX - z1 * sinX;
        const z2 = pt.y * sinX + z1 * cosX;

        const scale = fov / (fov - z2 * radius);
        return {
          idx,
          sx: w * 0.5 + x1 * radius * scale,
          sy: h * 0.5 + y2 * radius * scale,
          z: z2,
          scale,
          pulse: 0.5 + 0.5 * Math.sin(time * 0.003 + pt.phase),
        };
      });

      // Attention edges
      const activeHead = Math.floor((time * 0.0022) % count);
      for (const [aIdx, bIdx] of edges) {
        const a = projected[aIdx];
        const b = projected[bIdx];
        const depthAlpha = Math.max(0.08, Math.min(0.65, ((a.z + b.z) * 0.5 + 1.1) * 0.26));
        const isHighlighted = aIdx === activeHead || bIdx === activeHead;

        ctx!.beginPath();
        ctx!.moveTo(a.sx, a.sy);
        ctx!.lineTo(b.sx, b.sy);
        ctx!.strokeStyle = isHighlighted ? colors.accent : colors.magic;
        ctx!.globalAlpha = isHighlighted ? 0.85 : depthAlpha * 0.55;
        ctx!.lineWidth = isHighlighted ? 1.5 : 0.85;
        ctx!.stroke();
      }

      // Depth-sorted nodes
      const sorted = [...projected].sort((a, b) => a.z - b.z);
      for (const node of sorted) {
        const isCore = node.idx === activeHead || node.idx % 7 === 0;
        const r = (isCore ? 3.4 : 2.1) * node.scale + node.pulse * 0.8;
        ctx!.beginPath();
        ctx!.arc(node.sx, node.sy, r, 0, Math.PI * 2);
        ctx!.fillStyle =
          node.idx === activeHead
            ? colors.accent
            : node.idx % 5 === 0
              ? colors.info
              : node.z > 0.2
                ? colors.magic
                : colors.ink;
        ctx!.globalAlpha = Math.max(0.22, Math.min(0.98, (node.z + 1.2) * 0.45));
        ctx!.fill();

        if (isCore && node.z > -0.1) {
          ctx!.beginPath();
          ctx!.arc(node.sx, node.sy, r + 4.5, 0, Math.PI * 2);
          ctx!.strokeStyle = node.idx === activeHead ? colors.accent : colors.magic;
          ctx!.globalAlpha = 0.28;
          ctx!.lineWidth = 1;
          ctx!.stroke();
        }
      }
      ctx!.globalAlpha = 1;

      if (isPlaying && !reducedMotion) {
        rafId = requestAnimationFrame(draw);
      }
    };

    rafId = requestAnimationFrame(draw);
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [isPlaying, reducedMotion]);

  return (
    <div
      className="relative w-full h-full flex items-center justify-center"
      onPointerMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        pointerRef.current = {
          x: (e.clientX - rect.left) / rect.width - 0.5,
          y: (e.clientY - rect.top) / rect.height - 0.5,
          active: true,
        };
      }}
      onPointerLeave={() => {
        pointerRef.current.active = false;
      }}
    >
      <canvas
        ref={canvasRef}
        className="w-full h-full block"
        aria-label="3D rotating neural attention constellation"
      />
      {/* Foreground 3D HUD plane */}
      <div
        className="pointer-events-none absolute bottom-3 left-3 right-3 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-line bg-raise/85 px-3 py-2 backdrop-blur-sm"
        style={{ transform: "translateZ(36px)" }}
      >
        <div className="flex items-center gap-2 font-mono text-[0.65rem] text-ink">
          <span className="status-dot status-building" />
          <span>attention_heads: 96</span>
        </div>
        <div className="font-mono text-[0.62rem] text-magic">
          think → tool_call → verify → ship()
        </div>
      </div>
    </div>
  );
};

const EraScene3D: React.FC<EraScene3DProps> = React.memo(
  ({ era, isPlaying, reducedMotion }) => {
    const stageRef = useRef<HTMLDivElement | null>(null);
    const accentColor = ROLE_CSS_VAR[era.accentRole];
    const pausedClass = !isPlaying || reducedMotion ? "cs-paused" : "";

    const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
      if (reducedMotion || !stageRef.current) return;
      const rect = e.currentTarget.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      stageRef.current.style.setProperty("--rx", `${(-ny * 12).toFixed(2)}deg`);
      stageRef.current.style.setProperty("--ry", `${(nx * 14).toFixed(2)}deg`);
      stageRef.current.style.setProperty("--px", `${(nx * 18).toFixed(1)}px`);
      stageRef.current.style.setProperty("--py", `${(ny * 14).toFixed(1)}px`);
    };

    const handlePointerLeave = () => {
      if (!stageRef.current) return;
      stageRef.current.style.setProperty("--rx", "0deg");
      stageRef.current.style.setProperty("--ry", "0deg");
      stageRef.current.style.setProperty("--px", "0px");
      stageRef.current.style.setProperty("--py", "0px");
    };

    return (
      <div
        ref={stageRef}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        data-cursor="orbit"
        className={`cs-stage-3d min-w-0 relative h-[260px] sm:h-[300px] w-full overflow-hidden rounded-2xl border border-line bg-bg/90 ${pausedClass}`}
        style={
          {
            "--era-color": accentColor,
            "--rx": "0deg",
            "--ry": "0deg",
            "--px": "0px",
            "--py": "0px",
          } as React.CSSProperties
        }
      >
        {/* Subtle blueprint dot matrix & era spotlight */}
        <div
          className="pointer-events-none absolute inset-0 cs-dot-grid opacity-55"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-0 transition-opacity duration-500"
          style={{
            background: `radial-gradient(circle at 50% 45%, color-mix(in srgb, ${accentColor} 18%, transparent), transparent 68%)`,
          }}
          aria-hidden="true"
        />

        {/* Top HUD corner bar */}
        <div className="pointer-events-none absolute top-3 left-3.5 right-3.5 z-20 flex items-center justify-between font-mono text-[0.64rem]">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-raise/90 px-2.5 py-0.5 text-ink">
            <span
              className="inline-block h-1.5 w-1.5 rounded-full"
              style={{ backgroundColor: accentColor }}
            />
            {era.index} · {era.year}
          </span>
          <span className="hidden sm:inline text-faint">move cursor · 3d stage</span>
        </div>

        {/* 3D Tilting Plane */}
        <div className="cs-tilt-plane relative z-10 h-full w-full flex items-center justify-center p-4 pt-9">
          {era.id === "analytical" && (
            <svg
              viewBox="0 0 320 220"
              className="w-full h-full max-w-[340px]"
              role="img"
              aria-label="Animated Analytical Engine gears and punched card"
            >
              {/* Punched Card feeding horizontally */}
              <g style={{ transform: "translateZ(12px)" }}>
                <rect
                  x="22"
                  y="28"
                  width="276"
                  height="36"
                  rx="6"
                  fill="var(--card)"
                  stroke="var(--line-strong)"
                />
                <g className="cs-card-feed">
                  {[42, 66, 90, 114, 138, 162, 186, 210, 234, 258, 282].map((x, idx) => (
                    <g key={x}>
                      <rect
                        x={x}
                        y={idx % 2 === 0 ? 36 : 48}
                        width="8"
                        height="8"
                        rx="1.5"
                        fill={idx % 3 === 0 ? "var(--warn)" : "var(--ink)"}
                        opacity={idx % 3 === 0 ? 0.95 : 0.45}
                      />
                      <circle cx={x + 4} cy={idx % 2 === 0 ? 52 : 40} r="2" fill="var(--faint)" />
                    </g>
                  ))}
                </g>
                {/* Optical/mechanical reader needle */}
                <line
                  x1="160"
                  y1="22"
                  x2="160"
                  y2="70"
                  stroke="var(--warn)"
                  strokeWidth="1.8"
                  strokeDasharray="3 2"
                />
                <circle cx="160" cy="22" r="3.5" fill="var(--warn)" />
              </g>

              {/* Rotating Interlocking Gears */}
              <g className="cs-gear-cw" style={{ transformOrigin: "112px 118px" }}>
                <path
                  d={BIG_GEAR_PATH}
                  fill="color-mix(in srgb, var(--warn) 14%, var(--card))"
                  stroke="var(--warn)"
                  strokeWidth="1.6"
                />
                <circle cx="112" cy="118" r="24" fill="var(--bg)" stroke="var(--warn)" strokeWidth="1.2" />
                <circle cx="112" cy="118" r="6" fill="var(--warn)" />
                <line x1="88" y1="118" x2="136" y2="118" stroke="var(--warn)" strokeOpacity="0.45" />
                <line x1="112" y1="94" x2="112" y2="142" stroke="var(--warn)" strokeOpacity="0.45" />
              </g>

              <g className="cs-gear-ccw" style={{ transformOrigin: "206px 152px" }}>
                <path
                  d={SMALL_GEAR_PATH}
                  fill="color-mix(in srgb, var(--ink) 8%, var(--card))"
                  stroke="var(--ink)"
                  strokeOpacity="0.7"
                  strokeWidth="1.5"
                />
                <circle cx="206" cy="152" r="12" fill="var(--bg)" stroke="var(--ink)" strokeOpacity="0.55" />
                <circle cx="206" cy="152" r="4" fill="var(--warn)" />
              </g>
            </svg>
          )}

          {era.id === "turing" && (
            <div className="relative w-full h-full flex flex-col items-center justify-center">
              {/* Lambda watermark */}
              <span
                className="pointer-events-none absolute top-4 right-5 font-mono text-3xl font-bold text-info/20"
                aria-hidden="true"
              >
                λx.x
              </span>

              {/* State Transition Pill */}
              <div
                className="mb-5 flex items-center gap-2 rounded-full border border-info/40 bg-card/90 px-3 py-1 font-mono text-[0.68rem] text-ink"
                style={{ transform: "translateZ(30px)" }}
              >
                <span className="text-info">q₀</span>
                <span className="text-faint">→</span>
                <span className="text-ink">scan(0|1)</span>
                <span className="text-faint">→</span>
                <span className="cs-pulse-soft text-accent">q₁ · WRITE</span>
              </div>

              {/* 3D Tilted Turing Tape */}
              <div className="cs-turing-deck relative w-full max-w-[270px] sm:max-w-[320px]">
                {/* Read/Write Head */}
                <div className="mx-auto mb-2 flex flex-col items-center">
                  <div className="rounded-md border border-info bg-info/15 px-2 py-0.5 font-mono text-[0.62rem] text-info">
                    HEAD
                  </div>
                  <div className="h-3 w-0.5 bg-info" />
                  <div className="h-0 w-0 border-x-[5px] border-t-[6px] border-x-transparent border-t-info" />
                </div>

                {/* Tape Cells */}
                <div className="overflow-hidden rounded-xl border border-line-strong bg-card p-1.5 shadow-lg">
                  <div className="cs-tape-strip flex gap-1.5">
                    {["1", "0", "1", "1", "0", "⊔", "1", "0", "1", "0", "1", "⊔"].map(
                      (sym, i) => (
                        <div
                          key={i}
                          className={`flex h-11 w-10 shrink-0 items-center justify-center rounded-lg border font-mono text-sm font-semibold ${
                            i === 3 || i === 9
                              ? "border-info bg-info/20 text-info"
                              : "border-line bg-raise text-ink"
                          }`}
                        >
                          {sym}
                        </div>
                      ),
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}

          {era.id === "transistor" && (
            <svg
              viewBox="0 0 320 220"
              className="w-full h-full max-w-[340px]"
              role="img"
              aria-label="3D Silicon logic gates and clock pulse animation"
            >
              {/* Isometric Die Base Planes */}
              <polygon
                points="40,152 160,198 280,152 160,106"
                fill="color-mix(in srgb, var(--accent) 8%, var(--card))"
                stroke="var(--line-strong)"
                strokeWidth="1.2"
              />
              <polygon
                points="55,134 160,174 265,134 160,94"
                fill="color-mix(in srgb, var(--accent) 12%, var(--raise))"
                stroke="var(--accent)"
                strokeOpacity="0.45"
                strokeWidth="1.2"
              />

              {/* Logic Gate Nodes */}
              <g>
                <rect x="44" y="42" width="52" height="28" rx="6" fill="var(--card)" stroke="var(--line-strong)" />
                <text x="70" y="60" textAnchor="middle" fill="var(--ink)" fontSize="10" fontFamily="var(--font-mono)">
                  XOR
                </text>

                <rect x="44" y="88" width="52" height="28" rx="6" fill="var(--card)" stroke="var(--line-strong)" />
                <text x="70" y="106" textAnchor="middle" fill="var(--ink)" fontSize="10" fontFamily="var(--font-mono)">
                  NAND
                </text>

                <rect x="142" y="65" width="58" height="32" rx="7" fill="var(--card)" stroke="var(--accent)" strokeWidth="1.5" />
                <text x="171" y="85" textAnchor="middle" fill="var(--accent)" fontSize="10" fontFamily="var(--font-mono)">
                  ALU · 5V
                </text>
              </g>

              {/* Electron Flow Paths */}
              <path
                d="M 96 56 L 120 56 L 120 75 L 142 75"
                fill="none"
                stroke="var(--accent)"
                strokeWidth="1.8"
                strokeDasharray="6 6"
                className="cs-signal-flow"
              />
              <path
                d="M 96 102 L 120 102 L 120 87 L 142 87"
                fill="none"
                stroke="var(--info)"
                strokeWidth="1.8"
                strokeDasharray="6 6"
                className="cs-signal-flow"
              />
              <path
                d="M 200 81 L 236 81"
                fill="none"
                stroke="var(--accent)"
                strokeWidth="2"
                strokeDasharray="5 5"
                className="cs-signal-flow"
              />

              {/* Oscilloscope Clock Square Wave */}
              <rect x="236" y="44" width="64" height="72" rx="8" fill="var(--raise)" stroke="var(--line-strong)" />
              <path
                d="M 244 92 L 252 92 L 252 68 L 264 68 L 264 92 L 276 92 L 276 68 L 288 68 L 288 92"
                fill="none"
                stroke="var(--accent)"
                strokeWidth="2"
                strokeDasharray="18 6"
                className="cs-signal-flow"
              />
              <text x="268" y="109" textAnchor="middle" fill="var(--faint)" fontSize="8" fontFamily="var(--font-mono)">
                CLK 1010
              </text>
            </svg>
          )}

          {era.id === "unix" && (
            <div className="relative w-full h-full flex flex-col justify-between py-2">
              {/* 4-Node ARPANET Packet Mesh */}
              <svg
                viewBox="0 0 320 108"
                className="w-full h-[108px]"
                role="img"
                aria-label="ARPANET 4-node packet switching mesh"
              >
                <line x1="56" y1="36" x2="152" y2="24" stroke="var(--line-strong)" strokeWidth="1.4" />
                <line x1="152" y1="24" x2="262" y2="44" stroke="var(--line-strong)" strokeWidth="1.4" />
                <line x1="56" y1="36" x2="132" y2="82" stroke="var(--line-strong)" strokeWidth="1.4" />
                <line x1="132" y1="82" x2="262" y2="44" stroke="var(--line-strong)" strokeWidth="1.4" />
                <line x1="152" y1="24" x2="132" y2="82" stroke="var(--accent)" strokeOpacity="0.4" strokeDasharray="3 3" />

                {/* Traveling Packet Dots */}
                <path
                  d="M 56 36 L 152 24 L 262 44 L 132 82 Z"
                  fill="none"
                  stroke="var(--accent)"
                  strokeWidth="2"
                  strokeDasharray="10 46"
                  className="cs-signal-flow"
                />

                {[
                  { x: 56, y: 36, name: "UCLA" },
                  { x: 152, y: 24, name: "SRI" },
                  { x: 132, y: 82, name: "UCSB" },
                  { x: 262, y: 44, name: "UTAH" },
                ].map((n) => (
                  <g key={n.name}>
                    <circle cx={n.x} cy={n.y} r="7" fill="var(--card)" stroke="var(--accent)" strokeWidth="1.8" />
                    <circle cx={n.x} cy={n.y} r="2.5" fill="var(--accent)" />
                    <text
                      x={n.x}
                      y={n.y - 11}
                      textAnchor="middle"
                      fill="var(--mute)"
                      fontSize="8.5"
                      fontFamily="var(--font-mono)"
                    >
                      {n.name}
                    </text>
                  </g>
                ))}
              </svg>

              {/* Floating CRT Kernel Shell */}
              <div
                className="mx-auto w-[90%] rounded-xl border border-accent/40 bg-raise/95 px-3.5 py-2.5 font-mono text-[0.68rem] shadow-lg"
                style={{ transform: "translateZ(28px)" }}
              >
                <div className="flex items-center justify-between text-faint mb-1">
                  <span>unix-v6 — tty0</span>
                  <span className="text-accent">TCP/IP OK</span>
                </div>
                <p className="text-ink">
                  <span className="text-accent">$</span> cc main.c &amp;&amp; ./a.out
                </p>
                <p className="text-mute">
                  &gt; pipe(stdout) → packet[64B] <span className="cursor-blink inline-block w-1.5 h-3 bg-accent align-middle" />
                </p>
              </div>
            </div>
          )}

          {era.id === "web" && (
            <div className="relative w-full h-full flex items-center justify-center gap-2.5 sm:gap-4 px-1 sm:px-2">
              {/* Exploded 3D Browser Layers */}
              <div className="relative flex flex-col gap-2 sm:gap-2.5" style={{ transformStyle: "preserve-3d" }}>
                {[
                  { tag: "JS / ES6", desc: "interactive runtime", z: "translateZ(34px)", border: "border-warn/50" },
                  { tag: "CSS3", desc: "layout & cascade", z: "translateZ(20px)", border: "border-info/60" },
                  { tag: "HTML + HTTP", desc: "<a href='/'> 200 OK", z: "translateZ(6px)", border: "border-accent/60" },
                ].map((layer) => (
                  <div
                    key={layer.tag}
                    className={`w-[136px] sm:w-[162px] rounded-lg border ${layer.border} bg-card/90 px-2.5 sm:px-3 py-1.5 sm:py-2 font-mono shadow-md transition-transform`}
                    style={{ transform: `perspective(600px) rotateY(-12deg) ${layer.z}` }}
                  >
                    <div className="text-[0.64rem] sm:text-[0.68rem] font-semibold text-ink">{layer.tag}</div>
                    <div className="text-[0.55rem] sm:text-[0.58rem] text-mute">{layer.desc}</div>
                  </div>
                ))}
              </div>

              {/* Wireframe Orbiting Hypertext Globe */}
              <svg
                viewBox="0 0 130 130"
                className="w-[96px] h-[96px] sm:w-[125px] sm:h-[125px] shrink-0"
                role="img"
                aria-label="Orbiting World Wide Web wireframe globe"
              >
                <circle cx="65" cy="65" r="44" fill="color-mix(in srgb, var(--info) 8%, transparent)" stroke="var(--info)" strokeOpacity="0.65" strokeWidth="1.4" />
                <ellipse cx="65" cy="65" rx="22" ry="44" fill="none" stroke="var(--info)" strokeOpacity="0.45" />
                <line x1="21" y1="65" x2="109" y2="65" stroke="var(--info)" strokeOpacity="0.4" />
                <ellipse cx="65" cy="45" rx="38" ry="10" fill="none" stroke="var(--info)" strokeOpacity="0.35" />
                <ellipse cx="65" cy="85" rx="38" ry="10" fill="none" stroke="var(--info)" strokeOpacity="0.35" />
                <ellipse
                  cx="65"
                  cy="65"
                  rx="56"
                  ry="20"
                  fill="none"
                  stroke="var(--accent)"
                  strokeWidth="1.5"
                  strokeDasharray="10 10"
                  className="cs-signal-flow"
                  transform="rotate(-22 65 65)"
                />
              </svg>
            </div>
          )}

          {era.id === "deeplearning" && (
            <div className="relative w-full h-full flex items-center justify-around gap-3 px-2">
              {/* Stacked 3D GPU Cluster Blades */}
              <div className="flex flex-col gap-2" style={{ transform: "perspective(700px) rotateY(14deg)" }}>
                {["GPU-0 · CUDA", "GPU-1 · CUDA", "GPU-2 · CUDA", "GPU-3 · K8S"].map((node, idx) => (
                  <div
                    key={node}
                    className="flex items-center justify-between gap-3 rounded-lg border border-magic/45 bg-card/90 px-3 py-1.5 font-mono text-[0.62rem] text-ink shadow-md"
                  >
                    <span>{node}</span>
                    <span
                      className="cs-pulse-soft inline-block h-2 w-2 rounded-full bg-magic"
                      style={{ animationDelay: `${idx * 0.25}s` }}
                    />
                  </div>
                ))}
              </div>

              {/* Convolutional Feature Tensor Grid */}
              <div
                className="rounded-xl border border-line-strong bg-raise/95 p-3 shadow-lg"
                style={{ transform: "translateZ(26px)" }}
              >
                <div className="mb-2 flex items-center justify-between font-mono text-[0.6rem] text-faint">
                  <span>CONV2D</span>
                  <span className="text-magic">ReLU</span>
                </div>
                <div className="grid grid-cols-4 gap-1.5">
                  {[0.9, 0.35, 0.75, 0.2, 0.45, 0.95, 0.85, 0.4, 0.25, 0.8, 0.6, 0.9, 0.15, 0.5, 0.7, 0.95].map(
                    (op, idx) => (
                      <span
                        key={idx}
                        className="cs-tensor-cell h-4 w-4 rounded-[3px] bg-magic"
                        style={{
                          opacity: op,
                          animationDelay: `${(idx % 5) * 0.22}s`,
                        }}
                      />
                    ),
                  )}
                </div>
                <div className="mt-2 font-mono text-[0.58rem] text-accent text-center">
                  p(cat) = 0.994
                </div>
              </div>
            </div>
          )}

          {era.id === "agentic" && (
            <AttentionConstellation3D
              isPlaying={isPlaying}
              reducedMotion={reducedMotion}
            />
          )}
        </div>
      </div>
    );
  },
);

EraScene3D.displayName = "EraScene3D";

export default EraScene3D;
