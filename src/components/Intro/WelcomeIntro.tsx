import React, { useCallback, useEffect, useRef, useState } from "react";
import { FiArrowRight, FiRotateCcw } from "react-icons/fi";

export type CellValue = "X" | "O" | null;
export type GameOutcome = "win" | "lose" | "draw" | null;

const WIN_LINES: readonly [number, number, number][] = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

export const INTRO_STORAGE_KEY = "ca_intro_seen_v1";

export function evaluateBoard(board: CellValue[]): {
  winner: "X" | "O" | null;
  line: [number, number, number] | null;
  isDraw: boolean;
} {
  for (const line of WIN_LINES) {
    const [a, b, c] = line;
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return { winner: board[a], line, isDraw: false };
    }
  }
  const isDraw = board.every((cell) => cell !== null);
  return { winner: null, line: null, isDraw };
}

/**
 * Smart-but-beatable Tic-Tac-Toe AI ("O"):
 * 1. Always takes an immediate winning move (so player can lose).
 * 2. Blocks an immediate player win most of the time (~70%) — leaving real
 *    strategic fork opportunities so players can win, draw, or lose naturally.
 * 3. Prefers center / corners with slight variety.
 */
export function chooseAiMove(
  board: CellValue[],
  rng: () => number = Math.random,
): number {
  const empty = board
    .map((v, idx) => (v === null ? idx : -1))
    .filter((idx) => idx !== -1);
  if (empty.length === 0) return -1;

  // 1. Take immediate win for O
  for (const idx of empty) {
    const test = [...board];
    test[idx] = "O";
    if (evaluateBoard(test).winner === "O") return idx;
  }

  // 2. Block immediate X win (~70% chance so attentive players still get challenged,
  //    while double-threat forks & lucky openings can beat the AI)
  for (const idx of empty) {
    const test = [...board];
    test[idx] = "X";
    if (evaluateBoard(test).winner === "X") {
      if (rng() < 0.72) return idx;
    }
  }

  // 3. Center or corner preference with slight randomness
  if (board[4] === null && rng() < 0.6) return 4;
  const corners = [0, 2, 6, 8].filter((i) => board[i] === null);
  if (corners.length > 0 && rng() < 0.75) {
    return corners[Math.floor(rng() * corners.length)];
  }

  return empty[Math.floor(rng() * empty.length)];
}

interface WelcomeIntroProps {
  open: boolean;
  onComplete: () => void;
  /** Skip the initial greeting animation delay (useful in tests) */
  initialStage?: "greeting" | "game";
  /** Optional custom AI RNG for deterministic tests */
  aiRng?: () => number;
  /** Delay before AI responds in ms (0 for instant in tests) */
  aiDelayMs?: number;
}

const OUTCOME_COPY: Record<
  Exclude<GameOutcome, null>,
  { badge: string; headline: string; subtext: string; accentClass: string }
> = {
  win: {
    badge: "VICTORY · YOU WON",
    headline: "Congratulations!",
    subtext: "You beat me — and I have something else for you.",
    accentClass: "text-accent border-accent/45 bg-accent/12",
  },
  lose: {
    badge: "ROUND OVER · AI WON",
    headline: "You lost this round —",
    subtext: "but I have something else for you.",
    accentClass: "text-warn border-warn/45 bg-warn/12",
  },
  draw: {
    badge: "EVENLY MATCHED · DRAW",
    headline: "Sharp mind — it's a draw!",
    subtext: "And I have something else for you.",
    accentClass: "text-info border-info/45 bg-info/12",
  },
};

