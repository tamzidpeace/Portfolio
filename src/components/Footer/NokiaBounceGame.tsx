import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  FiArrowLeft,
  FiArrowRight,
  FiArrowUp,
  FiPause,
  FiPlay,
  FiRotateCcw,
} from "react-icons/fi";

export const TILE_SIZE = 36;
export const VIEW_WIDTH = 720; // 20 tiles
export const VIEW_HEIGHT = 324; // 9 tiles
export const BALL_RADIUS = 13;
export const BEST_SCORE_KEY = "ca_nokia_bounce_best_v1";

const GRAVITY = 1180;
const MOVE_ACCEL = 1550;
const AIR_ACCEL = 1150;
const MAX_VX = 250;
const GROUND_FRICTION = 0.84;
const AIR_FRICTION = 0.96;
const JUMP_VY = -495;
const BOUNCE_PAD_VY = -685;

export interface BounceLevelDef {
  id: number;
  name: string;
  rows: string[];
}

export const BOUNCE_LEVELS: BounceLevelDef[] = [
  {
    id: 1,
    name: "Stage 01 · Classic Bricks",
    rows: [
      "################################",
      "#..............................#",
      "#.............R................#",
      "#...........######.............#",
      "#..............................#",
      "#......R...............R.......#",
      "#....####............#####.....#",
      "#..S.....^^..C..............E..#",
      "################BB##############",
    ],
  },
  {
    id: 2,
    name: "Stage 02 · Sky Hoops",
    rows: [
      "####################################",
      "#..................................#",
      "#.........R...............R........#",
      "#.......#####...........#####......#",
      "#..................................#",
      "#...............R..................#",
      "#.............####..........R......#",
      "#..S.....^^.........C.^^........E..#",
      "######BB#################BB#########",
    ],
  },
  {
    id: 3,
    name: "Stage 03 · Nokia Finale",
    rows: [
      "########################################",
      "#......................................#",
      "#...........R...............R..........#",
      "#.........#####...........#####........#",
      "#.....................R................#",
      "#.....R.............#####.......R......#",
      "#..............................####....#",
      "#..S.....^^....^^..C......^^........E..#",
      "######BB#############BB#################",
    ],
  },
];

export interface RingEntity {
  id: string;
  col: number;
  row: number;
  x: number;
  y: number;
  collected: boolean;
}

export interface CheckpointEntity {
  id: string;
  col: number;
  row: number;
  x: number;
  y: number;
  activated: boolean;
}

export interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  color: string;
  size: number;
}

export interface ParsedLevel {
  width: number;
  height: number;
  cols: number;
  rows: number;
  grid: string[][];
  spawn: { x: number; y: number };
  exit: { x: number; y: number; col: number; row: number };
  rings: RingEntity[];
  checkpoints: CheckpointEntity[];
}

export function parseBounceLevel(def: BounceLevelDef): ParsedLevel {
  const rows = def.rows.length;
  const cols = def.rows[0].length;
  const grid = def.rows.map((r) => r.split(""));
  let spawn = { x: TILE_SIZE * 2.5, y: TILE_SIZE * 7.5 - BALL_RADIUS };
  let exit = {
    x: (cols - 3) * TILE_SIZE + TILE_SIZE / 2,
    y: (rows - 2) * TILE_SIZE + TILE_SIZE / 2,
    col: cols - 3,
    row: rows - 2,
  };
  const rings: RingEntity[] = [];
  const checkpoints: CheckpointEntity[] = [];

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const ch = grid[r][c];
      const cx = c * TILE_SIZE + TILE_SIZE / 2;
      const cy = r * TILE_SIZE + TILE_SIZE / 2;
      if (ch === "S") {
        spawn = { x: cx, y: (r + 1) * TILE_SIZE - BALL_RADIUS - 1 };
        grid[r][c] = ".";
      } else if (ch === "R") {
        rings.push({ id: `${r}-${c}`, col: c, row: r, x: cx, y: cy, collected: false });
        grid[r][c] = ".";
      } else if (ch === "C") {
        checkpoints.push({ id: `${r}-${c}`, col: c, row: r, x: cx, y: cy, activated: false });
        grid[r][c] = ".";
      } else if (ch === "E") {
        exit = { x: cx, y: cy, col: c, row: r };
        grid[r][c] = ".";
      }
    }
  }

  return {
    width: cols * TILE_SIZE,
    height: rows * TILE_SIZE,
    cols,
    rows,
    grid,
    spawn,
    exit,
    rings,
    checkpoints,
  };
}

export interface InputState {
  left: boolean;
  right: boolean;
  jump: boolean;
}

export interface BounceWorldState {
  levelIdx: number;
  level: ParsedLevel;
  ball: {
    x: number;
    y: number;
    vx: number;
    vy: number;
    angle: number;
    onGround: boolean;
    squash: number; // 1 = normal, >1 wide, <1 tall
    coyoteTimer: number;
    jumpBuffer: number;
    invulnTimer: number;
  };
  respawn: { x: number; y: number };
  cameraX: number;
  score: number;
  lives: number;
  particles: Particle[];
  status: "ready" | "playing" | "paused" | "stage_clear" | "gameover" | "victory";
}

export function createWorldForLevel(
  levelIdx: number,
  carryScore = 0,
  carryLives = 3,
  status: BounceWorldState["status"] = "ready",
): BounceWorldState {
  const safeIdx = Math.max(0, Math.min(levelIdx, BOUNCE_LEVELS.length - 1));
  const level = parseBounceLevel(BOUNCE_LEVELS[safeIdx]);
  return {
    levelIdx: safeIdx,
    level,
    ball: {
      x: level.spawn.x,
      y: level.spawn.y,
      vx: 0,
      vy: 0,
      angle: 0,
      onGround: true,
      squash: 1,
      coyoteTimer: 0.11,
      jumpBuffer: 0,
      invulnTimer: 0,
    },
    respawn: { ...level.spawn },
    cameraX: 0,
    score: carryScore,
    lives: carryLives,
    particles: [],
    status,
  };
}

