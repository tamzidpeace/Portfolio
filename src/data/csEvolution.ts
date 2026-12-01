export type EraId =
  | "analytical"
  | "turing"
  | "transistor"
  | "unix"
  | "web"
  | "deeplearning"
  | "agentic";

export type AccentRole = "warn" | "accent" | "info" | "magic";

export interface TelemetryMetric {
  label: string;
  value: string;
}

export interface CSEra {
  id: EraId;
  index: string;
  year: string;
  shortLabel: string;
  title: string;
  pioneers: string;
  evolvesFrom: string;
  story: string;
  codeLabel: string;
  codeArtifact: string;
  accentRole: AccentRole;
  telemetry: [TelemetryMetric, TelemetryMetric, TelemetryMetric];
}

export const CS_ERAS: readonly CSEra[] = [
  {
    id: "analytical",
    index: "01",
    year: "1843",
    shortLabel: "Gears",
    title: "Mechanical Engines & the First Algorithm",
    pioneers: "Charles Babbage · Ada Lovelace",
    evolvesFrom: "Clockwork → Programmable Cards",
    story:
      "Before electricity or silicon, computation lived in brass gears and Jacquard punched cards. Ada Lovelace realized the Analytical Engine could manipulate any symbol — and published the first computer algorithm.",
    codeLabel: "Note G · Bernoulli Loop",
    codeArtifact: "V4 × V5 → V11  |  cards: [OP, VAR_SRC, VAR_DST]",
    accentRole: "warn",
    telemetry: [
      { label: "Medium", value: "Brass & Punched Card" },
      { label: "Clock", value: "~0.07 Hz mechanical" },
      { label: "Leap", value: "Software ≠ Hardware" },
    ],
  },
  {
    id: "turing",
    index: "02",
    year: "1936",
    shortLabel: "Turing",
    title: "Computability & Universal Machines",
    pioneers: "Alan Turing · Alonzo Church",
    evolvesFrom: "Special-Purpose → Universal Logic",
    story:
      "With an imaginary strip of paper tape, read/write head, and state table, Turing proved a single universal machine could simulate every possible algorithm — laying the mathematical bedrock of computer science.",
    codeLabel: "Transition δ(q, s)",
    codeArtifact: "δ(q₀, 0) → (q₁, 1, R)  ·  λf.(λx.f(xx))(λx.f(xx))",
    accentRole: "info",
    telemetry: [
      { label: "Medium", value: "Infinite Tape & Symbols" },
      { label: "Model", value: "Universal Turing Machine" },
      { label: "Leap", value: "Decidability & λ-Calculus" },
    ],
  },
  {
    id: "transistor",
    index: "03",
    year: "1947",
    shortLabel: "Silicon",
    title: "Transistors, Logic Gates & Stored Programs",
    pioneers: "Von Neumann · Bardeen · Brattain · Shockley",
    evolvesFrom: "Abstract Math → Solid-State Gates",
    story:
      "Fragile vacuum tubes shrank into solid-state silicon switches. Billions of Boolean NAND/XOR gates etched onto wafers turned abstract binary logic into lightning-fast general-purpose processors.",
    codeLabel: "Half-Adder Gate",
    codeArtifact: "SUM = A ⊕ B   |   CARRY = A · B   // 5V logic",
    accentRole: "accent",
    telemetry: [
      { label: "Medium", value: "Silicon & Logic Gates" },
      { label: "Clock", value: "kHz → GHz clocks" },
      { label: "Leap", value: "Stored-Program Memory" },
    ],
  },
  {
    id: "unix",
    index: "04",
    year: "1969",
    shortLabel: "Unix & Net",
    title: "Operating Systems, C & Packet Networks",
    pioneers: "Grace Hopper · Ken Thompson · Dennis Ritchie",
    evolvesFrom: "Bare Metal → Portable OS & Packets",
    story:
      "Compilers, Unix, and C decoupled software from single hardware vendors — while ARPANET split messages into packets, wiring isolated computers into a resilient, programmable network.",
    codeLabel: "Unix Pipe & Packet",
    codeArtifact: "$ cc kernel.c && ./a.out | tcp_send --port 80",
    accentRole: "accent",
    telemetry: [
      { label: "Medium", value: "Kernel, C & TCP/IP" },
      { label: "Topology", value: "4-Node ARPANET Mesh" },
      { label: "Leap", value: "Portable Abstraction" },
    ],
  },
  {
    id: "web",
    index: "05",
    year: "1991",
    shortLabel: "Open Web",
    title: "Hypertext, Browsers & Open Source",
    pioneers: "Tim Berners-Lee · Linus Torvalds",
    evolvesFrom: "Packet Mesh → Shared Global Canvas",
    story:
      "URLs, HTTP, and HTML turned the internet into a universal hypertext canvas, while Linux and open source proved global software infrastructure could be built in the open by anyone.",
    codeLabel: "HTTP/1.1 → DOM",
    codeArtifact: "GET /index.html HTTP/1.1  →  200 OK  <a href='/'>",
    accentRole: "info",
    telemetry: [
      { label: "Medium", value: "HTTP, DOM & Linux" },
      { label: "Scale", value: "World Wide Web" },
      { label: "Leap", value: "Zero-Permission Publishing" },
    ],
  },
  {
    id: "deeplearning",
    index: "06",
    year: "2012",
    shortLabel: "Cloud & DL",
    title: "Cloud Clusters, Mobile & Deep Learning",
    pioneers: "Hinton · Krizhevsky · LeCun · Bengio",
    evolvesFrom: "Hand-Coded Rules → Learned Weights",
    story:
      "Elastic cloud infrastructure put supercomputers behind an API, smartphones put compute in every pocket, and GPU-trained convolutional networks proved machines could learn perception directly from data.",
    codeLabel: "Forward Pass",
    codeArtifact: "y = softmax(W · ReLU(Conv2d(x, K)) + b)  // CUDA",
    accentRole: "magic",
    telemetry: [
      { label: "Medium", value: "GPU Clusters & Tensors" },
      { label: "Scale", value: "Exascale Cloud" },
      { label: "Leap", value: "End-to-End Representation" },
    ],
  },
  {
    id: "agentic",
    index: "07",
    year: "2017–NOW",
    shortLabel: "Modern AI",
    title: "Transformers, Reasoning & Agentic Systems",
    pioneers: "Vaswani et al. · Modern AI Engineering",
    evolvesFrom: "Static Predictions → Reasoning Agents",
    story:
      "Self-attention unified text, vision, and code at planetary scale. Today, software doesn't just execute deterministic branches — AI systems reason across context, invoke tools, and ship software alongside engineers.",
    codeLabel: "Attention → Tool Loop",
    codeArtifact: "Attn(Q,K,V) = softmax(QKᵀ/√d)V  →  agent.callTool()",
    accentRole: "magic",
    telemetry: [
      { label: "Medium", value: "Transformers & MCP" },
      { label: "Scale", value: "Trillion-Param Context" },
      { label: "Leap", value: "Autonomous Reasoning" },
    ],
  },
] as const;

export const ROLE_CSS_VAR: Record<AccentRole, string> = {
  warn: "var(--warn)",
  accent: "var(--accent)",
  info: "var(--info)",
  magic: "var(--magic)",
};