export default function WelcomeIntro({
  open,
  onComplete,
  initialStage = "greeting",
  aiRng,
  aiDelayMs = 340,
}: WelcomeIntroProps): React.ReactElement | null {
  const [stage, setStage] = useState<"greeting" | "game">(initialStage);
  const [closing, setClosing] = useState(false);
  const [board, setBoard] = useState<CellValue[]>(() => Array(9).fill(null));
  const [aiThinking, setAiThinking] = useState(false);
  const [winLine, setWinLine] = useState<[number, number, number] | null>(null);
  const [outcome, setOutcome] = useState<GameOutcome>(null);

  const cellRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const enterBtnRef = useRef<HTMLButtonElement>(null);
  const aiTimerRef = useRef<number | null>(null);

  // Reset state whenever reopened
  useEffect(() => {
    if (!open) return;
    setClosing(false);
    setStage(initialStage);
    setBoard(Array(9).fill(null));
    setAiThinking(false);
    setWinLine(null);
    setOutcome(null);
  }, [open, initialStage]);

  // Lock body scroll while intro overlay is open
  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [open]);

  // Auto-advance from animated Salam greeting into Tic-Tac-Toe
  useEffect(() => {
    if (!open || stage !== "greeting") return;
    const id = window.setTimeout(() => {
      setStage("game");
    }, 2700);
    return () => window.clearTimeout(id);
  }, [open, stage]);

  // Clean up pending AI timer
  useEffect(() => {
    return () => {
      if (aiTimerRef.current !== null) {
        window.clearTimeout(aiTimerRef.current);
      }
    };
  }, []);

  // Auto-focus Enter Portfolio CTA once game ends
  useEffect(() => {
    if (outcome) {
      enterBtnRef.current?.focus();
    }
  }, [outcome]);

  const finishIntro = useCallback(() => {
    if (closing) return;
    setClosing(true);
    try {
      window.sessionStorage.setItem(INTRO_STORAGE_KEY, "1");
    } catch {
      // ignore storage errors
    }
    window.setTimeout(() => {
      onComplete();
    }, 360);
  }, [closing, onComplete]);

  // Allow Escape to skip intro cleanly
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        finishIntro();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, finishIntro]);

  const resetGame = () => {
    if (aiTimerRef.current !== null) {
      window.clearTimeout(aiTimerRef.current);
      aiTimerRef.current = null;
    }
    setBoard(Array(9).fill(null));
    setAiThinking(false);
    setWinLine(null);
    setOutcome(null);
    window.setTimeout(() => cellRefs.current[4]?.focus(), 20);
  };

  const playCell = (index: number) => {
    if (stage !== "game" || aiThinking || outcome || board[index] !== null) {
      return;
    }

    const next = [...board];
    next[index] = "X";
    setBoard(next);

    const afterPlayer = evaluateBoard(next);
    if (afterPlayer.winner === "X") {
      setWinLine(afterPlayer.line);
      setOutcome("win");
      return;
    }
    if (afterPlayer.isDraw) {
      setOutcome("draw");
      return;
    }

    const commitAi = () => {
      const move = chooseAiMove(next, aiRng);
      if (move === -1) {
        setAiThinking(false);
        return;
      }
      const afterAiBoard = [...next];
      afterAiBoard[move] = "O";
      setBoard(afterAiBoard);
      setAiThinking(false);

      const afterAi = evaluateBoard(afterAiBoard);
      if (afterAi.winner === "O") {
        setWinLine(afterAi.line);
        setOutcome("lose");
      } else if (afterAi.isDraw) {
        setOutcome("draw");
      }
    };

    if (aiDelayMs <= 0) {
      commitAi();
    } else {
      setAiThinking(true);
      aiTimerRef.current = window.setTimeout(commitAi, aiDelayMs);
    }
  };

  const handleCellKeyDown = (
    e: React.KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) => {
    const row = Math.floor(index / 3);
    const col = index % 3;
    let target = -1;
    if (e.key === "ArrowRight") target = row * 3 + ((col + 1) % 3);
    else if (e.key === "ArrowLeft") target = row * 3 + ((col + 2) % 3);
    else if (e.key === "ArrowDown") target = ((row + 1) % 3) * 3 + col;
    else if (e.key === "ArrowUp") target = ((row + 2) % 3) * 3 + col;

    if (target !== -1) {
      e.preventDefault();
      cellRefs.current[target]?.focus();
    }
  };

  if (!open) return null;

  const outcomeInfo = outcome ? OUTCOME_COPY[outcome] : null;

  return (
    <div
      data-testid="welcome-intro"
      role="dialog"
      aria-modal="true"
      aria-label="Welcome to Curious Arafat"
      className={`fixed inset-0 z-[120] flex flex-col items-center justify-center overflow-y-auto px-5 py-8 transition-all duration-300 ${
        closing ? "opacity-0 scale-[1.015] pointer-events-none" : "opacity-100 scale-100"
      }`}
      style={{
        background:
          "radial-gradient(ellipse 75% 55% at 50% 15%, color-mix(in srgb, var(--accent) 13%, transparent), transparent 65%), color-mix(in srgb, var(--bg) 93%, transparent)",
        backdropFilter: "blur(10px)",
      }}
    >
      {/* Subtle blueprint grid */}
      <div
        className="pointer-events-none absolute inset-0 grid-lines opacity-55"
        aria-hidden="true"
      />

      {/* Discreet top-right Skip button */}
      <div className="fixed top-5 right-5 z-20">
        <button
          type="button"
          onClick={finishIntro}
          className="inline-flex items-center gap-1.5 rounded-full border border-line bg-card/75 px-3.5 py-1.5 font-mono text-[0.7rem] text-mute hover:border-line-strong hover:text-ink transition-colors backdrop-blur-sm cursor-pointer"
        >
          Skip intro <FiArrowRight className="text-xs" />
        </button>
      </div>

      {/* Main Intro Stage */}
      <div className="relative z-10 w-full max-w-lg">
        {stage === "greeting" ? (
          <div
            data-testid="intro-greeting"
            className="text-center px-2 py-6"
          >
            {/* Arabic calligraphy accent */}
            <p
              dir="rtl"
              lang="ar"
              className="intro-rise text-2xl sm:text-3xl font-medium text-accent/90 tracking-normal"
              style={{ animationDelay: "60ms" }}
            >
              السلام عليكم
            </p>

            {/* Assalamu Alaikum */}
            <h1
              className="intro-rise h-display mt-3 text-4xl sm:text-5xl lg:text-[3.4rem] text-ink"
              style={{ animationDelay: "220ms" }}
            >
              Assalamu Alaikum
            </h1>

            {/* Welcome to Curious Arafat */}
            <p
              className="intro-rise mt-4 font-display text-xl sm:text-2xl text-mute"
              style={{ animationDelay: "460ms" }}
            >
              Welcome to{" "}
              <span className="u-accent text-ink font-semibold">
                Curious Arafat
              </span>
            </p>

            <p
              className="intro-rise mt-5 font-mono text-xs sm:text-[0.78rem] text-faint"
              style={{ animationDelay: "720ms" }}
            >
              Before you explore — let&apos;s play a quick round of Tic-Tac-Toe.
            </p>

            {/* Animated progress bar into the game */}
            <div
              className="intro-rise mx-auto mt-8 h-1 w-48 overflow-hidden rounded-full bg-line"
              style={{ animationDelay: "820ms" }}
              aria-hidden="true"
            >
              <div className="intro-progress-bar h-full rounded-full bg-accent" />
            </div>

            <div
              className="intro-rise mt-6"
              style={{ animationDelay: "920ms" }}
            >
              <button
                type="button"
                onClick={() => setStage("game")}
                className="inline-flex items-center gap-2 font-mono text-xs text-accent hover:underline cursor-pointer"
              >
                Start now <FiArrowRight className="text-xs" />
              </button>
            </div>
          </div>
        ) : (
          <div
            data-testid="intro-tictactoe"
            className="intro-rise rounded-2xl border border-line-strong bg-card/90 shadow-2xl backdrop-blur-md overflow-hidden"
          >
            {/* Header strip */}
            <div className="flex items-center justify-between gap-3 border-b border-line bg-raise/85 px-4 py-3 sm:px-5">
              <div className="flex items-center gap-2 min-w-0">
                <span className="w-2 h-2 rounded-full bg-accent shrink-0" />
                <span className="font-mono text-[0.7rem] text-mute truncate">
                  Assalamu Alaikum · <span className="text-ink">Curious Arafat</span>
                </span>
              </div>
              <span className="font-mono text-[0.68rem] text-faint shrink-0">
                You <span className="text-accent font-semibold">X</span> vs AI{" "}
                <span className="text-info font-semibold">O</span>
              </span>
            </div>

            {/* Body */}
            <div className="p-5 sm:p-6">
              <div className="text-center">
                <span className="font-mono text-[0.66rem] uppercase tracking-[0.2em] text-accent">
                  Quick Icebreaker
                </span>
                <h2 className="h-display mt-1 text-2xl sm:text-3xl text-ink">
                  Tic-Tac-Toe
                </h2>
                <p
                  aria-live="polite"
                  className="mt-1.5 font-mono text-xs text-mute min-h-[1.25rem]"
                >
                  {outcome
                    ? outcomeInfo?.badge
                    : aiThinking
                      ? "AI is thinking…"
                      : "Your turn — place X on any tile (arrow keys + Enter supported)"}
                </p>
              </div>

              {/* 3x3 Board */}
              <div
                role="grid"
                aria-label="Tic-Tac-Toe 3 by 3 board"
                className="mx-auto mt-5 grid max-w-[264px] grid-cols-3 gap-2.5"
              >
                {board.map((cell, idx) => {
                  const row = Math.floor(idx / 3) + 1;
                  const col = (idx % 3) + 1;
                  const isWinningCell = winLine?.includes(idx) ?? false;
                  const isX = cell === "X";
                  const isO = cell === "O";

                  return (
                    <button
                      key={idx}
                      ref={(el) => {
                        cellRefs.current[idx] = el;
                      }}
                      type="button"
                      disabled={Boolean(cell) || aiThinking || Boolean(outcome)}
                      onClick={() => playCell(idx)}
                      onKeyDown={(e) => handleCellKeyDown(e, idx)}
                      aria-label={`Row ${row} Col ${col}, ${cell ?? "empty"}`}
                      className={`group relative flex aspect-square items-center justify-center rounded-xl border font-display text-3xl sm:text-4xl font-bold transition-all duration-200 select-none ${
                        isWinningCell
                          ? isX
                            ? "border-accent bg-accent/22 text-accent shadow-[0_0_24px_-4px_rgba(70,224,140,0.65)] scale-[1.03]"
                            : "border-warn bg-warn/20 text-warn shadow-[0_0_24px_-4px_rgba(255,178,36,0.55)] scale-[1.03]"
                          : isX
                            ? "border-accent/45 bg-accent/10 text-accent"
                            : isO
                              ? "border-info/45 bg-info/10 text-info"
                              : "border-line bg-raise/80 text-faint hover:border-accent/55 hover:bg-raise cursor-pointer active:scale-95"
                      }`}
                    >
                      {cell ? (
                        <span className="intro-pop">{cell}</span>
                      ) : (
                        <span
                          aria-hidden="true"
                          className="text-base font-mono opacity-0 group-hover:opacity-35 transition-opacity text-accent"
                        >
                          X
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Outcome Reveal Card */}
              {outcome && outcomeInfo ? (
                <div
                  data-testid="intro-outcome"
                  className={`intro-rise mt-6 rounded-xl border p-4 text-center ${outcomeInfo.accentClass}`}
                >
                  <p className="font-display text-xl sm:text-2xl font-semibold text-ink">
                    {outcomeInfo.headline}
                  </p>
                  <p className="mt-1 text-sm text-mute leading-relaxed">
                    {outcomeInfo.subtext}
                  </p>
                  <div className="mt-4 flex flex-wrap items-center justify-center gap-2.5">
                    <button
                      ref={enterBtnRef}
                      type="button"
                      onClick={finishIntro}
                      className="btn btn-solid !py-2.5 !px-5 !text-xs"
                    >
                      Enter Portfolio <FiArrowRight className="text-sm" />
                    </button>
                    <button
                      type="button"
                      onClick={resetGame}
                      className="btn btn-ghost !py-2.5 !px-4 !text-xs"
                    >
                      <FiRotateCcw className="text-xs" /> Play again
                    </button>
                  </div>
                </div>
              ) : (
                <div className="mt-5 flex items-center justify-between font-mono text-[0.68rem] text-faint">
                  <button
                    type="button"
                    onClick={resetGame}
                    className="inline-flex items-center gap-1.5 text-mute hover:text-ink transition-colors cursor-pointer"
                  >
                    <FiRotateCcw className="text-xs" /> Reset board
                  </button>
                  <span>Finish a round to enter →</span>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
