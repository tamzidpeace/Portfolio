import cvPdf from "@/Assets/Arafat_Kamal_CV.pdf";
import { catalogStats } from "@/data/apps.ts";

export const profile = {
  name: "Arafat Kamal",
  handle: "tamzidpeace",
  firstName: "Arafat",
  roles: [
    "AI-First Software Engineer",
    "Full-Stack Developer",
    "PHP · Laravel · Node.js · NestJS · Next.js",
    "Open-Source Builder & Problem Solver",
  ],
  headline: ["I build", "useful software", "for people."],
  intro:
    "AI-first full-stack engineer and problem solver architecting enterprise ERP, POS, hospital, and delivery platforms alongside open-source tools — spanning Frontend, Backend, Mobile (Flutter, React Native, Native Android & iOS), and hardware-level integrations.",
  bio: [
    "I'm Arafat Kamal — an AI-first full-stack software engineer and competitive problem solver (programming contests & hackathons) building scalable web, mobile, and enterprise systems since 2020. Most of my web career has been rooted in PHP, Laravel, React, and Vue, and today I work primarily with Node.js, NestJS, and Next.js alongside cross-stack work in Flutter, React Native, Native Android (Java), Native iOS, .NET, Rust, and Go.",
    "I've led and shipped production systems for local and international clients (Bangladesh, Denmark, Middle East) across multi-tenant ERP, POS & stock management, e-commerce, hospital/diagnostic software, delivery & fleet tracking, virtual queue management, social platforms, and fintech — including hands-on POS/clinic hardware integrations.",
    "Beyond enterprise work, I build open-source software using agentic AI workflows (Claude Code, Codex, MCP) alongside traditional engineering. Guided by a simple purpose: building ethical, beneficial software that genuinely serves people — for good in this world and the hereafter.",
  ],
  email: "tamjedpeace@gmail.com",
  location: "Uttara, Dhaka",
  availability: "Open-source collaborations welcome",
  cvUrl: cvPdf,
  socials: {
    github: "https://github.com/tamzidpeace",
    linkedin: "https://www.linkedin.com/in/arafat-kamal-3637b4122/",
    x: "https://twitter.com/arafat_kamal_",
    email: "mailto:tamjedpeace@gmail.com",
  },
  currentRole: "Software Engineer @ NeosCoder (Akij Venture Group)",
  stats: [
    { value: "2020", label: "shipping since" },
    { value: `${catalogStats.shipped}`, label: "apps in the catalog" },
    { value: `${catalogStats.personal}`, label: "open-source tools" },
  ],
  ticker: [
    "PHP", "Laravel", "Node.js", "NestJS", "Next.js", "TypeScript", "React", "Vue",
    "Flutter", "React Native", "Native Android (Java)", "Native iOS", "Rust", "Go", ".NET", "Tauri",
    "PostgreSQL", "MySQL", "Docker", "AWS", "Microservices", "System Design", "Claude Code", "MCP",
  ],
  stack: {
    languages: ["PHP", "TypeScript", "JavaScript", "Java", "Dart", "Rust", "Go", "C#", "C++", "SQL"],
    frameworks: ["Laravel", "Node.js", "NestJS", "Next.js", "React", "Vue 3", "Flutter", "React Native", "Native Android", "Native iOS", "Express", ".NET", "Svelte", "Tauri"],
    dataAndOps: ["PostgreSQL", "MySQL", "MongoDB", "Redis", "Firebase", "Docker", "AWS", "VPS"],
    craft: ["AI-First Engineering · MCP", "System Design", "Microservices", "Multi-tenancy", "REST APIs", "Problem Solving & Algorithms", "Testing (Pest/Vitest)", "CI/CD", "LLM integration"],
  },
  experience: [
    {
      role: "Software Engineer (Assistant Manager)",
      company: "NeosCoder · Akij Venture Group",
      period: "Dec 2026 — Present",
      summary:
        "Building microservices, ERP, e-Procurement, and internal/client platforms with Node.js, NestJS, and Next.js — plus cross-stack work across Flutter, .NET, Rust, and Go.",
    },
    {
      role: "Software Engineer & Team Lead",
      company: "Softzino Technologies",
      period: "Jun 2023 — Nov 2026",
      summary:
        "Team Lead (Jan 2025 – Nov 2026) and primary engineer for the Softzino enterprise ecosystem — platform identity (OIDC SSO) and central billing connecting Hishabi, HRMS, Jibon Sheba, Petty Cash and Accounting. Lead developer on Hishabi (multi-tenant inventory & POS, Laravel + Vue 3 + Inertia); founding developer of Jibon Sheba.",
    },
    {
      role: "Full-Stack Web & Flutter Developer",
      company: "Genie InfoTech",
      period: "Sep 2020 — May 2023",
      summary:
        "Shipped numerous web & mobile projects for local and international clients (Bangladesh, Denmark, Middle East) — e-commerce, accounting, management systems, fleet management, social media platforms, diagnostics, and fintech.",
    },
  ],
  education: {
    degree: "B.Sc. in Computer Science & Engineering",
    institution: "Shahjalal University of Science and Technology",
  },
} as const;

export type Profile = typeof profile;
