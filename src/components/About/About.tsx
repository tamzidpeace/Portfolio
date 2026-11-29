import React from "react";
import { FiArrowUpRight, FiBriefcase, FiAward } from "react-icons/fi";
import { AiFillGithub } from "react-icons/ai";
import Github from "./Github.tsx";
import TechArsenal from "./TechArsenal.tsx";
import Reveal from "@/components/ui/Reveal.tsx";
import { profile } from "@/data/profile.ts";
import usePageMeta from "@/hooks/usePageMeta.ts";

function About(): React.ReactElement {
  usePageMeta({
    title: "About",
    description: profile.intro,
    path: "/about",
  });
  return (
    <div className="pt-36 sm:pt-44">
      <div className="mx-auto w-full max-w-[1200px] px-5 sm:px-8">
        {/* Header */}
        <Reveal>
          <span className="kicker">~/about</span>
          <h1 className="h-display text-4xl sm:text-6xl lg:text-7xl text-ink mt-7">
            The engineer behind<br className="hidden sm:block" /> the catalog
            <span className="text-accent">.</span>
          </h1>
        </Reveal>

        {/* Bento */}
        <div className="grid md:grid-cols-3 gap-5 mt-14">
          {/* Bio — spans 2 */}
          <Reveal className="md:col-span-2">
            <div className="card p-7 sm:p-9 h-full">
              <span className="kicker mb-6">// the story</span>
              <div className="space-y-5">
                {profile.bio.map((para, i) => (
                  <p key={i} className="text-ink/90 leading-relaxed">
                    {para}
                  </p>
                ))}
              </div>
            </div>
          </Reveal>

          {/* Quick facts */}
          <Reveal delay={100}>
            <div className="card p-7 sm:p-9 h-full flex flex-col justify-between gap-8">
              <div>
                <span className="kicker mb-6">// facts</span>
                <ul className="space-y-4 text-sm">
                  <li className="flex items-start gap-3 text-mute">
                    <FiBriefcase className="text-accent mt-0.5 shrink-0" />
                    <span>{profile.currentRole}</span>
                  </li>
                  <li className="flex items-start gap-3 text-mute">
                    <FiAward className="text-accent mt-0.5 shrink-0" />
                    <span>
                      {profile.education.degree}, {profile.education.institution}
                    </span>
                  </li>
                </ul>
              </div>
              <a
                href={profile.cvUrl}
                target="_blank"
                rel="noreferrer"
                className="btn btn-solid w-full"
              >
                Full résumé <FiArrowUpRight className="text-base" />
              </a>
            </div>
          </Reveal>

          {/* Experience timeline — spans 2 */}
          <Reveal delay={150} className="md:col-span-2">
            <div className="card p-7 sm:p-9 h-full">
              <span className="kicker mb-8">// where I've shipped</span>
              <ol className="relative space-y-9 before:absolute before:left-[7px] before:top-2 before:bottom-2 before:w-px before:bg-line">
                {profile.experience.map((exp) => (
                  <li key={exp.company} className="relative pl-9">
                    <span className="absolute left-0 top-1.5 w-[15px] h-[15px] rounded-full border-2 border-accent bg-bg" />
                    <div className="flex flex-wrap items-baseline gap-x-3">
                      <h3 className="font-display text-lg sm:text-xl font-semibold text-ink">
                        {exp.role}
                      </h3>
                      <span className="text-accent font-medium">@ {exp.company}</span>
                      <span className="font-mono text-[0.7rem] text-faint">{exp.period}</span>
                    </div>
                    <p className="mt-2.5 text-sm text-mute leading-relaxed">{exp.summary}</p>
                  </li>
                ))}
              </ol>
            </div>
          </Reveal>

          {/* How I ship card */}
          <Reveal delay={220}>
            <div className="card p-7 sm:p-9 h-full flex flex-col gap-5">
              <span className="kicker">// force multiplier</span>
              <p className="font-display text-xl font-semibold text-ink leading-snug">
                One engineer, catalog-scale output.
              </p>
              <p className="text-sm text-mute leading-relaxed">
                Agentic AI workflows — Claude Code, Codex, MCP-orchestrated tools —
                work alongside traditional engineering. Systematic review keeps the
                quality; automation keeps the pace.
              </p>
              <a
                href={profile.socials.github}
                target="_blank"
                rel="noreferrer"
                className="mt-auto inline-flex items-center gap-2.5 font-mono text-xs font-semibold text-accent"
              >
                <AiFillGithub className="text-lg" /> browse the catalog on GitHub
              </a>
            </div>
          </Reveal>
        </div>

        {/* Tech arsenal */}
        <div className="mt-24">
          <TechArsenal />
        </div>

        {/* GitHub activity */}
        <div className="mt-24">
          <Github />
        </div>
      </div>
    </div>
  );
}

export default About;
