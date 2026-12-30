import React, { useCallback, useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FiArrowUp } from "react-icons/fi";
import { profile } from "@/data/profile.ts";
import { apps, catalogStats } from "@/data/apps.ts";
import { useUIStore } from "@/stores";
import NokiaBounceGame from "./Footer/NokiaBounceGame.tsx";

type Line = { kind: "in" | "out" | "ok" | "err"; text: string };

const BOOT: Line[] = [
  { kind: "ok", text: "footer-shell v4.1 — interactive. type `help`, `bounce`, `intro`, or `apps`." },
  {
    kind: "out",
    text: `${catalogStats.shipped} projects in the catalog · ${catalogStats.professional} professional · ${catalogStats.personal} personal`,
  },
];

const NAV_COMMANDS = [
  { to: "/", cmd: "~/", label: "home" },
  { to: "/apps", cmd: "~/apps", label: "app catalog" },
  { to: "/blogs", cmd: "~/blogs", label: "writing" },
  { to: "/about", cmd: "~/about", label: "about" },
  { to: "/resume", cmd: "~/resume", label: "résumé" },
];

const OPEN_TARGETS: Record<string, string> = {
  apps: "/apps",
  blogs: "/blogs",
  about: "/about",
  resume: "/resume",
  home: "/",
};

interface FooterTerminalProps {
  onStartGame: () => void;
  shellEcho: Line | null;
}

