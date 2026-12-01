import React, { useCallback, useEffect, useRef } from "react";
import { FiPause, FiPlay, FiRotateCcw } from "react-icons/fi";
import { HeroDomain, HeroDomainId } from "./heroDomains.ts";

interface HeroStage3DProps {
  domains: readonly HeroDomain[];
  activeDomainId: HeroDomainId;
  onSelectDomain: (id: HeroDomainId) => void;
  isPlaying: boolean;
  onTogglePlay: () => void;
  reducedMotion: boolean;
}

interface Vec3 {
  x: number;
  y: number;
  z: number;
}

interface Face3D {
  indices: number[];
  shade?: number;
  accent?: boolean;
}

interface Edge3D {
  a: number;
  b: number;
  accent?: boolean;
  subtle?: boolean;
}

interface Mesh3D {
  vertices: Vec3[];
  edges: Edge3D[];
  faces: Face3D[];
  orbitRings?: Array<{ tiltX: number; tiltZ: number; radius: number; speed: number }>;
  innerOctahedron?: { vertices: Vec3[]; edges: Edge3D[]; faces: Face3D[] };
}

interface Palette {
  accent: string;
  warn: string;
  magic: string;
  info: string;
  ink: string;
  mute: string;
  faint: string;
  lineStrong: string;
}

const DEFAULT_YAW = 0.62;
const DEFAULT_PITCH = -0.36;

function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, v));
}

function colorWithAlpha(color: string, alpha: number): string {
  const c = color.trim();
  const a = clamp(alpha, 0, 1);
  if (c.startsWith("#")) {
    let hex = c.slice(1);
    if (hex.length === 3) {
      hex = hex
        .split("")
        .map((ch) => ch + ch)
        .join("");
    }
    if (hex.length === 6) {
      const r = parseInt(hex.slice(0, 2), 16);
      const g = parseInt(hex.slice(2, 4), 16);
      const b = parseInt(hex.slice(4, 6), 16);
      return `rgba(${r}, ${g}, ${b}, ${a})`;
    }
  }
  const rgbMatch = c.match(/^rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)/i);
  if (rgbMatch) {
    return `rgba(${rgbMatch[1]}, ${rgbMatch[2]}, ${rgbMatch[3]}, ${a})`;
  }
  return c;
}

function readPalette(): Palette {
  const styles = getComputedStyle(document.documentElement);
  return {
    accent: styles.getPropertyValue("--accent").trim() || "#46e08c",
    warn: styles.getPropertyValue("--warn").trim() || "#ffb224",
    magic: styles.getPropertyValue("--magic").trim() || "#a78bfa",
    info: styles.getPropertyValue("--info").trim() || "#6ea8fe",
    ink: styles.getPropertyValue("--ink").trim() || "#f0f0ec",
    mute: styles.getPropertyValue("--mute").trim() || "#a3a3ad",
    faint: styles.getPropertyValue("--faint").trim() || "#64646e",
    lineStrong: styles.getPropertyValue("--line-strong").trim() || "rgba(240,240,235,0.18)",
  };
}

function rotatePoint(p: Vec3, yaw: number, pitch: number): Vec3 {
  const cosY = Math.cos(yaw);
  const sinY = Math.sin(yaw);
  const cosX = Math.cos(pitch);
  const sinX = Math.sin(pitch);

  // Rotate around Y (yaw)
  const x1 = p.x * cosY - p.z * sinY;
  const z1 = p.x * sinY + p.z * cosY;
  // Rotate around X (pitch)
  const y2 = p.y * cosX - z1 * sinX;
  const z2 = p.y * sinX + z1 * cosX;

  return { x: x1, y: y2, z: z2 };
}

/** 01 · Web & SaaS — Layered isometric grid prism */
function buildWebPrismMesh(): Mesh3D {
  const vertices: Vec3[] = [];
  const edges: Edge3D[] = [];
  const faces: Face3D[] = [];

  const layers = [-0.62, 0, 0.62];
  const halfSizes = [0.82, 0.96, 0.72];

  layers.forEach((y, li) => {
    const s = halfSizes[li];
    const baseIdx = vertices.length;
    vertices.push(
      { x: -s, y, z: -s },
      { x: s, y, z: -s },
      { x: s, y, z: s },
      { x: -s, y, z: s },
    );
    faces.push({
      indices: [baseIdx, baseIdx + 1, baseIdx + 2, baseIdx + 3],
      accent: li === 1,
    });
    edges.push(
      { a: baseIdx, b: baseIdx + 1, accent: li === 1 },
      { a: baseIdx + 1, b: baseIdx + 2, accent: li === 1 },
      { a: baseIdx + 2, b: baseIdx + 3, accent: li === 1 },
      { a: baseIdx + 3, b: baseIdx, accent: li === 1 },
    );
  });

  // Connect corners vertically across layers
  for (let c = 0; c < 4; c++) {
    edges.push({ a: c, b: c + 4, subtle: true });
    edges.push({ a: c + 4, b: c + 8, subtle: true });
  }

  // Internal grid divisions on center deck (y = 0, halfSize = 0.96)
  const mid = 0.96;
  const gridOffsets = [-0.32, 0.32];
  for (const offset of gridOffsets) {
    const i0 = vertices.length;
    vertices.push(
      { x: offset, y: 0, z: -mid },
      { x: offset, y: 0, z: mid },
      { x: -mid, y: 0, z: offset },
      { x: mid, y: 0, z: offset },
    );
    edges.push({ a: i0, b: i0 + 1, subtle: true });
    edges.push({ a: i0 + 2, b: i0 + 3, subtle: true });
  }

  // Central telemetry spire
  const spireBase = vertices.length;
  vertices.push({ x: 0, y: -0.88, z: 0 }, { x: 0, y: 0.88, z: 0 });
  edges.push({ a: spireBase, b: spireBase + 1, accent: true });

  return { vertices, edges, faces };
}

