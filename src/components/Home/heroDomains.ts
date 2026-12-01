export type HeroDomainId = "web" | "native" | "ai" | "infra";

export interface HeroDomain {
  id: HeroDomainId;
  index: string;
  label: string;
  tagline: string;
  topologyLabel: string;
  accentVar: "--accent" | "--warn" | "--magic" | "--info";
}

export const HERO_DOMAINS: readonly HeroDomain[] = [
  {
    id: "web",
    index: "01",
    label: "Web & SaaS",
    tagline: "Platforms & APIs",
    topologyLabel: "isometric.grid.prism",
    accentVar: "--accent",
  },
  {
    id: "native",
    index: "02",
    label: "Native & Systems",
    tagline: "Desktop & mobile",
    topologyLabel: "nested.double.octahedron",
    accentVar: "--warn",
  },
  {
    id: "ai",
    index: "03",
    label: "Agentic AI",
    tagline: "Workflows & tools",
    topologyLabel: "geodesic.neural.icosahedron",
    accentVar: "--magic",
  },
  {
    id: "infra",
    index: "04",
    label: "Cloud & Edge",
    tagline: "Local-first & cloud",
    topologyLabel: "modular.cube.lattice",
    accentVar: "--info",
  },
];