function FooterTerminal({
  onStartGame,
  shellEcho,
}: FooterTerminalProps): React.ReactElement {
  const navigate = useNavigate();
  const { theme, toggleTheme } = useUIStore();
  const [lines, setLines] = useState<Line[]>(BOOT);
  const [value, setValue] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const [historyIdx, setHistoryIdx] = useState(-1);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (shellEcho) {
      setLines((prev) => [...prev, shellEcho]);
    }
  }, [shellEcho]);

  useEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [lines]);

  const print = (out: Line[]) => setLines((prev) => [...prev, ...out]);

  const run = (raw: string): void => {
    const cmd = raw.trim();
    if (!cmd) return;
    setHistory((prev) => [cmd, ...prev.slice(0, 29)]);
    setHistoryIdx(-1);

    const out: Line[] = [{ kind: "in", text: cmd }];
    const [bin, ...args] = cmd.toLowerCase().split(/\s+/);

    switch (bin) {
      case "help":
        out.push(
          { kind: "out", text: "whoami        — who is this" },
          { kind: "out", text: "bounce / game — start & focus Nokia Bounce arcade" },
          { kind: "out", text: "intro         — replay Salam & Tic-Tac-Toe welcome" },
          { kind: "out", text: "apps          — list flagship enterprise & personal apps" },
          { kind: "out", text: "theme         — toggle dark / light mode" },
          { kind: "out", text: "ls            — list sections" },
          { kind: "out", text: "open <target> — apps · blogs · about · resume" },
          { kind: "out", text: "social        — where to find me" },
          { kind: "out", text: "stack         — daily drivers" },
          { kind: "out", text: "clear         — wipe the screen" },
        );
        break;
      case "whoami":
        out.push({
          kind: "ok",
          text: "arafat kamal — ai-first full-stack engineer @ neoscoder (akij venture group)",
        });
        break;
      case "game":
      case "play":
      case "bounce":
      case "nokia":
        onStartGame();
        out.push({
          kind: "ok",
          text: "→ Nokia Bounce started & focused — use ←/→ (or A/D) to roll & Space/↑ to jump!",
        });
        break;
      case "intro":
        window.dispatchEvent(new CustomEvent("ca:replay-intro"));
        out.push({
          kind: "ok",
          text: "→ replaying Assalamu Alaikum & Tic-Tac-Toe welcome intro…",
        });
        break;
      case "apps":
        apps
          .filter((a) => a.featured)
          .slice(0, 8)
          .forEach((a) => {
            out.push({
              kind: "out",
              text: `[${a.kind === "professional" ? "ent" : "oss"}] ${a.slug.padEnd(18)} — ${a.name}`,
            });
          });
        break;
      case "theme": {
        const nextTheme = theme === "dark" ? "light" : "dark";
        toggleTheme();
        out.push({ kind: "ok", text: `theme switched → ${nextTheme}` });
        break;
      }
      case "ls":
        out.push({ kind: "out", text: "apps/   blogs/   about/   resume/   .socials" });
        break;
      case "open": {
        const target = OPEN_TARGETS[args[0] ?? ""];
        if (target) {
          out.push({ kind: "ok", text: `→ opening ${target}` });
          print(out);
          setValue("");
          navigate(target);
          return;
        }
        out.push({
          kind: "err",
          text: `open: no such target '${args[0] ?? ""}' — try apps, blogs, about, resume`,
        });
        break;
      }
      case "social":
      case "contact":
        out.push(
          { kind: "out", text: "github     github.com/tamzidpeace" },
          { kind: "out", text: "linkedin   in/arafat-kamal-3637b4122" },
          { kind: "out", text: "x          @arafat_kamal_" },
          { kind: "ok", text: "email      tamjedpeace@gmail.com" },
        );
        break;
      case "stack":
        out.push({
          kind: "out",
          text: "php · laravel · node.js · nestjs · next.js · react · vue · flutter · react native · .net · rust · go",
        });
        break;
      case "date":
        out.push({ kind: "out", text: new Date().toString() });
        break;
      case "sudo":
        if (args.join(" ") === "hire-me") {
          out.push(
            { kind: "out", text: "[sudo] password for recruiter: ********" },
            { kind: "ok", text: "permission granted ✓ — let's talk: tamjedpeace@gmail.com" },
          );
        } else {
          out.push({ kind: "err", text: "sudo: only 'sudo hire-me' is supported here" });
        }
        break;
      case "clear":
        setLines(BOOT);
        setValue("");
        return;
      case "rm":
        out.push({ kind: "err", text: "rm: nice try — this shell is read-only" });
        break;
      default:
        out.push({ kind: "err", text: `zsh: command not found: ${bin} — try 'help'` });
    }

    print(out);
    setValue("");
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowUp") {
      if (history.length === 0) return;
      e.preventDefault();
      const nextIdx = Math.min(historyIdx + 1, history.length - 1);
      setHistoryIdx(nextIdx);
      setValue(history[nextIdx]);
    } else if (e.key === "ArrowDown") {
      if (historyIdx <= 0) {
        setHistoryIdx(-1);
        setValue("");
        return;
      }
      e.preventDefault();
      const nextIdx = historyIdx - 1;
      setHistoryIdx(nextIdx);
      setValue(history[nextIdx]);
    }
  };

  const lineColor = (kind: Line["kind"]): string =>
    kind === "in"
      ? "text-ink"
      : kind === "ok"
        ? "text-accent"
        : kind === "err"
          ? "text-warn"
          : "text-mute";

  return (
    <div data-cursor="terminal" className="card overflow-hidden !rounded-2xl">
      {/* Title bar */}
      <div className="flex items-center gap-1.5 px-4 py-3 border-b border-line bg-raise">
        <span className="w-2.5 h-2.5 rounded-full bg-warn/70" />
        <span className="w-2.5 h-2.5 rounded-full bg-accent/70" />
        <span className="w-2.5 h-2.5 rounded-full bg-info/70" />
        <span className="ml-3 font-mono text-[0.68rem] text-faint">
          arafat@kamal — footer zsh
        </span>
      </div>

      {/* Output */}
      <div
        ref={scrollRef}
        aria-live="polite"
        aria-label="Footer terminal output"
        className="h-44 overflow-y-auto px-4 py-3 font-mono text-[0.72rem] leading-relaxed scroll-smooth"
      >
        {lines.map((l, i) => (
          <p key={i} className={lineColor(l.kind)}>
            {l.kind === "in" ? (
              <>
                <span className="text-accent">➜</span>{" "}
                <span className="text-ink">~</span> {l.text}
              </>
            ) : (
              l.text
            )}
          </p>
        ))}
      </div>

      {/* Input */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          run(value);
        }}
        className="flex items-center gap-2 border-t border-line px-4 py-3 bg-raise"
      >
        <span className="font-mono text-[0.72rem] text-accent shrink-0">
          ➜ ~
        </span>
        <input
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={handleKeyDown}
          aria-label="Type a footer command — try help"
          placeholder="type a command… (help, bounce, intro, apps)"
          autoComplete="off"
          spellCheck={false}
          className="w-full bg-transparent font-mono text-[0.72rem] text-ink placeholder:text-faint focus:outline-none"
        />
      </form>
    </div>
  );
}