/** 02 · Native & Rust — Nested double-octahedron */
function buildOctahedron(radius: number): { vertices: Vec3[]; edges: Edge3D[]; faces: Face3D[] } {
  const vertices: Vec3[] = [
    { x: 0, y: -radius, z: 0 }, // 0 top
    { x: radius, y: 0, z: 0 },  // 1 right
    { x: 0, y: 0, z: radius },  // 2 front
    { x: -radius, y: 0, z: 0 }, // 3 left
    { x: 0, y: 0, z: -radius }, // 4 back
    { x: 0, y: radius, z: 0 },  // 5 bottom
  ];
  const faces: Face3D[] = [
    { indices: [0, 1, 2], accent: true },
    { indices: [0, 2, 3] },
    { indices: [0, 3, 4], accent: true },
    { indices: [0, 4, 1] },
    { indices: [5, 2, 1] },
    { indices: [5, 3, 2], accent: true },
    { indices: [5, 4, 3] },
    { indices: [5, 1, 4], accent: true },
  ];
  const edges: Edge3D[] = [
    { a: 0, b: 1, accent: true },
    { a: 0, b: 2, accent: true },
    { a: 0, b: 3, accent: true },
    { a: 0, b: 4, accent: true },
    { a: 5, b: 1 },
    { a: 5, b: 2 },
    { a: 5, b: 3 },
    { a: 5, b: 4 },
    { a: 1, b: 2, accent: true },
    { a: 2, b: 3, accent: true },
    { a: 3, b: 4, accent: true },
    { a: 4, b: 1, accent: true },
  ];
  return { vertices, edges, faces };
}

function buildNativeDoubleOctaMesh(): Mesh3D {
  const outer = buildOctahedron(1.08);
  const inner = buildOctahedron(0.56);

  // Radial vertex pins from outer vertices
  const baseLen = outer.vertices.length;
  for (let i = 0; i < baseLen; i++) {
    const v = outer.vertices[i];
    const pinIdx = outer.vertices.length;
    outer.vertices.push({ x: v.x * 1.24, y: v.y * 1.24, z: v.z * 1.24 });
    outer.edges.push({ a: i, b: pinIdx, subtle: true });
  }

  return {
    vertices: outer.vertices,
    edges: outer.edges,
    faces: outer.faces,
    innerOctahedron: inner,
    orbitRings: [{ tiltX: 0.25, tiltZ: -0.2, radius: 1.28, speed: 0.7 }],
  };
}

