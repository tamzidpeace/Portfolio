import { FiDownload } from "react-icons/fi";
import Reveal from "@/components/ui/Reveal.tsx";
import SectionHeader from "@/components/ui/Section.tsx";
import { profile } from "@/data/profile.ts";

// Resume Data Interfaces
interface Experience {
  role: string;
  company: string;
  date: string;
  desc: string[];
}

interface Education {
  degree: string;
  institution: string;
  date: string;
  desc?: string;
}

interface Cert {
  name: string;
  issuer: string;
  date: string;
}

export default function Resume() {
  // Professional Summary from CV
  const summary = "Full-Stack Software Engineer with 5+ years of experience building scalable, maintainable web and mobile solutions using Laravel, Vue, React, Node.js, and Flutter. Successfully delivered 45+ projects, including ERP, POS, E-Commerce, SaaS, and Diagnostic Management platforms. Passionate about clean code, modular architecture, and solving real-world business challenges through modern technologies. Ships production features using agentic AI workflows (Claude Code, Codex, MCP-based tool orchestration) alongside traditional development—achieving up to 3x delivery velocity on complex features—and integrates LLM APIs (OpenAI, Gemini) directly into products for intelligent automation.";

  const experiences: Experience[] = [
    {
      role: "Software Engineer (Full-Stack Web)",
      company: "Softzino Technologies",
      date: "June 2023 – Present",
      desc: [
        "Lead developer on Hishabi—a multi-tenant inventory & POS platform (Laravel, Vue 3, Inertia.js, TypeScript, PostgreSQL) serving ~10 active tenant businesses with real-time reporting, REST API integrations, and a growing partner ecosystem.",
        "Founding developer of Jibon Sheba—a diagnostic management platform; led Phase 1 end-to-end from architecture through production launch (role-based access control, lab test tracking, automated workflows, patient management) before transitioning ownership to a dedicated team to focus on Hishabi.",
        "Modernized Garage Inventory, a legacy multi-tenant codebase—refactored messy patterns into clean, maintainable modules and applied performance optimizations while preserving backward compatibility for existing tenants.",
        "Maintained 90%+ backend test coverage using PHPUnit and Pest, and established Vitest-based frontend testing patterns for the Vue 3/Inertia.js stack—including mocking strategies for Inertia, Ziggy, CASL, and internal design system components.",
        "Integrated Claude Code and Codex with MCP servers (GitHub, Figma) into daily development workflow; built custom Telegram bot bridge for remote agentic coding sessions—achieving ~3x delivery velocity on complex features while maintaining code quality through systematic review.",
        "Designed two-tier authentication architecture for Hishabi–Petty Cash inter-application integration: IP-whitelisted master-secret for tenant provisioning (Level 1) and per-tenant client_id/client_secret rotation for daily API calls (Level 2); chose custom Laravel middleware over Passport/Sanctum for leaner M2M auth."
      ]
    },
    {
      role: "Full-Stack Web & Flutter Developer",
      company: "Genie InfoTech",
      date: "Sept 2020 – May 2023",
      desc: [
        "Delivered 40+ full-stack web and mobile projects across diverse domains, including E-Commerce, fleet management, diagnostic systems, and social platforms.",
        "Built cross-platform mobile applications (Android & iOS) using Flutter with Firebase, OneSignal push notifications, and real-time features.",
        "Developed REST APIs with Laravel and integrated third-party services, including payment gateways, WebSocket, WebRTC, and Pusher.",
        "Led end-to-end development for international clients in Denmark (Maway, Limadi, FE-Pay) and the Middle East (Qetaty)."
      ]
    }
  ];

  const educations: Education[] = [
    {
      degree: "B.Sc. in Computer Science & Engineering",
      institution: "Shahjalal University of Science and Technology",
      date: "2020",
      desc: "CGPA: 3.35/4.00"
    },
    {
      degree: "Higher Secondary Certificate (HSC)",
      institution: "Rajuk Uttara Model College",
      date: "2013",
      desc: "Science Group • GPA: 5.00/5.00"
    },
    {
      degree: "Secondary School Certificate (SSC)",
      institution: "Cumilla Zilla School",
      date: "2011",
      desc: "Science Group • GPA: 5.00/5.00"
    }
  ];

  const achievements: Cert[] = [
    {
      name: "Honorable Mention",
      issuer: "SUST CSE Carnival Programming Contest",
      date: "Programming"
    },
    {
      name: "2nd Place",
      issuer: "SEC ICT Fest",
      date: "Competition"
    },
    {
      name: "Top 10",
      issuer: "SUST Techfest Hackathon",
      date: "Hackathon"
    },
    {
      name: "Competitive Programming",
      issuer: "Solved 100+ problems on UVA; Codechef rating: 1506",
      date: "Continuous"
    }
  ];

  const skills = [
    "PHP", "JavaScript", "TypeScript", "Dart", "Java", "C++",
    "Laravel", "Node.js", "Express", "Vue.js", "React", "Next.js", "Flutter",
    "Tailwind CSS", "Bootstrap", "MUI",
    "MySQL", "PostgreSQL", "Firebase", "MongoDB",
    "Git", "Docker", "AWS", "REST APIs", "CI/CD", "OneSignal",
    "MCP", "RAG"
  ];

  return (
    <div className="pt-36 sm:pt-44">
      <div className="mx-auto w-full max-w-[1200px] px-5 sm:px-8">
        {/* Header */}
        <Reveal>
          <span className="kicker">~/resume</span>
          <h1 className="h-display text-4xl sm:text-6xl lg:text-7xl text-ink mt-7">
            Career path<span className="text-accent">.</span>
          </h1>
          <p className="mt-6 text-mute text-base sm:text-lg leading-relaxed max-w-3xl">
            {summary}
          </p>
          <a
            href={profile.cvUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-solid mt-8"
          >
            <FiDownload className="text-base" /> Download CV
          </a>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 mt-16">
          {/* Work Experience (7 cols) */}
          <div className="lg:col-span-7">
            <SectionHeader kicker="// experience" title="Work." className="mb-8" />

            <ol className="relative space-y-6 before:absolute before:left-[7px] before:top-3 before:bottom-3 before:w-px before:bg-line">
              {experiences.map((exp, index) => (
                <li key={index} className="relative pl-10">
                  <span className="absolute left-0 top-9 w-[15px] h-[15px] rounded-full border-2 border-accent bg-bg" />
                  <Reveal delay={index * 80}>
                    <div className="card p-6 sm:p-8">
                      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 mb-5">
                        <div>
                          <h3 className="font-display text-xl font-semibold text-ink">{exp.role}</h3>
                          <h4 className="text-mute mt-0.5">{exp.company}</h4>
                        </div>
                        <span className="chip self-start">{exp.date}</span>
                      </div>
                      <ul className="space-y-2.5">
                        {exp.desc.map((item, i) => (
                          <li key={i} className="flex items-start text-sm text-mute leading-relaxed">
                            <span className="mr-3 mt-2 w-1 h-1 bg-accent rounded-full shrink-0" />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </Reveal>
                </li>
              ))}
            </ol>
          </div>

          {/* Education / Skills / Achievements (5 cols) */}
          <div className="lg:col-span-5 space-y-12">
            {/* Education */}
            <div>
              <SectionHeader kicker="// education" title="Learned at." className="mb-8" />
              <div className="space-y-4">
                {educations.map((edu, index) => (
                  <Reveal key={index} delay={index * 70}>
                    <div className="card card-hover p-6">
                      <div className="flex justify-between items-start gap-3">
                        <div>
                          <h3 className="font-display text-base font-semibold text-ink">{edu.degree}</h3>
                          <p className="text-mute text-sm mt-1">{edu.institution}</p>
                        </div>
                        <span className="chip shrink-0">{edu.date}</span>
                      </div>
                      {edu.desc && <p className="text-faint text-sm mt-2">{edu.desc}</p>}
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>

            {/* Skills */}
            <div>
              <SectionHeader kicker="// skills" title="Works with." className="mb-8" />
              <Reveal>
                <div className="card p-6">
                  <div className="flex flex-wrap gap-2">
                    {skills.map((skill) => (
                      <span key={skill} className="chip">{skill}</span>
                    ))}
                  </div>
                </div>
              </Reveal>
            </div>

            {/* Achievements */}
            <div>
              <SectionHeader kicker="// achievements" title="Won some." className="mb-8" />
              <div className="space-y-3">
                {achievements.map((item, index) => (
                  <Reveal key={index} delay={index * 70}>
                    <div className="card card-hover p-5 flex items-center gap-4">
                      <span className="font-mono text-accent text-sm">▸</span>
                      <div>
                        <h4 className="font-medium text-ink">{item.name}</h4>
                        <p className="font-mono text-[0.7rem] text-faint mt-0.5">
                          {item.issuer} • {item.date}
                        </p>
                      </div>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
