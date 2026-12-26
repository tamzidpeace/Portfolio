import { Link } from "react-router-dom";
import { FiArrowUpRight, FiDownload } from "react-icons/fi";
import Reveal from "@/components/ui/Reveal.tsx";
import SectionHeader from "@/components/ui/Section.tsx";
import { profile } from "@/data/profile.ts";
import usePageMeta from "@/hooks/usePageMeta.ts";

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
  usePageMeta({
    title: "Résumé",
    description:
      "AI-First Full-Stack Software Engineer at NeosCoder (Akij Venture Group); formerly Team Lead at Softzino Technologies. PHP/Laravel, Node.js, NestJS, Next.js, React, Vue, Flutter, React Native, Native Android & iOS. SUST CSE graduate.",
    path: "/resume",
  });
  // Professional Summary from CV
  const summary = "AI-First Full-Stack Software Engineer and competitive problem solver building scalable web, mobile, and enterprise systems since 2020. Deep roots in PHP/Laravel, React, and Vue alongside modern Node.js, NestJS, and Next.js, plus mobile engineering across Flutter, React Native, Native Android (Java), and Native iOS. Currently at NeosCoder (Akij Venture Group) working on microservices, ERP, e-Procurement, and enterprise software; previously Team Lead and primary architect of Softzino's multi-tenant ERP suite (POS, HRMS, healthcare, accounting, petty cash, OIDC SSO, centralized billing). Delivered solutions for local and international clients across e-commerce, accounting, management, social media, and diagnostics. Actively exploring AWS, microservices, and system design while shipping enterprise and open-source software with agentic AI workflows (Claude Code, Codex, MCP) and LLM APIs—driven by a purpose to build ethical, beneficial software that serves people.";

  const experiences: Experience[] = [
    {
      role: "Software Engineer (Assistant Manager)",
      company: "NeosCoder (Akij Venture Group)",
      date: "December 2026 – Present",
      desc: [
        "Building scalable backend services and full-stack web applications using Node.js, NestJS, and Next.js across Akij Venture Group's internal and client-facing software initiatives.",
        "Developing microservices architecture, ERP systems, and e-Procurement platforms engineered for enterprise scale and maintainability.",
        "Contributing across a polyglot engineering stack spanning Flutter mobile applications as well as .NET, Rust, and Go services.",
      ],
    },
    {
      role: "Software Engineer & Team Lead",
      company: "Softzino Technologies",
      date: "June 2023 – November 2026",
      desc: [
        "Primary engineer for Softzino Enterprise Resource Ecosystem — a unified multi-tenant platform (Laravel, React 19, Inertia.js, TypeScript, PostgreSQL, Redis) incorporating OpenID Connect SSO and central billing to connect Hishabi, HRMS, Jibon Sheba, Petty Cash and Accounting; directed console-product integrations, workspace provisioning workflows, subscription lifecycles, and event-driven microservices architecture migration paths.",
        "Team Lead (Jan 2025 – Nov 2026) and lead developer on Hishabi — a multi-tenant inventory & POS platform (Laravel, Vue 3, Inertia.js, TypeScript, PostgreSQL, Redis, Typesense) serving ~10 active tenant businesses; engineered core transactional modules including B2B multi-tier pricing, tax calculation, financial ledgers, system activity logging, and recurring subscriptions with authentication through OIDC SSO.",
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
        "Delivered numerous full-stack web and mobile projects for local and international clients across E-Commerce, accounting, management systems, fleet management, diagnostic systems, and Facebook-style social media platforms.",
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
      name: "2nd Position",
      issuer: "SEC ICT Fest — Programming Contest",
      date: "2017"
    },
    {
      name: "Top 10",
      issuer: "SUST Techfest — Hackathon",
      date: "2019"
    },
    {
      name: "Honorable Mention",
      issuer: "SUST CSE Carnival — Programming Contest",
      date: "2015"
    },
    {
      name: "Competitive Programming",
      issuer: "UVA 100+ solved · CodeChef rating 1506 · Codeforces · HackerRank 3-star (Problem Solving & SQL)",
      date: "Continuous"
    }
  ];

  const certifications: Cert[] = [
    { name: "Microservices Architecture — The Complete Guide", issuer: "Udemy", date: "2026" },
    { name: "AWS Cloud Foundations", issuer: "AWS Training", date: "2025" },
    { name: "Docker for the Absolute Beginner — Hands-On DevOps", issuer: "Udemy", date: "2026" },
  ];

  const awards: Cert[] = [
    { name: "Softzino Excellence Award 2025", issuer: "Resilient Leadership", date: "2025" },
    { name: "Softzino Excellence Award 2024", issuer: "Promising Star", date: "2024" },
  ];

  const skills = [
    "PHP", "JavaScript", "TypeScript", "Dart", "Rust", "Go", "C#", "Java", "C++",
    "Laravel", "Node.js", "Express", "NestJS", ".NET", "Vue", "React", "Next.js", "Inertia.js",
    "Flutter", "React Native", "Native Android (Java)", "Native iOS",
    "Tailwind CSS", "MUI", "Ant Design", "Shadcn",
    "PostgreSQL", "MySQL", "MongoDB", "Redis", "Firebase", "Typesense",
    "Microservices", "System Design", "OAuth2", "OIDC / SSO", "JWT", "REST APIs", "GraphQL", "WebSocket", "WebRTC", "Pusher", "OneSignal",
    "Docker", "AWS", "Nginx", "CI/CD", "GitHub Actions",
    "PHPUnit", "Pest", "Vitest", "Playwright", "TDD",
    "AI-First Engineering", "LLM APIs (OpenAI / Gemini)", "Claude Code · Codex · MCP",
  ];

  const keyProjects = [
    {
      name: "Softzino Platform — Identity, Console & Billing",
      desc: "Central OAuth2/OIDC SSO, workspace provisioning, and billing uniting Hishabi, HRMS, Jibon Sheba, and Accounting.",
      stack: "Laravel 13 · React 19 · Inertia · PostgreSQL · Redis",
    },
    {
      name: "Hishabi — Multi-Tenant Inventory & POS",
      desc: "Retail & pharmacy inventory/POS with B2B multi-tier pricing, financial ledgers, tax rules, and Typesense search.",
      stack: "Laravel · Vue 3 · Inertia · PostgreSQL · Typesense",
    },
    {
      name: "Jibon Sheba, Maway & Limadi",
      desc: "Diagnostic hospital software (Jibon Sheba) plus international Denmark multi-app platforms for driving schools (Maway) and fleet delivery (Limadi).",
      stack: "Laravel · Flutter · React · MySQL · Firebase",
    },
    {
      name: "Personal & Open-Source Products (12+ Shipped)",
      desc: "MuminMate (Android & PWA prayer DND & Quran), Tohobil (Flutter + Riverpod finance & PWA), Chirkut, Agy Lens, Tadhkirah, TraceOff, Hawa AQI, and LLM Watch.",
      stack: "Flutter · React · TypeScript · Rust · Python · Tauri",
    },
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

            {/* Key Projects synced with Google Docs CV */}
            <div className="mt-14">
              <div className="flex items-end justify-between gap-4 mb-8">
                <SectionHeader kicker="// key projects" title="Shipped." className="mb-0" />
                <Link
                  to="/apps"
                  className="font-mono text-xs text-accent hover:underline inline-flex items-center gap-1 mb-1 shrink-0"
                >
                  Full catalog <FiArrowUpRight className="text-sm" />
                </Link>
              </div>
              <div className="space-y-4">
                {keyProjects.map((project, index) => (
                  <Reveal key={project.name} delay={index * 60}>
                    <div className="card card-hover p-6">
                      <h3 className="font-display text-base font-semibold text-ink">
                        {project.name}
                      </h3>
                      <p className="mt-2 text-sm text-mute leading-relaxed">
                        {project.desc}
                      </p>
                      <p className="mt-3 font-mono text-[0.68rem] text-accent">
                        {project.stack}
                      </p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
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

            {/* Certifications */}
            <div>
              <SectionHeader kicker="// certifications" title="Learned more." className="mb-8" />
              <div className="space-y-3">
                {certifications.map((item, index) => (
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

            {/* Awards */}
            <div>
              <SectionHeader kicker="// awards" title="Recognized." className="mb-8" />
              <div className="space-y-3">
                {awards.map((item, index) => (
                  <Reveal key={index} delay={index * 70}>
                    <div className="card card-hover p-5 flex items-center gap-4">
                      <span className="font-mono text-accent text-sm">★</span>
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