/** 03 · Agentic AI — Geodesic neural icosahedron + orbit nodes */
function buildGeodesicAIMesh(): Mesh3D {
  const t = (1 + Math.sqrt(5)) / 2;
  const norm = (v: Vec3): Vec3 => {
    const len = Math.hypot(v.x, v.y, v.z) || 1;
    return { x: (v.x / len) * 0.96, y: (v.y / len) * 0.96, z: (v.z / len) * 0.96 };
  };

  const baseVerts: Vec3[] = [
    { x: -1, y: t, z: 0 },
    { x: 1, y: t, z: 0 },
    { x: -1, y: -t, z: 0 },
    { x: 1, y: -t, z: 0 },
    { x: 0, y: -1, z: t },
    { x: 0, y: 1, z: t },
    { x: 0, y: -1, z: -t },
    { x: 0, y: 1, z: -t },
    { x: t, y: 0, z: -1 },
    { x: t, y: 0, z: 1 },
    { x: -t, y: 0, z: -1 },
    { x: -t, y: 0, z: 1 },
  ].map(norm);

  const icoFaces: Array<[number, number, number]> = [
    [0, 11, 5], [0, 5, 1], [0, 1, 7], [0, 7, 10], [0, 10, 11],
    [1, 5, 9], [5, 11, 4], [11, 10, 2], [10, 7, 6], [7, 1, 8],
    [3, 9, 4], [3, 4, 2], [3, 2, 6], [3, 6, 8], [3, 8, 9],
    [4, 9, 5], [2, 4, 11], [6, 2, 10], [8, 6, 7], [9, 8, 1],
  ];

  const vertices: Vec3[] = [...baseVerts];
  const midpointCache = new Map<string, number>();

  const getMidpoint = (i1: number, i2: number): number => {
    const key = i1 < i2 ? `${i1}-${i2}` : `${i2}-${i1}`;
    const cached = midpointCache.get(key);
    if (cached !== undefined) return cached;
    const a = vertices[i1];
    const b = vertices[i2];
    const mid = norm({
      x: (a.x + b.x) / 2,
      y: (a.y + b.y) / 2,
      z: (a.z + b.z) / 2,
    });
    const idx = vertices.length;
    vertices.push(mid);
    midpointCache.set(key, idx);
    return idx;
  };

  const faces: Face3D[] = [];
  const edgeSet = new Set<string>();
  const edges: Edge3D[] = [];

  const addEdge = (a: number, b: number, accent = false) => {
    const key = a < b ? `${a}-${b}` : `${b}-${a}`;
    if (edgeSet.has(key)) return;
    edgeSet.add(key);
    edges.push({ a, b, accent });
  };

  icoFaces.forEach(([i0, i1, i2], fi) => {
    const m0 = getMidpoint(i0, i1);
    const m1 = getMidpoint(i1, i2);
    const m2 = getMidpoint(i2, i0);
    const subTris: Array<[number, number, number]> = [
      [i0, m0, m2],
      [i1, m1, m0],
      [i2, m2, m1],
      [m0, m1, m2],
    ];
    subTris.forEach(([a, b, c], si) => {
      const accent = (fi + si) % 4 === 0;
      faces.push({ indices: [a, b, c], accent });
      addEdge(a, b, si === 3);
      addEdge(b, c, si === 3);
      addEdge(c, a, si === 3);
    });
  });

  return {
    vertices,
    edges,
    faces,
    orbitRings: [
      { tiltX: 0.68, tiltZ: 0.42, radius: 1.32, speed: 0.9 },
      { tiltX: -0.58, tiltZ: -0.78, radius: 1.44, speed: -0.65 },
    ],
  };
}

/** 04 · Privacy & Edge — Modular architectural cube lattice */
function buildCubeLatticeMesh(): Mesh3D {
  const vertices: Vec3[] = [];
  const edges: Edge3D[] = [];
  const faces: Face3D[] = [];

  const centers: Vec3[] = [];
  const step = 0.56;
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      for (const sz of [-1, 1]) {
        centers.push({ x: sx * step, y: sy * step, z: sz * step });
      }
    }
  }

  const subHalf = 0.25;
  const cubeFaceDefs = [
    [0, 1, 2, 3],
    [4, 5, 6, 7],
    [0, 1, 5, 4],
    [2, 3, 7, 6],
    [0, 3, 7, 4],
    [1, 2, 6, 5],
  ];
  const cubeEdgeDefs = [
    [0, 1], [1, 2], [2, 3], [3, 0],
    [4, 5], [5, 6], [6, 7], [7, 4],
    [0, 4], [1, 5], [2, 6], [3, 7],
  ];

  centers.forEach((c, ci) => {
    const base = vertices.length;
    const offsets: Vec3[] = [
      { x: -subHalf, y: -subHalf, z: -subHalf },
      { x: subHalf, y: -subHalf, z: -subHalf },
      { x: subHalf, y: subHalf, z: -subHalf },
      { x: -subHalf, y: subHalf, z: -subHalf },
      { x: -subHalf, y: -subHalf, z: subHalf },
      { x: subHalf, y: -subHalf, z: subHalf },
      { x: subHalf, y: subHalf, z: subHalf },
      { x: -subHalf, y: subHalf, z: subHalf },
    ];
    offsets.forEach((o) =>
      vertices.push({ x: c.x + o.x, y: c.y + o.y, z: c.z + o.z }),
    );
    const isAccent = ci === 0 || ci === 3 || ci === 5 || ci === 6;
    cubeFaceDefs.forEach((f) =>
      faces.push({ indices: f.map((idx) => base + idx), accent: isAccent }),
    );
    cubeEdgeDefs.forEach(([a, b]) =>
      edges.push({ a: base + a, b: base + b, accent: isAccent }),
    );
  });

  // Orthogonal core lattice struts linking opposite node centers
  const coreIdx = vertices.length;
  vertices.push(
    { x: -step, y: 0, z: 0 },
    { x: step, y: 0, z: 0 },
    { x: 0, y: -step, z: 0 },
    { x: 0, y: step, z: 0 },
    { x: 0, y: 0, z: -step },
    { x: 0, y: 0, z: step },
  );
  edges.push(
    { a: coreIdx, b: coreIdx + 1, accent: true },
    { a: coreIdx + 2, b: coreIdx + 3, accent: true },
    { a: coreIdx + 4, b: coreIdx + 5, accent: true },
  );

  return { vertices, edges, faces };
}