const socialLinks = [
  { cmd: "open github", url: profile.socials.github, label: "GitHub" },
  { cmd: "open linkedin", url: profile.socials.linkedin, label: "LinkedIn" },
  { cmd: "open x", url: profile.socials.x, label: "X (Twitter)" },
  { cmd: "mail", url: profile.socials.email, label: "Email" },
];

function useDhakaClock(): string {
  const [time, setTime] = useState("");
  useEffect(() => {
    const tick = () =>
      setTime(
        new Intl.DateTimeFormat("en-GB", {
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: false,
          timeZone: "Asia/Dhaka",
        }).format(new Date()),
      );
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);
  return time;
}

const Footer: React.FC = React.memo(() => {
  const currentYear = new Date().getFullYear();
  const clock = useDhakaClock();
  const [gameResetSignal, setGameResetSignal] = useState(0);
  const [shellEcho, setShellEcho] = useState<Line | null>(null);

  const handleStartGame = useCallback(() => {
    setGameResetSignal((s) => s + 1);
  }, []);

  const handleMilestone = useCallback((message: string) => {
    setShellEcho({
      kind: "ok",
      text: `[arcade] ${message}`,
    });
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="mt-24 border-t border-line">
      <div className="mx-auto w-full max-w-[1200px] px-5 sm:px-8">
        {/* Act 1: Giant architectural wordmark */}
        <div className="pt-10 pb-8 overflow-hidden" aria-hidden="true">
          <div className="wordmark text-[13.5vw] sm:text-[9.5vw] leading-none whitespace-nowrap">
            ARAFAT KAMAL
          </div>
        </div>

        {/* Act 2: Playable Footer Arcade — Nokia Bounce Classic */}
        <div id="footer-arcade" className="scroll-mt-24 pb-4">
          <NokiaBounceGame
            resetSignal={gameResetSignal}
            onMilestone={handleMilestone}
          />
        </div>

        {/* Act 3: Terminal + link columns */}
        <div className="grid lg:grid-cols-[1.15fr_1fr] gap-10 py-12 border-b border-line">
          <FooterTerminal onStartGame={handleStartGame} shellEcho={shellEcho} />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            <div>
              <h4 className="font-mono text-[0.68rem] uppercase tracking-[0.2em] text-faint mb-4">
                cd
              </h4>
              <ul className="space-y-2.5">
                {NAV_COMMANDS.map((l) => (
                  <li key={l.to}>
                    <Link
                      to={l.to}
                      className="group inline-flex items-baseline gap-2 font-mono text-sm text-mute hover:text-accent transition-colors"
                    >
                      <span className="text-accent">$</span>
                      <span className="group-hover:translate-x-0.5 transition-transform">
                        cd {l.cmd}
                      </span>
                      <span className="text-[0.62rem] text-faint group-hover:text-mute transition-colors">
                        # {l.label}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-mono text-[0.68rem] uppercase tracking-[0.2em] text-faint mb-4">
                connect
              </h4>
              <ul className="space-y-2.5">
                {socialLinks.map((l) => (
                  <li key={l.label}>
                    <a
                      href={l.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-baseline gap-2 font-mono text-sm text-mute hover:text-accent transition-colors"
                    >
                      <span className="text-accent">$</span>
                      <span className="group-hover:translate-x-0.5 transition-transform">
                        {l.cmd}
                      </span>
                      <span className="text-[0.62rem] text-faint group-hover:text-mute transition-colors">
                        # {l.label}
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
              <p className="mt-6 font-mono text-[0.62rem] text-faint leading-relaxed">
                react · vite · tailwind
                <br />
                space grotesk &amp; jetbrains mono
              </p>
            </div>
          </div>
        </div>

        {/* Act 4: Bottom status & back-to-top bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 py-6">
          <p className="font-mono text-[0.7rem] text-faint">
            © {currentYear} Arafat Kamal — all rights reserved.
          </p>
          <div className="font-mono text-[0.7rem] text-faint inline-flex flex-wrap items-center justify-center gap-4">
            <span>
              <span className="text-accent">●</span> {profile.availability}
            </span>
            <span className="tabular-nums" title="Site visits">
              <span data-my-analytics-count>—</span> visits
            </span>
            {clock && (
              <span className="tabular-nums" aria-label="Local time in Dhaka">
                dhaka {clock}
              </span>
            )}
            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex items-center gap-1 text-mute hover:text-accent transition-colors cursor-pointer"
            >
              Back to top <FiArrowUp className="text-xs" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
});

Footer.displayName = "Footer";

export default Footer;
