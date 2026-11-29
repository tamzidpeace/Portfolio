import cvPdf from "@/Assets/Arafat_Kamal_CV.pdf";
import { catalogStats } from "@/data/apps.ts";

export const profile = {
  name: "Arafat Kamal",
  handle: "tamzidpeace",
  firstName: "Arafat",
  roles: [
    "Software Engineer",
    "Open-Source Builder",
    "Full-Stack Developer",
    "Laravel · React · Flutter",
  ],
  headline: ["I build", "useful software", "for people."],
  intro:
    "Full-stack engineer by day, open-source builder after hours. I've shipped ERP, POS, e-commerce and diagnostic platforms for clients in Denmark and the Middle East — and I build pragmatic tools of my own: clipboard managers, privacy scrubbers, AQI dashboards.",
  bio: [
    "I'm Arafat Kamal — a full-stack software engineer with 5+ years of experience shipping scalable web and mobile products with Laravel, Vue, React, Node.js and Flutter. I've delivered 60+ projects across ERP, POS, e-commerce, SaaS and diagnostic platforms.",
    "Beyond client work, I build open-source software: small, sharp tools that respect people — no ads, no tracking, no nonsense. Everything I ship lands in the catalog on this site.",
    "I work with agentic AI workflows (Claude Code, Codex, MCP-orchestrated tooling) alongside traditional engineering — which is how one engineer can ship this much.",
  ],
  email: "tamjedpeace@gmail.com",
  location: "Uttara, Dhaka",
  availability: "Open-source collaborations welcome",
  cvUrl: cvPdf,
  socials: {
    github: "https://github.com/tamzidpeace",
    linkedin: "https://www.linkedin.com/in/arafat-kamal-8a7184194/",
    x: "https://twitter.com/arafat_kamal_",
    email: "mailto:tamjedpeace@gmail.com",
  },
  currentRole: "Software Engineer @ Softzino Technologies",
  stats: [
    { value: "5+", label: "years engineering" },
    { value: "60+", label: "projects delivered" },
    { value: `${catalogStats.shipped}`, label: "apps in the catalog" },
  ],
  ticker: [
    "PHP", "Laravel", "TypeScript", "React", "Vue", "Node.js", "Flutter",
    "Dart", "Rust", "Tauri", "Svelte", "PostgreSQL", "MySQL", "Docker",
    "AWS", "Redis", "Tailwind", "Claude Code", "MCP",
  ],
  stack: {
    languages: ["PHP", "TypeScript", "JavaScript", "Dart", "Rust", "Java", "C++", "SQL"],
    frameworks: ["Laravel", "Vue 3", "React", "Node.js", "Express", "Next.js", "Flutter", "Svelte", "Tauri", "NestJS (learning)"],
    dataAndOps: ["PostgreSQL", "MySQL", "MongoDB", "Redis", "Firebase", "Docker", "AWS", "VPS"],
    craft: ["REST APIs", "Multi-tenancy", "Testing (Pest/Vitest)", "CI/CD", "Agentic AI · MCP", "LLM integration"],
  },
  experience: [
    {
      role: "Software Engineer (Full-Stack Web)",
      company: "Softzino Technologies",
      period: "Jun 2023 — Present",
      summary:
        "Primary engineer for the Softzino enterprise ecosystem — platform identity (OIDC SSO) and central billing connecting Hishabi, HRMS, Jibon Sheba, Petty Cash and Accounting. Lead developer on Hishabi (multi-tenant inventory & POS, Laravel + Vue 3 + Inertia); founding developer of Jibon Sheba.",
    },
    {
      role: "Full-Stack Web & Flutter Developer",
      company: "Genie InfoTech",
      period: "Sep 2020 — May 2023",
      summary:
        "Shipped 40+ web & mobile projects for international clients in Denmark and the Middle East — e-commerce, fleet management, diagnostics, fintech.",
    },
  ],
  education: {
    degree: "B.Sc. in Computer Science & Engineering",
    institution: "Shahjalal University of Science and Technology",
  },
} as const;

export type Profile = typeof profile;