const MESHES: Record<HeroDomainId, Mesh3D> = {
  web: buildWebPrismMesh(),
  native: buildNativeDoubleOctaMesh(),
  ai: buildGeodesicAIMesh(),
  infra: buildCubeLatticeMesh(),
};

const HeroStage3D: React.FC<HeroStage3DProps> = ({
  domains,
  activeDomainId,
  onSelectDomain,
  isPlaying,
  onTogglePlay,
  reducedMotion,
}) => {
  const activeDomain =
    domains.find((d) => d.id === activeDomainId) ?? domains[0];

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  // Animation / physics refs (zero React re-renders per frame)
  const yawRef = useRef(DEFAULT_YAW);
  const pitchRef = useRef(DEFAULT_PITCH);
  const velYawRef = useRef(0);
  const velPitchRef = useRef(0);
  const draggingRef = useRef<{
    active: boolean;
    pointerId: number | null;
    lastX: number;
    lastY: number;
  }>({ active: false, pointerId: null, lastX: 0, lastY: 0 });
  const resettingRef = useRef(false);
  const morphRef = useRef(1);

  const activeIdRef = useRef<HeroDomainId>(activeDomainId);
  const isPlayingRef = useRef(isPlaying);
  const reducedMotionRef = useRef(reducedMotion);
  const inViewRef = useRef(true);
  const redrawRef = useRef<((timeMs?: number) => void) | null>(null);

  useEffect(() => {
    if (activeIdRef.current !== activeDomainId) {
      activeIdRef.current = activeDomainId;
      morphRef.current = reducedMotionRef.current ? 1 : 0.86;
      redrawRef.current?.(performance.now());
    }
  }, [activeDomainId]);

  useEffect(() => {
    isPlayingRef.current = isPlaying;
    redrawRef.current?.(performance.now());
  }, [isPlaying]);

  useEffect(() => {
    reducedMotionRef.current = reducedMotion;
    if (reducedMotion) {
      morphRef.current = 1;
      velYawRef.current = 0;
      velPitchRef.current = 0;
    }
    redrawRef.current?.(performance.now());
  }, [reducedMotion]);

  const handleResetView = useCallback(() => {
    velYawRef.current = 0;
    velPitchRef.current = 0;
    if (reducedMotionRef.current) {
      yawRef.current = DEFAULT_YAW;
      pitchRef.current = DEFAULT_PITCH;
      resettingRef.current = false;
    } else {
      resettingRef.current = true;
    }
    redrawRef.current?.(performance.now());
  }, []);

  // Main HiDPI 3D Canvas renderer
  useEffect(() => {
    if (typeof navigator !== "undefined" && /jsdom/i.test(navigator.userAgent)) {
      return;
    }

    const canvas = canvasRef.current;
    if (!canvas) return;
    let ctx: CanvasRenderingContext2D | null = null;
    try {
      ctx = canvas.getContext("2d");
    } catch {
      ctx = null;
    }
    if (!ctx) return;

    let palette = readPalette();
    let width = 0;
    let height = 0;
    let rafId = 0;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    const getDomainAccent = (id: HeroDomainId): string => {
      switch (id) {
        case "web":
          return palette.accent;
        case "native":
          return palette.warn;
        case "ai":
          return palette.magic;
        case "infra":
          return palette.info;
      }
    };

    const drawScene = (timeMs: number) => {
      const domainId = activeIdRef.current;
      const mesh = MESHES[domainId];
      const primary = getDomainAccent(domainId);
      const secondary =
        domainId === "ai"
          ? palette.info
          : domainId === "native"
            ? palette.accent
            : domainId === "infra"
              ? palette.accent
              : palette.info;

      ctx!.clearRect(0, 0, width, height);

      // Update smooth settle / morph
      if (morphRef.current < 1) {
        morphRef.current = Math.min(1, morphRef.current + 0.045);
      }

      // Smooth reset interpolation
      if (resettingRef.current) {
        yawRef.current += (DEFAULT_YAW - yawRef.current) * 0.14;
        pitchRef.current += (DEFAULT_PITCH - pitchRef.current) * 0.14;
        if (
          Math.abs(DEFAULT_YAW - yawRef.current) < 0.004 &&
          Math.abs(DEFAULT_PITCH - pitchRef.current) < 0.004
        ) {
          yawRef.current = DEFAULT_YAW;
          pitchRef.current = DEFAULT_PITCH;
          resettingRef.current = false;
        }
      } else if (!draggingRef.current.active) {
        // Momentum damping after drag release
        if (
          Math.abs(velYawRef.current) > 0.0002 ||
          Math.abs(velPitchRef.current) > 0.0002
        ) {
          yawRef.current += velYawRef.current;
          pitchRef.current = clamp(
            pitchRef.current + velPitchRef.current,
            -1.25,
            1.25,
          );
          velYawRef.current *= 0.92;
          velPitchRef.current *= 0.92;
        } else if (isPlayingRef.current && !reducedMotionRef.current) {
          yawRef.current += 0.0045;
        }
      }

      const yaw = yawRef.current;
      const pitch = pitchRef.current;
      const isCompact = width < 640;
      const cx = width * 0.5;
      const cy = height * 0.5;
      const baseScale = Math.min(width, height) * (isCompact ? 0.33 : 0.4) * morphRef.current;
      const fov = 4.2;

      const project = (v: Vec3): { x: number; y: number; z: number; scale: number } => {
        const perspective = fov / (fov + v.z);
        return {
          x: cx + v.x * baseScale * perspective,
          y: cy + v.y * baseScale * perspective,
          z: v.z,
          scale: perspective,
        };
      };

      // Subtle atmospheric halo behind rig
      const halo = ctx!.createRadialGradient(cx, cy, 0, cx, cy, baseScale * 1.45);
      halo.addColorStop(0, colorWithAlpha(primary, 0.12));
      halo.addColorStop(0.55, colorWithAlpha(secondary, 0.04));
      halo.addColorStop(1, "transparent");
      ctx!.fillStyle = halo;
      ctx!.beginPath();
      ctx!.arc(cx, cy, baseScale * 1.45, 0, Math.PI * 2);
      ctx!.fill();

      // Rotate primary vertices
      const rotated = mesh.vertices.map((v) => rotatePoint(v, yaw, pitch));
      const projected = rotated.map(project);

      // Depth-sorted translucent faces (painter's algorithm)
      const sortedFaces = mesh.faces
        .map((face) => {
          const pts = face.indices.map((i) => rotated[i]);
          const avgZ = pts.reduce((acc, p) => acc + p.z, 0) / pts.length;
          // Simple directional normal lighting
          const p0 = pts[0];
          const p1 = pts[1];
          const p2 = pts[2];
          const ux = p1.x - p0.x;
          const uy = p1.y - p0.y;
          const uz = p1.z - p0.z;
          const vx = p2.x - p0.x;
          const vy = p2.y - p0.y;
          const vz = p2.z - p0.z;
          const nx = uy * vz - uz * vy;
          const ny = uz * vx - ux * vz;
          const nz = ux * vy - uy * vx;
          const nLen = Math.hypot(nx, ny, nz) || 1;
          const light = Math.abs((nx * 0.35 - ny * 0.65 - nz * 0.67) / nLen);
          return { face, avgZ, light };
        })
        .sort((a, b) => b.avgZ - a.avgZ);

      for (const { face, avgZ, light } of sortedFaces) {
        const depthAlpha = clamp(0.05 + (0.9 - avgZ) * 0.045 + light * 0.06, 0.03, 0.17);
        ctx!.beginPath();
        face.indices.forEach((idx, i) => {
          const pt = projected[idx];
          if (i === 0) ctx!.moveTo(pt.x, pt.y);
          else ctx!.lineTo(pt.x, pt.y);
        });
        ctx!.closePath();
        ctx!.fillStyle = colorWithAlpha(
          face.accent ? primary : secondary,
          depthAlpha,
        );
        ctx!.fill();
      }

      // Edges with depth-aware opacity
      for (const edge of mesh.edges) {
        const pA = projected[edge.a];
        const pB = projected[edge.b];
        const avgZ = (pA.z + pB.z) * 0.5;
        const depthFade = clamp(0.88 - avgZ * 0.34, 0.18, 0.96);

        ctx!.beginPath();
        ctx!.moveTo(pA.x, pA.y);
        ctx!.lineTo(pB.x, pB.y);
        if (edge.accent) {
          ctx!.strokeStyle = colorWithAlpha(primary, depthFade * 0.92);
          ctx!.lineWidth = 1.35;
        } else if (edge.subtle) {
          ctx!.strokeStyle = colorWithAlpha(palette.mute, depthFade * 0.35);
          ctx!.lineWidth = 0.85;
        } else {
          ctx!.strokeStyle = colorWithAlpha(palette.ink, depthFade * 0.42);
          ctx!.lineWidth = 1.0;
        }
        ctx!.stroke();
      }

      // Counter-rotating inner octahedron for Native & Rust
      if (mesh.innerOctahedron) {
        const innerRot = mesh.innerOctahedron.vertices.map((v) =>
          rotatePoint(v, -yaw * 1.45, pitch * 0.85),
        );
        const innerProj = innerRot.map(project);

        for (const face of mesh.innerOctahedron.faces) {
          ctx!.beginPath();
          face.indices.forEach((idx, i) => {
            const pt = innerProj[idx];
            if (i === 0) ctx!.moveTo(pt.x, pt.y);
            else ctx!.lineTo(pt.x, pt.y);
          });
          ctx!.closePath();
          ctx!.fillStyle = colorWithAlpha(secondary, 0.12);
          ctx!.fill();
        }

        for (const edge of mesh.innerOctahedron.edges) {
          const pA = innerProj[edge.a];
          const pB = innerProj[edge.b];
          ctx!.beginPath();
          ctx!.moveTo(pA.x, pA.y);
          ctx!.lineTo(pB.x, pB.y);
          ctx!.strokeStyle = colorWithAlpha(secondary, 0.85);
          ctx!.lineWidth = 1.25;
          ctx!.stroke();
        }
      }

      // Orbital rings & satellite nodes (for AI & Native)
      if (mesh.orbitRings) {
        const tSec =
          isPlayingRef.current && !reducedMotionRef.current
            ? timeMs * 0.001
            : 0.9;
        mesh.orbitRings.forEach((ring, rIdx) => {
          const segments = 48;
          ctx!.beginPath();
          for (let s = 0; s <= segments; s++) {
            const theta = (s / segments) * Math.PI * 2;
            const raw: Vec3 = {
              x: Math.cos(theta) * ring.radius,
              y: Math.sin(theta) * ring.radius * Math.sin(ring.tiltX),
              z: Math.sin(theta) * ring.radius * Math.cos(ring.tiltX),
            };
            // Tilt Z
            const tilted: Vec3 = {
              x: raw.x * Math.cos(ring.tiltZ) - raw.y * Math.sin(ring.tiltZ),
              y: raw.x * Math.sin(ring.tiltZ) + raw.y * Math.cos(ring.tiltZ),
              z: raw.z,
            };
            const p = project(rotatePoint(tilted, yaw * 0.45, pitch * 0.45));
            if (s === 0) ctx!.moveTo(p.x, p.y);
            else ctx!.lineTo(p.x, p.y);
          }
          ctx!.strokeStyle = colorWithAlpha(
            rIdx === 0 ? primary : secondary,
            0.34,
          );
          ctx!.lineWidth = 1;
          ctx!.stroke();

          // Orbiting node
          const nodeAngle = tSec * ring.speed + rIdx * 2.1;
          const nRaw: Vec3 = {
            x: Math.cos(nodeAngle) * ring.radius,
            y: Math.sin(nodeAngle) * ring.radius * Math.sin(ring.tiltX),
            z: Math.sin(nodeAngle) * ring.radius * Math.cos(ring.tiltX),
          };
          const nTilted: Vec3 = {
            x: nRaw.x * Math.cos(ring.tiltZ) - nRaw.y * Math.sin(ring.tiltZ),
            y: nRaw.x * Math.sin(ring.tiltZ) + nRaw.y * Math.cos(ring.tiltZ),
            z: nRaw.z,
          };
          const np = project(rotatePoint(nTilted, yaw * 0.45, pitch * 0.45));
          ctx!.beginPath();
          ctx!.arc(np.x, np.y, 4.2 * np.scale, 0, Math.PI * 2);
          ctx!.fillStyle = rIdx === 0 ? primary : secondary;
          ctx!.fill();
        });
      }

      // Highlight front-facing vertex nodes
      for (let i = 0; i < projected.length; i++) {
        const pt = projected[i];
        if (pt.z > 0.55) continue;
        const radius = clamp((1.5 + (0.6 - pt.z) * 1.4) * pt.scale, 1.2, 3.6);
        ctx!.beginPath();
        ctx!.arc(pt.x, pt.y, radius, 0, Math.PI * 2);
        ctx!.fillStyle =
          i % 3 === 0
            ? colorWithAlpha(primary, 0.92)
            : colorWithAlpha(palette.ink, 0.55);
        ctx!.fill();
      }
    };

    const shouldAnimate = () =>
      inViewRef.current &&
      ((isPlayingRef.current && !reducedMotionRef.current) ||
        draggingRef.current.active ||
        resettingRef.current ||
        morphRef.current < 1 ||
        Math.abs(velYawRef.current) > 0.0002 ||
        Math.abs(velPitchRef.current) > 0.0002);

    const tick = (timeMs: number) => {
      drawScene(timeMs);
      if (shouldAnimate()) {
        rafId = requestAnimationFrame(tick);
      } else {
        rafId = 0;
      }
    };

    const kickLoop = (timeMs = performance.now()) => {
      if (rafId) cancelAnimationFrame(rafId);
      if (shouldAnimate()) {
        rafId = requestAnimationFrame(tick);
      } else {
        drawScene(timeMs);
      }
    };

    redrawRef.current = kickLoop;

    let resizeObserver: ResizeObserver | null = null;
    if (typeof ResizeObserver === "function") {
      resizeObserver = new ResizeObserver(() => {
        resize();
        kickLoop(performance.now());
      });
      resizeObserver.observe(canvas);
    }

    let io: IntersectionObserver | null = null;
    if (typeof IntersectionObserver === "function") {
      io = new IntersectionObserver(
        ([entry]) => {
          inViewRef.current = entry.isIntersecting;
          kickLoop(performance.now());
        },
        { threshold: 0.02 },
      );
      io.observe(canvas);
    }

    const themeObserver = new MutationObserver(() => {
      palette = readPalette();
      kickLoop(performance.now());
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });

    const onWinResize = () => {
      resize();
      kickLoop(performance.now());
    };
    window.addEventListener("resize", onWinResize);

    kickLoop(performance.now());

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      redrawRef.current = null;
      resizeObserver?.disconnect();
      io?.disconnect();
      themeObserver.disconnect();
      window.removeEventListener("resize", onWinResize);
    };
  }, []);

  // Pointer drag orbit handlers on stage
  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest("button, a")) return;
    resettingRef.current = false;
    velYawRef.current = 0;
    velPitchRef.current = 0;
    draggingRef.current = {
      active: true,
      pointerId: e.pointerId,
      lastX: e.clientX,
      lastY: e.clientY,
    };
    e.currentTarget.setPointerCapture?.(e.pointerId);
    redrawRef.current?.(performance.now());
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current.active) return;
    const dx = e.clientX - draggingRef.current.lastX;
    const dy = e.clientY - draggingRef.current.lastY;
    draggingRef.current.lastX = e.clientX;
    draggingRef.current.lastY = e.clientY;

    const dYaw = dx * 0.0085;
    const dPitch = dy * 0.0085;
    yawRef.current += dYaw;
    pitchRef.current = clamp(pitchRef.current + dPitch, -1.25, 1.25);
    velYawRef.current = dYaw;
    velPitchRef.current = dPitch;
    redrawRef.current?.(performance.now());
  };

  const endDrag = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current.active) return;
    draggingRef.current.active = false;
    if (draggingRef.current.pointerId !== null) {
      e.currentTarget.releasePointerCapture?.(draggingRef.current.pointerId);
    }
    draggingRef.current.pointerId = null;
    redrawRef.current?.(performance.now());
  };

  const handleStageDoubleClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest("button, a")) return;
    handleResetView();
  };

  const handleTabKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const currentIdx = domains.findIndex((d) => d.id === activeDomainId);
    if (currentIdx === -1) return;

    let nextIdx = -1;
    if (e.key === "ArrowRight") {
      nextIdx = (currentIdx + 1) % domains.length;
    } else if (e.key === "ArrowLeft") {
      nextIdx = (currentIdx - 1 + domains.length) % domains.length;
    } else if (e.key === "Home") {
      nextIdx = 0;
    } else if (e.key === "End") {
      nextIdx = domains.length - 1;
    }

    if (nextIdx >= 0) {
      e.preventDefault();
      const target = domains[nextIdx];
      onSelectDomain(target.id);
      tabRefs.current[nextIdx]?.focus();
    }
  };

  return (
    <div className="mx-auto w-full max-w-[1040px]">
      {/* Open Architectural 3D Stage (no rounded card frame, no window chrome) */}
      <div
        ref={stageRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onDoubleClick={handleStageDoubleClick}
        className="relative select-none"
      >
        {/* 4 Architectural Corner Registration Brackets */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-0 left-0 h-5 w-5 border-t border-l border-line-strong"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-0 right-0 h-5 w-5 border-t border-r border-line-strong"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 left-0 h-5 w-5 border-b border-l border-line-strong"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 right-0 h-5 w-5 border-b border-r border-line-strong"
        />

        {/* Canvas Viewport + Orthogonal X/Y/Z Axis Hairlines */}
        <div
          id="hero-stage-viewport"
          role="tabpanel"
          aria-labelledby={`hero-domain-tab-${activeDomain.id}`}
          data-cursor="orbit"
          className="relative h-[290px] sm:h-[380px] lg:h-[410px] w-full overflow-hidden cursor-grab active:cursor-grabbing touch-none"
        >
          {/* Subtle X / Y / Z Axis Hairlines behind 3D Rig */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
          >
            {/* Y axis (vertical, centered) */}
            <div className="absolute top-6 bottom-6 left-1/2 w-px bg-line" />
            <span className="absolute top-2.5 left-1/2 -translate-x-1/2 font-mono text-[0.58rem] tracking-widest text-faint">
              Y
            </span>

            {/* X axis (horizontal, centered) */}
            <div className="absolute left-6 right-6 top-1/2 h-px bg-line" />
            <span className="absolute right-2.5 top-1/2 -translate-y-1/2 font-mono text-[0.58rem] tracking-widest text-faint">
              X
            </span>

            {/* Z axis (subtle symmetric isometric diagonal) */}
            <svg
              className="absolute inset-0 h-full w-full"
              viewBox="0 0 1000 410"
              preserveAspectRatio="none"
            >
              <line
                x1="260"
                y1="380"
                x2="740"
                y2="30"
                stroke="var(--line)"
                strokeWidth="1"
                strokeDasharray="4 6"
              />
            </svg>
            <span className="absolute bottom-2.5 left-4 font-mono text-[0.58rem] tracking-widest text-faint">
              Z
            </span>
          </div>

          {/* 3D Geometric Rig Canvas */}
          <canvas
            ref={canvasRef}
            className="relative z-10 block h-full w-full"
            aria-label={`Interactive 3D geometric topology for ${activeDomain.label}: ${activeDomain.topologyLabel}`}
            role="img"
          />

          {/* Top-Left Stage Hint */}
          <div className="pointer-events-none absolute top-3 left-3 sm:top-4 sm:left-4 z-20 flex items-center gap-2 font-mono text-[0.68rem] text-faint">
            <span
              className="inline-block h-1.5 w-1.5 rounded-full"
              style={{ backgroundColor: `var(${activeDomain.accentVar})` }}
              aria-hidden="true"
            />
            <span>Drag to orbit 3D rig</span>
          </div>

          {/* Bottom-Right Subtle Topology Label */}
          <div className="pointer-events-none absolute bottom-3 right-3 sm:bottom-4 sm:right-4 z-20 font-mono text-[0.64rem] text-faint">
            <span>
              {activeDomain.index} · {activeDomain.topologyLabel}
            </span>
          </div>

          {/* Top-Right Stage Controls (Reset + WCAG Pause/Play without aria-pressed) */}
          <div className="absolute top-3 right-3 sm:top-4 sm:right-4 z-20 flex items-center gap-2">
            <button
              type="button"
              onClick={handleResetView}
              aria-label="Reset 3D rig orientation"
              className="chip inline-flex items-center gap-1.5 bg-bg/70 backdrop-blur-sm px-2.5 py-1 text-mute hover:text-ink cursor-pointer"
            >
              <FiRotateCcw className="text-[0.7rem]" />
              <span className="hidden sm:inline">Reset</span>
            </button>
            <button
              type="button"
              onClick={onTogglePlay}
              aria-label={isPlaying ? "Pause 3D stage" : "Play 3D stage"}
              className="chip inline-flex items-center gap-1.5 bg-bg/70 backdrop-blur-sm px-3 py-1 text-ink hover:border-accent cursor-pointer"
            >
              {isPlaying ? (
                <FiPause className="text-[0.7rem]" />
              ) : (
                <FiPlay className="text-[0.7rem]" />
              )}
              <span>{isPlaying ? "Pause" : "Play"}</span>
            </button>
          </div>
        </div>
      </div>

      {/* 4-Tile Discipline Selector */}
      <div
        role="tablist"
        aria-label="Engineering domains"
        onKeyDown={handleTabKeyDown}
        className="mt-4 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4"
      >
        {domains.map((domain, idx) => {
          const selected = domain.id === activeDomain.id;
          return (
            <button
              key={domain.id}
              ref={(el) => {
                tabRefs.current[idx] = el;
              }}
              id={`hero-domain-tab-${domain.id}`}
              type="button"
              role="tab"
              aria-selected={selected}
              aria-controls="hero-stage-viewport"
              tabIndex={selected ? 0 : -1}
              onClick={() => onSelectDomain(domain.id)}
              className={`group min-w-0 text-left px-3 py-2.5 sm:px-3.5 sm:py-3 transition-colors cursor-pointer border-b-2 ${
                selected
                  ? "border-accent bg-raise/45"
                  : "border-line hover:border-line-strong hover:bg-raise/25"
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="kicker !text-[0.64rem]">{domain.index}</span>
                {/* Non-color active indicator */}
                <span
                  aria-hidden="true"
                  className={`font-mono text-[0.68rem] transition-transform ${
                    selected
                      ? "text-accent font-bold translate-x-0"
                      : "text-faint opacity-50 group-hover:opacity-90"
                  }`}
                >
                  {selected ? "■" : "□"}
                </span>
              </div>
              <div
                className={`mt-1.5 font-display text-sm sm:text-[0.95rem] font-semibold tracking-tight truncate ${
                  selected ? "text-ink" : "text-mute group-hover:text-ink"
                }`}
              >
                {domain.label}
              </div>
              <p className="mt-0.5 text-xs leading-snug text-faint truncate">
                {domain.tagline}
              </p>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default HeroStage3D;