export interface PhysicsStepEvents {
  ringCollected?: boolean;
  allRingsCollected?: boolean;
  checkpointReached?: boolean;
  bouncedPad?: boolean;
  spikeHit?: boolean;
  stageCleared?: boolean;
  gameOver?: boolean;
  victory?: boolean;
}

function isSolidTile(ch: string | undefined): boolean {
  return ch === "#" || ch === "B";
}

export function stepBouncePhysics(
  world: BounceWorldState,
  input: InputState,
  dt: number,
): PhysicsStepEvents {
  const events: PhysicsStepEvents = {};
  if (world.status !== "playing") return events;

  const clampedDt = Math.min(dt, 0.033);
  const { ball, level } = world;

  if (ball.invulnTimer > 0) {
    ball.invulnTimer = Math.max(0, ball.invulnTimer - clampedDt);
  }

  // Update jump buffer & coyote timer
  if (input.jump) {
    ball.jumpBuffer = 0.12;
  } else {
    ball.jumpBuffer = Math.max(0, ball.jumpBuffer - clampedDt);
  }

  // Horizontal movement
  const accel = ball.onGround ? MOVE_ACCEL : AIR_ACCEL;
  if (input.left && !input.right) {
    ball.vx -= accel * clampedDt;
  } else if (input.right && !input.left) {
    ball.vx += accel * clampedDt;
  } else {
    ball.vx *= Math.pow(ball.onGround ? GROUND_FRICTION : AIR_FRICTION, clampedDt * 60);
    if (Math.abs(ball.vx) < 4) ball.vx = 0;
  }
  ball.vx = Math.max(-MAX_VX, Math.min(MAX_VX, ball.vx));

  // Execute buffered jump if grounded or within coyote window
  if (ball.jumpBuffer > 0 && ball.coyoteTimer > 0) {
    ball.vy = JUMP_VY;
    ball.onGround = false;
    ball.coyoteTimer = 0;
    ball.jumpBuffer = 0;
    ball.squash = 0.78;
  }

  // Gravity
  ball.vy += GRAVITY * clampedDt;
  if (ball.vy > 820) ball.vy = 820;

  // Move X & resolve solid tile collisions
  ball.x += ball.vx * clampedDt;
  ball.angle += (ball.vx * clampedDt) / BALL_RADIUS;

  const minRowX = Math.max(0, Math.floor((ball.y - BALL_RADIUS + 2) / TILE_SIZE));
  const maxRowX = Math.min(level.rows - 1, Math.floor((ball.y + BALL_RADIUS - 2) / TILE_SIZE));
  const minColX = Math.max(0, Math.floor((ball.x - BALL_RADIUS) / TILE_SIZE));
  const maxColX = Math.min(level.cols - 1, Math.floor((ball.x + BALL_RADIUS) / TILE_SIZE));

  for (let r = minRowX; r <= maxRowX; r++) {
    for (let c = minColX; c <= maxColX; c++) {
      if (isSolidTile(level.grid[r]?.[c])) {
        const tileLeft = c * TILE_SIZE;
        const tileRight = tileLeft + TILE_SIZE;
        if (ball.vx > 0 && ball.x + BALL_RADIUS > tileLeft && ball.x < tileLeft) {
          ball.x = tileLeft - BALL_RADIUS;
          ball.vx = -ball.vx * 0.25;
        } else if (ball.vx < 0 && ball.x - BALL_RADIUS < tileRight && ball.x > tileRight) {
          ball.x = tileRight + BALL_RADIUS;
          ball.vx = -ball.vx * 0.25;
        }
      }
    }
  }

  // Clamp inside world bounds
  ball.x = Math.max(TILE_SIZE + BALL_RADIUS, Math.min(level.width - TILE_SIZE - BALL_RADIUS, ball.x));

  // Move Y & resolve solid tile collisions
  const prevVy = ball.vy;
  ball.y += ball.vy * clampedDt;
  ball.onGround = false;

  const minRowY = Math.max(0, Math.floor((ball.y - BALL_RADIUS) / TILE_SIZE));
  const maxRowY = Math.min(level.rows - 1, Math.floor((ball.y + BALL_RADIUS) / TILE_SIZE));
  const minColY = Math.max(0, Math.floor((ball.x - BALL_RADIUS + 3) / TILE_SIZE));
  const maxColY = Math.min(level.cols - 1, Math.floor((ball.x + BALL_RADIUS - 3) / TILE_SIZE));

  let hitBouncePad = false;
  for (let r = minRowY; r <= maxRowY; r++) {
    for (let c = minColY; c <= maxColY; c++) {
      const tile = level.grid[r]?.[c];
      if (!isSolidTile(tile)) continue;
      const tileTop = r * TILE_SIZE;
      const tileBottom = tileTop + TILE_SIZE;

      if (ball.vy >= 0 && ball.y + BALL_RADIUS > tileTop && ball.y < tileTop + TILE_SIZE * 0.65) {
        ball.y = tileTop - BALL_RADIUS;
        if (tile === "B") {
          hitBouncePad = true;
        } else if (prevVy > 260 && !input.jump) {
          // Subtle iconic rubber ball bounce on hard drop
          ball.vy = -prevVy * 0.34;
          ball.squash = 1.24;
          ball.onGround = false;
        } else {
          ball.vy = 0;
          ball.onGround = true;
          if (prevVy > 140) ball.squash = 1.18;
        }
      } else if (ball.vy < 0 && ball.y - BALL_RADIUS < tileBottom && ball.y > tileBottom - TILE_SIZE * 0.65) {
        ball.y = tileBottom + BALL_RADIUS;
        ball.vy = Math.abs(ball.vy) * 0.25;
      }
    }
  }

  if (hitBouncePad) {
    ball.vy = BOUNCE_PAD_VY;
    ball.onGround = false;
    ball.coyoteTimer = 0;
    ball.squash = 0.72;
    events.bouncedPad = true;
    for (let i = 0; i < 6; i++) {
      world.particles.push({
        x: ball.x + (Math.random() - 0.5) * 16,
        y: ball.y + BALL_RADIUS,
        vx: (Math.random() - 0.5) * 90,
        vy: -60 - Math.random() * 80,
        life: 0.35,
        color: "#38bdf8",
        size: 3,
      });
    }
  }

  if (ball.onGround) {
    ball.coyoteTimer = 0.11;
  } else {
    ball.coyoteTimer = Math.max(0, ball.coyoteTimer - clampedDt);
  }

  // Relax squash back toward 1
  ball.squash += (1 - ball.squash) * Math.min(1, clampedDt * 14);

  // Collect golden rings
  for (const ring of level.rings) {
    if (ring.collected) continue;
    const dx = ball.x - ring.x;
    const dy = ball.y - ring.y;
    if (dx * dx + dy * dy < (BALL_RADIUS + 14) * (BALL_RADIUS + 14)) {
      ring.collected = true;
      world.score += 150;
      events.ringCollected = true;
      for (let i = 0; i < 10; i++) {
        const ang = (Math.PI * 2 * i) / 10;
        world.particles.push({
          x: ring.x,
          y: ring.y,
          vx: Math.cos(ang) * 110,
          vy: Math.sin(ang) * 110,
          life: 0.45,
          color: "#fbbf24",
          size: 3.5,
        });
      }
      if (level.rings.every((rg) => rg.collected)) {
        events.allRingsCollected = true;
      }
    }
  }

  // Activate checkpoints
  for (const cp of level.checkpoints) {
    if (cp.activated) continue;
    const dx = ball.x - cp.x;
    const dy = ball.y - cp.y;
    if (dx * dx + dy * dy < (BALL_RADIUS + 14) * (BALL_RADIUS + 14)) {
      cp.activated = true;
      world.respawn = { x: cp.x, y: cp.y };
      world.score += 50;
      events.checkpointReached = true;
      for (let i = 0; i < 8; i++) {
        const ang = (Math.PI * 2 * i) / 8;
        world.particles.push({
          x: cp.x,
          y: cp.y,
          vx: Math.cos(ang) * 90,
          vy: Math.sin(ang) * 90,
          life: 0.4,
          color: "#46e08c",
          size: 3,
        });
      }
    }
  }

  // Spike hazard collision
  if (ball.invulnTimer <= 0) {
    const srMin = Math.max(0, Math.floor((ball.y - BALL_RADIUS + 4) / TILE_SIZE));
    const srMax = Math.min(level.rows - 1, Math.floor((ball.y + BALL_RADIUS - 2) / TILE_SIZE));
    const scMin = Math.max(0, Math.floor((ball.x - BALL_RADIUS + 5) / TILE_SIZE));
    const scMax = Math.min(level.cols - 1, Math.floor((ball.x + BALL_RADIUS - 5) / TILE_SIZE));

    let hitSpike = false;
    for (let r = srMin; r <= srMax && !hitSpike; r++) {
      for (let c = scMin; c <= scMax && !hitSpike; c++) {
        const tile = level.grid[r]?.[c];
        if (tile === "^") {
          const spikeTop = r * TILE_SIZE + 10;
          if (ball.y + BALL_RADIUS - 2 > spikeTop) {
            hitSpike = true;
          }
        }
      }
    }

    if (hitSpike) {
      events.spikeHit = true;
      for (let i = 0; i < 14; i++) {
        const ang = (Math.PI * 2 * i) / 14;
        world.particles.push({
          x: ball.x,
          y: ball.y,
          vx: Math.cos(ang) * (80 + Math.random() * 100),
          vy: Math.sin(ang) * (80 + Math.random() * 100) - 40,
          life: 0.55,
          color: "#ef4444",
          size: 4,
        });
      }

      world.lives -= 1;
      if (world.lives <= 0) {
        world.status = "gameover";
        events.gameOver = true;
      } else {
        ball.x = world.respawn.x;
        ball.y = world.respawn.y;
        ball.vx = 0;
        ball.vy = 0;
        ball.invulnTimer = 1.1;
      }
    }
  }

  // Exit gate check (unlocked when all rings collected)
  const allRingsDone = level.rings.every((r) => r.collected);
  if (allRingsDone && world.status === "playing") {
    const dx = ball.x - level.exit.x;
    const dy = ball.y - level.exit.y;
    if (dx * dx + dy * dy < (BALL_RADIUS + 18) * (BALL_RADIUS + 18)) {
      world.score += 300;
      if (world.levelIdx >= BOUNCE_LEVELS.length - 1) {
        world.status = "victory";
        events.victory = true;
      } else {
        world.status = "stage_clear";
        events.stageCleared = true;
      }
    }
  }

  // Update particles
  for (let i = world.particles.length - 1; i >= 0; i--) {
    const p = world.particles[i];
    p.x += p.vx * clampedDt;
    p.y += p.vy * clampedDt;
    p.vy += 260 * clampedDt;
    p.life -= clampedDt;
    if (p.life <= 0) world.particles.splice(i, 1);
  }

  // Smooth horizontal camera tracking
  const maxCam = Math.max(0, level.width - VIEW_WIDTH);
  const targetCam = Math.max(0, Math.min(maxCam, ball.x - VIEW_WIDTH * 0.42));
  world.cameraX += (targetCam - world.cameraX) * Math.min(1, clampedDt * 8);

  return events;
}

