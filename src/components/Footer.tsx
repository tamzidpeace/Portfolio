import React, { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { profile } from "@/data/profile.ts";
import { catalogStats } from "@/data/apps.ts";

type Line = { kind: "in" | "out" | "ok" | "err"; text: string };

const BOOT: Line[] = [
  { kind: "ok", text: "footer-shell v3.0 — interactive. type `help` to look around." },
  {
    kind: "out",
    text: `${catalogStats.shipped} projects in the catalog · ${catalogStats.personal} personal · ${catalogStats.professional} professional`,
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

function FooterTerminal(): React.ReactElement {
  const navigate = useNavigate();
  const [lines, setLines] = useState<Line[]>(BOOT);
  const [value, setValue] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [lines]);

  const print = (out: Line[]) => setLines((prev) => [...prev, ...out]);

  const run = (raw: string): void => {
    const cmd = raw.trim();
    if (!cmd) return;
    const out: Line[] = [{ kind: "in", text: cmd }];
    const [bin, ...args] = cmd.toLowerCase().split(/\s+/);

    switch (bin) {
      case "help":
        out.push(
          { kind: "out", text: "whoami        — who is this" },
          { kind: "out", text: "ls            — list sections" },
          { kind: "out", text: "open <target> — apps · blogs · about · resume" },
          { kind: "out", text: "social        — where to find me" },
          { kind: "out", text: "stack         — daily drivers" },
          { kind: "out", text: "clear         — wipe the screen" },
        );
        break;
      case "whoami":
        out.push({ kind: "ok", text: "arafat kamal — full-stack engineer @ softzino" });
        break;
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
        out.push({ kind: "err", text: `open: no such target '${args[0] ?? ""}' — try apps, blogs, about, resume` });
        break;
      }
      case "social":
      case "contact":
        out.push(
          { kind: "out", text: "github     github.com/tamzidpeace" },
          { kind: "out", text: "linkedin   in/arafat-kamal-8a7184194" },
          { kind: "out", text: "x          @arafat_kamal_" },
          { kind: "ok", text: "email      tamjedpeace@gmail.com" },
        );
        break;
      case "stack":
        out.push({ kind: "out", text: "laravel · react · vue · flutter · node · rust — plus claude code & mcp" });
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

  const lineColor = (kind: Line["kind"]): string =>
    kind === "in"
      ? "text-ink"
      : kind === "ok"
        ? "text-accent"
        : kind === "err"
          ? "text-warn"
          : "text-mute";

  return (
    <div className="card overflow-hidden !rounded-2xl">
      {/* Title bar */}
      <div className="flex items-center gap-1.5 px-4 py-3 border-b border-line bg-raise">
        <span className="w-2.5 h-2.5 rounded-full bg-warn/70" />
        <span className="w-2.5 h-2.5 rounded-full bg-accent/70" />
        <span className="w-2.5 h-2.5 rounded-full bg-info/70" />
        <span className="ml-3 font-mono text-[0.68rem] text-faint">arafat@kamal — footer zsh</span>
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
                <span className="text-accent">➜</span> <span className="text-ink">~</span>{" "}
                {l.text}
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
        <span className="font-mono text-[0.72rem] text-accent shrink-0">➜ ~</span>
        <input
          value={value}
          onChange={(e) => setValue(e.target.value)}
          aria-label="Type a footer command — try help"
          placeholder="type a command… (help)"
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

  return (
    <footer className="mt-24 border-t border-line">
      <div className="mx-auto w-full max-w-[1200px] px-5 sm:px-8">
        {/* Giant wordmark */}
        <div className="pt-10 overflow-hidden" aria-hidden="true">
          <div className="wordmark text-[13.5vw] sm:text-[9.5vw] leading-none whitespace-nowrap">
            ARAFAT KAMAL
          </div>
        </div>

        {/* Terminal + link columns */}
        <div className="grid lg:grid-cols-[1.15fr_1fr] gap-10 py-12 border-b border-line">
          <FooterTerminal />

          <div className="grid grid-cols-2 gap-8">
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

        {/* Bottom bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 py-6">
          <p className="font-mono text-[0.7rem] text-faint">
            © {currentYear} Arafat Kamal — all rights reserved.
          </p>
          <p className="font-mono text-[0.7rem] text-faint inline-flex items-center gap-4">
            <span>
              <span className="text-accent">●</span> {profile.availability}
            </span>
            {clock && (
              <span className="tabular-nums" aria-label="Local time in Dhaka">
                dhaka {clock}
              </span>
            )}
          </p>
        </div>
      </div>
    </footer>
  );
});

Footer.displayName = "Footer";

export default Footer;
