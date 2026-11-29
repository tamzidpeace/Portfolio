import { Link } from "react-router-dom";
import { FiArrowRight, FiDownload } from "react-icons/fi";
import Type from "./Type.tsx";
import Reveal from "@/components/ui/Reveal.tsx";
import { profile } from "@/data/profile.ts";
import { catalogStats } from "@/data/apps.ts";

function Hero(): React.ReactElement {
  return (
    <section className="relative overflow-hidden pt-36 pb-16 sm:pt-44 sm:pb-20">
      {/* Backdrop */}
      <div
        className="absolute inset-0 grid-lines pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute inset-x-0 top-0 h-[480px] glow-accent pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative mx-auto w-full max-w-[1200px] px-5 sm:px-8">
        <div className="grid lg:grid-cols-[1fr_380px] gap-12 lg:gap-16 items-center">
          {/* Left: statement */}
          <div>
            <Reveal>
              <span className="kicker mb-7">
                ~/arafat-kamal — software engineer
              </span>
            </Reveal>

            <Reveal delay={80}>
              <h1 className="h-display text-[2.6rem] leading-[1.04] sm:text-6xl lg:text-[4.2rem] text-ink mt-7">
                I build{" "}
                <span className="u-accent text-accent">useful software</span>
                <br />
                for people.
              </h1>
            </Reveal>

            <Reveal delay={160}>
              <div className="mt-7 font-mono text-sm sm:text-base text-mute flex items-center gap-2">
                <span className="text-accent">&gt;</span>
                <Type />
                <span className="cursor-blink inline-block w-2 h-4 bg-accent" />
              </div>
            </Reveal>

            <Reveal delay={240}>
              <p className="mt-6 text-mute text-base sm:text-lg leading-relaxed max-w-xl">
                {profile.intro}
              </p>
            </Reveal>

            <Reveal delay={320}>
              <div className="mt-9 flex flex-wrap items-center gap-3.5">
                <Link
                  to="/apps"
                  className="btn btn-solid"
                >
                  Browse the catalog <FiArrowRight className="text-base" />
                </Link>
                <a
                  href={profile.cvUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-ghost"
                >
                  <FiDownload className="text-base" /> Résumé
                </a>
              </div>
            </Reveal>

            <Reveal delay={400}>
              <div className="mt-9 flex flex-wrap gap-x-7 gap-y-3 font-mono text-[0.72rem] text-faint">
                <span>
                  <span className="text-accent">60+</span> projects shipped
                </span>
                <span>
                  <span className="text-accent">{catalogStats.personal}</span>{" "}
                  open source
                </span>
                <span>
                  <span className="text-accent">{catalogStats.professional}</span>{" "}
                  client projects
                </span>
              </div>
            </Reveal>
          </div>

          {/* Right: console card */}
          <Reveal
            delay={300}
            className="hidden lg:block"
          >
            <div className="card overflow-hidden !rounded-2xl">
              <div className="flex items-center gap-1.5 px-4 py-3 border-b border-line bg-raise">
                <span className="w-2.5 h-2.5 rounded-full bg-warn/70" />
                <span className="w-2.5 h-2.5 rounded-full bg-accent/70" />
                <span className="w-2.5 h-2.5 rounded-full bg-info/70" />
                <span className="ml-3 font-mono text-[0.68rem] text-faint">
                  arafat@kamal — zsh
                </span>
              </div>
              <div className="p-5 font-mono text-[0.78rem] leading-[1.9]">
                <p className="text-faint">$ whoami</p>
                <p className="text-ink">arafat kamal — full-stack engineer</p>
                <p className="text-faint mt-3">$ cat mission.txt</p>
                <p className="text-ink">
                  build useful software<span className="text-accent">,</span>
                  <br />
                  release it free<span className="text-accent">,</span>
                  <br />
                  then do it again<span className="text-accent">.</span>
                </p>
                <p className="text-faint mt-3">$ status --now</p>
                <p>
                  <span className="text-accent">●</span>{" "}
                  <span className="text-ink">shipping</span>
                  <span className="text-mute"> — new apps land in the </span>
                  <Link
                    to="/apps"
                    className="text-accent underline underline-offset-4"
                  >
                    catalog
                  </Link>
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export default Hero;