function readBestScore(): number {
  try {
    const raw = window.localStorage.getItem(BEST_SCORE_KEY);
    const parsed = raw ? Number.parseInt(raw, 10) : 0;
    return Number.isFinite(parsed) && parsed > 0 ? parsed : 0;
  } catch {
    return 0;
  }
}

function writeBestScore(val: number): void {
  try {
    window.localStorage.setItem(BEST_SCORE_KEY, String(val));
  } catch {
    // ignore
  }
}

function drawBounceFrame(
  ctx: CanvasRenderingContext2D,
  world: BounceWorldState,
  timeSec: number,
  isLight: boolean,
): void {
  const { level, ball, cameraX } = world;
  const allRingsDone = level.rings.every((r) => r.collected);

  // Nostalgic sky backdrop (adapts cleanly to dark / light theme)
  const skyGrad = ctx.createLinearGradient(0, 0, 0, VIEW_HEIGHT);
  if (isLight) {
    skyGrad.addColorStop(0, "#d9eef9");
    skyGrad.addColorStop(1, "#eaf6fc");
  } else {
    skyGrad.addColorStop(0, "#0b1322");
    skyGrad.addColorStop(1, "#122138");
  }
  ctx.fillStyle = skyGrad;
  ctx.fillRect(0, 0, VIEW_WIDTH, VIEW_HEIGHT);

  // Subtle retro LCD pixel grid
  ctx.strokeStyle = isLight ? "rgba(18, 24, 38, 0.045)" : "rgba(148, 197, 255, 0.05)";
  ctx.lineWidth = 1;
  const gridOffset = -(cameraX % TILE_SIZE);
  for (let x = gridOffset; x < VIEW_WIDTH; x += TILE_SIZE) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, VIEW_HEIGHT);
    ctx.stroke();
  }
  for (let y = 0; y < VIEW_HEIGHT; y += TILE_SIZE) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(VIEW_WIDTH, y);
    ctx.stroke();
  }

  ctx.save();
  ctx.translate(-Math.round(cameraX), 0);

  // Visible columns
  const startCol = Math.max(0, Math.floor(cameraX / TILE_SIZE) - 1);
  const endCol = Math.min(level.cols - 1, Math.ceil((cameraX + VIEW_WIDTH) / TILE_SIZE) + 1);

  // Draw tiles
  for (let r = 0; r < level.rows; r++) {
    for (let c = startCol; c <= endCol; c++) {
      const tile = level.grid[r][c];
      const x = c * TILE_SIZE;
      const y = r * TILE_SIZE;

      if (tile === "#") {
        // Iconic Nokia Bounce terracotta red brick
        ctx.fillStyle = "#b9382c";
        ctx.fillRect(x, y, TILE_SIZE, TILE_SIZE);

        // Top & left highlight bevel
        ctx.fillStyle = "rgba(255, 196, 176, 0.28)";
        ctx.fillRect(x, y, TILE_SIZE, 2.5);
        ctx.fillRect(x, y, 2.5, TILE_SIZE);

        // Mortar lines (2-row brick pattern)
        ctx.fillStyle = isLight ? "#7c221b" : "#4a1410";
        ctx.fillRect(x, y + TILE_SIZE / 2 - 1, TILE_SIZE, 2);
        ctx.fillRect(x, y + TILE_SIZE - 2, TILE_SIZE, 2);
        ctx.fillRect(x + TILE_SIZE / 2 - 1, y, 2, TILE_SIZE / 2);
        ctx.fillRect(x + TILE_SIZE - 2, y + TILE_SIZE / 2, 2, TILE_SIZE / 2);
      } else if (tile === "B") {
        // Classic blue rubber spring pad
        ctx.fillStyle = "#0ea5e9";
        ctx.fillRect(x + 1, y + 4, TILE_SIZE - 2, TILE_SIZE - 4);
        ctx.fillStyle = "#38bdf8";
        ctx.fillRect(x + 3, y + 4, TILE_SIZE - 6, 6);
        // Upward chevron
        ctx.strokeStyle = "#ffffff";
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.moveTo(x + 10, y + 23);
        ctx.lineTo(x + TILE_SIZE / 2, y + 14);
        ctx.lineTo(x + TILE_SIZE - 10, y + 23);
        ctx.stroke();
      } else if (tile === "^") {
        // Classic metallic danger spikes (2 twin thorns per tile)
        const base = y + TILE_SIZE;
        for (let s = 0; s < 2; s++) {
          const sx = x + s * (TILE_SIZE / 2);
          const half = TILE_SIZE / 2;
          ctx.beginPath();
          ctx.moveTo(sx + 2, base);
          ctx.lineTo(sx + half / 2, y + 8);
          ctx.lineTo(sx + half - 2, base);
          ctx.closePath();
          ctx.fillStyle = "#cbd5e1";
          ctx.fill();
          ctx.strokeStyle = "#ef4444";
          ctx.lineWidth = 1.5;
          ctx.stroke();
        }
      }
    }
  }

  // Draw checkpoints
  for (const cp of level.checkpoints) {
    const pulse = Math.sin(timeSec * 4) * 2;
    ctx.save();
    ctx.translate(cp.x, cp.y + pulse * 0.5);
    ctx.rotate(Math.PI / 4);
    ctx.fillStyle = cp.activated ? "#46e08c" : "#64748b";
    ctx.fillRect(-8, -8, 16, 16);
    ctx.strokeStyle = cp.activated ? "#d1fae5" : "#cbd5e1";
    ctx.lineWidth = 2;
    ctx.strokeRect(-8, -8, 16, 16);
    ctx.restore();
  }

  // Draw exit gate
  {
    const ex = level.exit.col * TILE_SIZE;
    const ey = level.exit.row * TILE_SIZE - 10;
    const gateW = TILE_SIZE;
    const gateH = TILE_SIZE + 10;

    if (allRingsDone) {
      const glow = 0.45 + 0.35 * Math.sin(timeSec * 5);
      ctx.fillStyle = `rgba(70, 224, 140, ${glow * 0.35})`;
      ctx.fillRect(ex - 4, ey - 4, gateW + 8, gateH + 4);
    }

    ctx.fillStyle = allRingsDone ? "#052e1c" : "#334155";
    ctx.fillRect(ex + 2, ey, gateW - 4, gateH);
    ctx.strokeStyle = allRingsDone ? "#46e08c" : "#94a3b8";
    ctx.lineWidth = 3;
    ctx.strokeRect(ex + 2, ey, gateW - 4, gateH);

    // Classic diagonal hatch or OPEN label
    ctx.fillStyle = allRingsDone ? "#46e08c" : "#94a3b8";
    ctx.font = "700 9px 'JetBrains Mono', monospace";
    ctx.textAlign = "center";
    ctx.fillText(allRingsDone ? "OPEN" : "LOCK", ex + gateW / 2, ey + gateH / 2 + 3);
  }

  // Draw golden rings (classic Nokia Bounce vertical hoops)
  for (const ring of level.rings) {
    const bob = Math.sin(timeSec * 3.5 + ring.col) * 2.5;
    ctx.save();
    ctx.translate(ring.x, ring.y + bob);

    ctx.beginPath();
    ctx.ellipse(0, 0, 7, 15, 0, 0, Math.PI * 2);
    ctx.lineWidth = 4.5;
    ctx.strokeStyle = ring.collected
      ? "rgba(148, 163, 184, 0.45)"
      : "#f59e0b";
    ctx.stroke();

    if (!ring.collected) {
      ctx.beginPath();
      ctx.ellipse(-1.5, -3, 4.5, 11, 0, 0, Math.PI * 2);
      ctx.lineWidth = 1.6;
      ctx.strokeStyle = "#fef08a";
      ctx.stroke();
    }
    ctx.restore();
  }

  // Draw particles
  for (const p of world.particles) {
    ctx.globalAlpha = Math.max(0, Math.min(1, p.life * 2));
    ctx.fillStyle = p.color;
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;

  // Draw iconic red glossy Nokia Bounce ball
  const blinkSkip = ball.invulnTimer > 0 && Math.floor(timeSec * 18) % 2 === 0;
  if (!blinkSkip && world.status !== "gameover") {
    ctx.save();
    ctx.translate(ball.x, ball.y);
    const sx = ball.squash;
    const sy = 2 - ball.squash;
    ctx.scale(sx, sy);

    // Soft drop shadow
    ctx.beginPath();
    ctx.arc(0, 2, BALL_RADIUS, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(0,0,0,0.22)";
    ctx.fill();

    // Red radial gradient sphere
    const grad = ctx.createRadialGradient(-4, -5, 2, 0, 0, BALL_RADIUS);
    grad.addColorStop(0, "#ff7b7b");
    grad.addColorStop(0.35, "#ef233c");
    grad.addColorStop(1, "#8d0801");
    ctx.beginPath();
    ctx.arc(0, 0, BALL_RADIUS, 0, Math.PI * 2);
    ctx.fillStyle = grad;
    ctx.fill();

    // Rolling seam dot to make rotation visibly tactile
    const dotX = Math.cos(ball.angle) * (BALL_RADIUS * 0.55);
    const dotY = Math.sin(ball.angle) * (BALL_RADIUS * 0.55);
    ctx.beginPath();
    ctx.arc(dotX, dotY, 2.2, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(255, 255, 255, 0.45)";
    ctx.fill();

    // Specular highlight
    ctx.beginPath();
    ctx.ellipse(-4, -5, 3.8, 2.4, -0.5, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(255, 255, 255, 0.65)";
    ctx.fill();

    ctx.restore();
  }

  ctx.restore();
}

interface NokiaBounceGameProps {
  resetSignal?: number;
  onMilestone?: (message: string) => void;
}

export default function NokiaBounceGame({
  resetSignal = 0,
  onMilestone,
}: NokiaBounceGameProps): React.ReactElement {
  const worldRef = useRef<BounceWorldState>(createWorldForLevel(0, 0, 3, "ready"));
  const inputRef = useRef<InputState>({ left: false, right: false, jump: false });
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const [hud, setHud] = useState({
    levelIdx: 0,
    levelName: BOUNCE_LEVELS[0].name,
    ringsCollected: 0,
    ringsTotal: worldRef.current.level.rings.length,
    lives: 3,
    score: 0,
    best: readBestScore(),
    status: "ready" as BounceWorldState["status"],
    announcement: "Nokia Bounce ready. Press Space, Enter, or click Play to start.",
  });

  const syncHud = useCallback((announcement?: string) => {
    const w = worldRef.current;
    const ringsCollected = w.level.rings.filter((r) => r.collected).length;
    setHud((prev) => {
      const nextBest = Math.max(prev.best, w.score);
      if (nextBest > prev.best) writeBestScore(nextBest);
      return {
        levelIdx: w.levelIdx,
        levelName: BOUNCE_LEVELS[w.levelIdx].name,
        ringsCollected,
        ringsTotal: w.level.rings.length,
        lives: w.lives,
        score: w.score,
        best: nextBest,
        status: w.status,
        announcement: announcement ?? prev.announcement,
      };
    });
  }, []);

  const startOrResume = useCallback(() => {
    const w = worldRef.current;
    if (w.status === "ready" || w.status === "paused") {
      w.status = "playing";
      syncHud(`Playing ${BOUNCE_LEVELS[w.levelIdx].name}. Collect all rings and reach the exit gate.`);
    } else if (w.status === "stage_clear") {
      worldRef.current = createWorldForLevel(w.levelIdx + 1, w.score, Math.min(3, w.lives + 1), "playing");
      syncHud(`Started ${BOUNCE_LEVELS[worldRef.current.levelIdx].name}.`);
    } else if (w.status === "gameover" || w.status === "victory") {
      worldRef.current = createWorldForLevel(0, 0, 3, "playing");
      syncHud("Restarted from Stage 01.");
    }
    stageRef.current?.focus();
  }, [syncHud]);

  const restartCurrent = useCallback(() => {
    const w = worldRef.current;
    const targetIdx = w.status === "gameover" || w.status === "victory" ? 0 : w.levelIdx;
    const carryScore = targetIdx === 0 ? 0 : w.score;
    worldRef.current = createWorldForLevel(targetIdx, carryScore, 3, "playing");
    inputRef.current = { left: false, right: false, jump: false };
    syncHud(`Restarted ${BOUNCE_LEVELS[targetIdx].name}.`);
    stageRef.current?.focus();
  }, [syncHud]);

  const togglePause = useCallback(() => {
    const w = worldRef.current;
    if (w.status === "playing") {
      w.status = "paused";
      inputRef.current = { left: false, right: false, jump: false };
      syncHud("Game paused.");
    } else if (w.status === "paused") {
      w.status = "playing";
      syncHud("Game resumed.");
    }
  }, [syncHud]);

  // External reset from Footer terminal (`game` / `bounce`)
  useEffect(() => {
    if (resetSignal === 0) return;
    worldRef.current = createWorldForLevel(0, 0, 3, "playing");
    inputRef.current = { left: false, right: false, jump: false };
    syncHud("Nokia Bounce started from Stage 01.");
    stageRef.current?.focus();
  }, [resetSignal, syncHud]);

  // Main animation loop (renders even in ready/paused so canvas is crisp immediately)
  useEffect(() => {
    let rafId = 0;
    let lastTime = performance.now();

    const loop = (now: number) => {
      const dt = (now - lastTime) / 1000;
      lastTime = now;

      const w = worldRef.current;
      const events = stepBouncePhysics(w, inputRef.current, dt);

      if (events.victory) {
        syncHud(`All ${BOUNCE_LEVELS.length} stages cleared! Final score ${w.score}.`);
        onMilestone?.(`nokia bounce cleared ✓ (score: ${w.score})`);
      } else if (events.stageCleared) {
        syncHud(`${BOUNCE_LEVELS[w.levelIdx].name} cleared! Press Enter for next stage.`);
        onMilestone?.(`stage ${w.levelIdx + 1} cleared ✓ (score: ${w.score})`);
      } else if (events.gameOver) {
        syncHud(`Game over! Final score ${w.score}. Press Enter or R to try again.`);
      } else if (events.allRingsCollected) {
        syncHud("All rings collected! Exit gate is now OPEN.");
      } else if (events.ringCollected) {
        const done = w.level.rings.filter((r) => r.collected).length;
        syncHud(`Ring collected! ${done} of ${w.level.rings.length}.`);
      } else if (events.checkpointReached) {
        syncHud("Checkpoint saved!");
      } else if (events.spikeHit) {
        syncHud(`Ouch! Hit a spike. ${w.lives} ${w.lives === 1 ? "life" : "lives"} left.`);
      }

      const canvas = canvasRef.current;
      if (canvas) {
        const ctx = canvas.getContext("2d");
        if (ctx) {
          const isLight = document.documentElement.classList.contains("light");
          drawBounceFrame(ctx, w, now / 1000, isLight);
        }
      }

      rafId = window.requestAnimationFrame(loop);
    };

    rafId = window.requestAnimationFrame(loop);
    return () => window.cancelAnimationFrame(rafId);
  }, [syncHud, onMilestone]);

  // Focus-scoped keyboard accessibility (never hijacks scrolling unless focused!)
  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const code = e.code;
    const key = e.key;

    if (
      key === "ArrowLeft" ||
      key === "ArrowRight" ||
      key === "ArrowUp" ||
      key === "ArrowDown" ||
      key === " " ||
      code === "Space"
    ) {
      e.preventDefault();
    }

    if (key === "ArrowLeft" || key === "a" || key === "A") {
      if (worldRef.current.status === "ready") startOrResume();
      inputRef.current.left = true;
    } else if (key === "ArrowRight" || key === "d" || key === "D") {
      if (worldRef.current.status === "ready") startOrResume();
      inputRef.current.right = true;
    } else if (key === "ArrowUp" || key === "w" || key === "W" || key === " " || code === "Space") {
      if (worldRef.current.status !== "playing") {
        startOrResume();
      }
      inputRef.current.jump = true;
    } else if (key === "Enter") {
      e.preventDefault();
      if (worldRef.current.status !== "playing") {
        startOrResume();
      }
    } else if (key === "p" || key === "P") {
      e.preventDefault();
      togglePause();
    } else if (key === "r" || key === "R") {
      e.preventDefault();
      restartCurrent();
    }
  };

  const handleKeyUp = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const key = e.key;
    const code = e.code;
    if (key === "ArrowLeft" || key === "a" || key === "A") {
      inputRef.current.left = false;
    } else if (key === "ArrowRight" || key === "d" || key === "D") {
      inputRef.current.right = false;
    } else if (key === "ArrowUp" || key === "w" || key === "W" || key === " " || code === "Space") {
      inputRef.current.jump = false;
    }
  };

  const handleBlur = () => {
    inputRef.current = { left: false, right: false, jump: false };
  };

  const holdControl = (control: keyof InputState, pressed: boolean) => {
    if (pressed && worldRef.current.status === "ready") {
      startOrResume();
    }
    inputRef.current[control] = pressed;
  };

  const allRingsCollected = hud.ringsCollected >= hud.ringsTotal && hud.ringsTotal > 0;

  return (
    <div
      data-testid="nokia-bounce-game"
      className="card overflow-hidden !rounded-2xl border-line bg-card/85 backdrop-blur-md"
    >
      {/* Top Nokia-inspired console bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line bg-raise/85 px-4 py-3 sm:px-5">
        <div className="flex items-center gap-2.5 min-w-0">
          <span className="inline-block h-3 w-3 rounded-full bg-gradient-to-br from-red-400 via-red-600 to-red-900 shadow-[0_0_10px_rgba(239,68,68,0.6)] shrink-0" />
          <div className="min-w-0">
            <h3 className="font-display text-sm sm:text-base font-semibold text-ink leading-tight">
              Nokia Bounce
            </h3>
            <p className="font-mono text-[0.64rem] text-faint truncate">
              {hud.levelName} · classic red-ball arcade
            </p>
          </div>
        </div>

        {/* HUD Badges */}
        <div className="flex flex-wrap items-center gap-2 font-mono text-[0.7rem]">
          <span
            data-testid="bounce-rings"
            className={`rounded-lg border px-2.5 py-1 tabular-nums ${
              allRingsCollected
                ? "border-accent/45 bg-accent/15 text-accent font-semibold"
                : "border-line bg-card text-ink"
            }`}
          >
            Rings {hud.ringsCollected}/{hud.ringsTotal}
          </span>
          <span
            data-testid="bounce-lives"
            aria-label={`Lives remaining: ${hud.lives}`}
            className="rounded-lg border border-line bg-card px-2.5 py-1 text-red-400 tabular-nums"
          >
            {"●".repeat(Math.max(0, hud.lives))}
            {"○".repeat(Math.max(0, 3 - hud.lives))}
          </span>
          <span
            data-testid="bounce-score"
            className="rounded-lg border border-line bg-card px-2.5 py-1 text-ink tabular-nums"
          >
            Score {hud.score}
          </span>
          <span
            data-testid="bounce-best"
            className="hidden sm:inline-block rounded-lg border border-line bg-card px-2.5 py-1 text-accent tabular-nums"
          >
            Best {hud.best}
          </span>
        </div>
      </div>

      {/* Interactive Focusable Game Viewport */}
      <div className="p-4 sm:p-5">
        <div
          ref={stageRef}
          tabIndex={0}
          role="application"
          aria-label="Nokia Bounce arcade game. Focus here and use Left/Right or A/D to roll, Up/W/Space to jump, P to pause, R to restart."
          onKeyDown={handleKeyDown}
          onKeyUp={handleKeyUp}
          onBlur={handleBlur}
          onClick={() => stageRef.current?.focus()}
          className="relative mx-auto w-full max-w-[760px] overflow-hidden rounded-xl border border-line-strong bg-[#0b1322] focus:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg cursor-pointer select-none"
        >
          <canvas
            ref={canvasRef}
            width={VIEW_WIDTH}
            height={VIEW_HEIGHT}
            className="block w-full h-auto aspect-[20/9]"
          />

          {/* Overlay states (Ready / Paused / Stage Clear / Game Over / Victory) */}
          {hud.status !== "playing" && (
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-bg/70 backdrop-blur-[3px] px-4 text-center">
              {hud.status === "ready" && (
                <>
                  <span className="font-mono text-[0.65rem] uppercase tracking-[0.2em] text-accent">
                    Retro Break · 3 Stages
                  </span>
                  <p className="mt-1 font-display text-xl sm:text-2xl font-semibold text-ink">
                    Nokia Bounce Classic
                  </p>
                  <p className="mt-1 max-w-md font-mono text-[0.7rem] text-mute">
                    Roll through every golden ring to unlock the green exit gate. Watch out for spikes &amp; ride blue bounce pads!
                  </p>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      startOrResume();
                    }}
                    className="btn btn-solid mt-4 !py-2 !px-5 !text-xs"
                  >
                    <FiPlay className="text-xs" /> Play Bounce (Enter / Space)
                  </button>
                </>
              )}

              {hud.status === "paused" && (
                <>
                  <p className="font-display text-2xl font-semibold text-ink">
                    Paused
                  </p>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      togglePause();
                    }}
                    className="btn btn-solid mt-3 !py-2 !px-5 !text-xs"
                  >
                    <FiPlay className="text-xs" /> Resume (P)
                  </button>
                </>
              )}

              {hud.status === "stage_clear" && (
                <>
                  <span className="font-mono text-[0.68rem] uppercase tracking-[0.2em] text-accent">
                    Stage Complete ✓
                  </span>
                  <p className="mt-1 font-display text-2xl font-semibold text-ink">
                    {hud.levelName} Cleared!
                  </p>
                  <p className="mt-1 font-mono text-xs text-mute">
                    Score: {hud.score} · +1 Bonus Life
                  </p>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      startOrResume();
                    }}
                    className="btn btn-solid mt-4 !py-2 !px-5 !text-xs"
                  >
                    Next Stage → (Enter)
                  </button>
                </>
              )}

              {hud.status === "gameover" && (
                <>
                  <span className="font-mono text-[0.68rem] uppercase tracking-[0.2em] text-warn">
                    Ball Popped!
                  </span>
                  <p className="mt-1 font-display text-2xl font-semibold text-ink">
                    Game Over
                  </p>
                  <p className="mt-1 font-mono text-xs text-mute">
                    Final Score: {hud.score} · Best: {hud.best}
                  </p>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      restartCurrent();
                    }}
                    className="btn btn-solid mt-4 !py-2 !px-5 !text-xs"
                  >
                    <FiRotateCcw className="text-xs" /> Try Again (Enter / R)
                  </button>
                </>
              )}

              {hud.status === "victory" && (
                <>
                  <span className="font-mono text-[0.68rem] uppercase tracking-[0.2em] text-accent">
                    All 3 Stages Cleared 🏆
                  </span>
                  <p className="mt-1 font-display text-2xl font-semibold text-ink">
                    Nokia Bounce Champion!
                  </p>
                  <p className="mt-1 font-mono text-xs text-mute">
                    Final Score: {hud.score} · Best: {hud.best}
                  </p>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      restartCurrent();
                    }}
                    className="btn btn-solid mt-4 !py-2 !px-5 !text-xs"
                  >
                    <FiRotateCcw className="text-xs" /> Play Again
                  </button>
                </>
              )}
            </div>
          )}
        </div>

        {/* Screen reader live region */}
        <p className="sr-only" aria-live="polite" data-testid="bounce-status">
          {hud.announcement}
        </p>

        {/* Bottom Controls + Keyboard Legend */}
        <div className="mx-auto mt-4 flex max-w-[760px] flex-col sm:flex-row items-center justify-between gap-3">
          {/* On-screen accessible D-pad + Jump */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              aria-label="Roll left"
              onPointerDown={() => holdControl("left", true)}
              onPointerUp={() => holdControl("left", false)}
              onPointerLeave={() => holdControl("left", false)}
              onPointerCancel={() => holdControl("left", false)}
              className="flex h-10 w-11 items-center justify-center rounded-xl border border-line-strong bg-raise text-ink hover:border-accent hover:text-accent active:scale-95 transition-all cursor-pointer select-none"
            >
              <FiArrowLeft className="text-base" />
            </button>
            <button
              type="button"
              aria-label="Roll right"
              onPointerDown={() => holdControl("right", true)}
              onPointerUp={() => holdControl("right", false)}
              onPointerLeave={() => holdControl("right", false)}
              onPointerCancel={() => holdControl("right", false)}
              className="flex h-10 w-11 items-center justify-center rounded-xl border border-line-strong bg-raise text-ink hover:border-accent hover:text-accent active:scale-95 transition-all cursor-pointer select-none"
            >
              <FiArrowRight className="text-base" />
            </button>
            <button
              type="button"
              aria-label="Jump"
              onPointerDown={() => holdControl("jump", true)}
              onPointerUp={() => holdControl("jump", false)}
              onPointerLeave={() => holdControl("jump", false)}
              onPointerCancel={() => holdControl("jump", false)}
              className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-accent/45 bg-accent/15 px-4 font-mono text-xs font-semibold text-accent hover:bg-accent hover:text-accent-ink active:scale-95 transition-all cursor-pointer select-none"
            >
              <FiArrowUp className="text-sm" /> Jump
            </button>
          </div>

          {/* Keyboard hints + Utility buttons */}
          <div className="flex flex-wrap sm:flex-nowrap items-center justify-center gap-2 font-mono text-[0.66rem] text-faint">
            <span className="hidden lg:inline whitespace-nowrap">
              <kbd className="rounded border border-line bg-raise px-1.5 py-0.5 text-ink">←/→</kbd>{" "}
              <kbd className="rounded border border-line bg-raise px-1.5 py-0.5 text-ink">A/D</kbd> ·{" "}
              <kbd className="rounded border border-line bg-raise px-1.5 py-0.5 text-ink">Space/↑</kbd> Jump ·{" "}
              <kbd className="rounded border border-line bg-raise px-1.5 py-0.5 text-ink">P</kbd> ·{" "}
              <kbd className="rounded border border-line bg-raise px-1.5 py-0.5 text-ink">R</kbd>
            </span>
            <button
              type="button"
              onClick={togglePause}
              disabled={hud.status !== "playing" && hud.status !== "paused"}
              aria-label={hud.status === "paused" ? "Resume game" : "Pause game"}
              className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-line bg-raise px-2.5 py-1.5 text-mute hover:border-line-strong hover:text-ink disabled:opacity-40 cursor-pointer"
            >
              {hud.status === "paused" ? <FiPlay className="text-xs" /> : <FiPause className="text-xs" />}
              {hud.status === "paused" ? "Resume" : "Pause"}
            </button>
            <button
              type="button"
              onClick={restartCurrent}
              aria-label="Restart level"
              className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-line bg-raise px-2.5 py-1.5 text-mute hover:border-line-strong hover:text-ink cursor-pointer"
            >
              <FiRotateCcw className="text-xs" /> Reset
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
