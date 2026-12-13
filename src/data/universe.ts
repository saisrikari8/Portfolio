import { ProjectSlug } from "./projects";

export interface UniverseNode {
  name: string;
  context: string;
  practicalUsage: string;
  projects: { slug: ProjectSlug; label: string }[];
  connectedTo: string[];
  researchLinked?: boolean;
}

export interface UniverseCategory {
  id: string;
  title: string;
  tagline: string;
  nodes: UniverseNode[];
}

export const TECHNICAL_UNIVERSE: UniverseCategory[] = [
  {
    id: "languages",
    title: "Programming Languages",
    tagline:
      "Core languages powering full-stack applications, analytical engines, and problem-solving.",
    nodes: [
      {
        name: "Python",
        context:
          "Primary analytical and scripting language for compliance anomaly exploration and machine learning pipelines.",
        practicalUsage:
          "Used in VELTRIX's hybrid analytical layer for data ingestion, anomaly indicators, and ML experimentation.",
        projects: [{ slug: "veltrix", label: "VELTRIX" }],
        connectedTo: ["PostgreSQL", "R", "Explainable Machine Learning"],
        researchLinked: true,
      },
      {
        name: "TypeScript",
        context:
          "Strict static typing across Next.js App Router applications, domain models, and API contracts.",
        practicalUsage:
          "Powers Focus Cannon's typed Mission, FocusSession, and AppContext architecture as well as this portfolio.",
        projects: [{ slug: "focus-cannon", label: "Focus Cannon" }],
        connectedTo: ["Next.js (App Router)", "React", "JavaScript (ES6+)"],
      },
      {
        name: "JavaScript (ES6+)",
        context:
          "Browser-native logic for weighted scoring algorithms, DOM orchestration, and INR formatting.",
        practicalUsage:
          "Drives Smart Laptop Finder's 24-device weighted ranking engine and interactive multi-store comparison modal.",
        projects: [
          { slug: "smart-laptop-finder", label: "Smart Laptop Finder" },
          { slug: "focus-cannon", label: "Focus Cannon" },
        ],
        connectedTo: ["HTML5 & CSS3 / SCSS", "TypeScript", "React"],
      },
      {
        name: "R",
        context:
          "Statistical computing language explored alongside Python for distribution diagnostics and anomaly signals.",
        practicalUsage:
          "Paired with Python in VELTRIX's hybrid analytical architecture for financial compliance diagnostics.",
        projects: [{ slug: "veltrix", label: "VELTRIX" }],
        connectedTo: ["Python", "PostgreSQL"],
      },
      {
        name: "SQL",
        context:
          "Relational querying and multi-schema namespace isolation for auditable data engineering.",
        practicalUsage:
          "Defines VELTRIX's core, analytics, ground_truth, and audit schemas in PostgreSQL.",
        projects: [{ slug: "veltrix", label: "VELTRIX" }],
        connectedTo: ["PostgreSQL", "Supabase (Postgres)"],
      },
      {
        name: "MATLAB",
        context:
          "Numerical computing fundamentals verified through MathWorks MATLAB Onramp.",
        practicalUsage:
          "Applied across matrix computation, array scripting, and technical plotting fundamentals.",
        projects: [],
        connectedTo: ["Python", "Data Structures & Algorithms"],
      },
    ],
  },
  {
    id: "frontend",
    title: "Frontend Engineering",
    tagline:
      "Responsive, accessible, high-craft web interfaces built with modern component systems and WebGL.",
    nodes: [
      {
        name: "Next.js (App Router)",
        context:
          "Full-stack React framework supporting static generation, metadata, API route handlers, and dynamic chunking.",
        practicalUsage:
          "Powers Focus Cannon's 8-route workspace and this portfolio's SSG case studies and research presentation.",
        projects: [{ slug: "focus-cannon", label: "Focus Cannon" }],
        connectedTo: ["React", "TypeScript", "Next.js Route Handlers"],
      },
      {
        name: "React",
        context:
          "Component-driven UI engineering with stateful hooks, context providers, and accessible transitions.",
        practicalUsage:
          "Core UI library across Focus Cannon, Rent and Share's Base44 SPA, and this interactive portfolio.",
        projects: [
          { slug: "focus-cannon", label: "Focus Cannon" },
          { slug: "rent-and-share", label: "Rent and Share" },
        ],
        connectedTo: ["Next.js (App Router)", "TypeScript", "Tailwind CSS"],
      },
      {
        name: "Tailwind CSS",
        context:
          "Utility-first styling architecture enforcing consistent spacing, contrast, and responsive layouts.",
        practicalUsage:
          "Used across Focus Cannon's dark command HUD and this portfolio's design-token layout system.",
        projects: [{ slug: "focus-cannon", label: "Focus Cannon" }],
        connectedTo: ["HTML5 & CSS3 / SCSS", "React"],
      },
      {
        name: "HTML5 & CSS3 / SCSS",
        context:
          "Semantic markup, custom CSS variables, responsive grids, and zero-dependency styling.",
        practicalUsage:
          "Forms the foundation of Smart Laptop Finder and modular SCSS atmospheric tokens in this portfolio.",
        projects: [{ slug: "smart-laptop-finder", label: "Smart Laptop Finder" }],
        connectedTo: ["JavaScript (ES6+)", "Tailwind CSS"],
      },
      {
        name: "Three.js, GLSL & GSAP",
        context:
          "Custom vertex/fragment shaders, 3D orbital geometry, and ScrollTrigger choreography.",
        practicalUsage:
          "Powers THE DIGITAL SIGNATURE recurring 3D sculpture and particle constellation in this portfolio.",
        projects: [],
        connectedTo: ["TypeScript", "Next.js (App Router)"],
      },
    ],
  },
  {
    id: "backend",
    title: "Backend Engineering",
    tagline:
      "Resilient server routes, fallback-first API integrations, and marketplace state logic.",
    nodes: [
      {
        name: "Next.js Route Handlers",
        context:
          "Server-side endpoints keeping API keys off client bundles and returning structured JSON responses.",
        practicalUsage:
          "Implemented in Focus Cannon (/api/groq) with automatic deterministic local fallback when keys are absent.",
        projects: [{ slug: "focus-cannon", label: "Focus Cannon" }],
        connectedTo: ["Groq LLM API", "Next.js (App Router)", "TypeScript"],
      },
      {
        name: "Supabase Auth & Persistence",
        context:
          "Optional authentication and relational upsert integration with graceful local guest fallback.",
        practicalUsage:
          "Wired in Focus Cannon's lib/supabase.ts for user_profiles, missions, and focus_sessions synchronization.",
        projects: [{ slug: "focus-cannon", label: "Focus Cannon" }],
        connectedTo: ["Supabase (Postgres)", "Next.js Route Handlers"],
      },
      {
        name: "Groq LLM API",
        context:
          "Structured JSON-mode inference (Llama 3.3 70B) for academic planning and weekly insight reports.",
        practicalUsage:
          "Generates study missions and performance reports in Focus Cannon when configured, degrading safely offline.",
        projects: [{ slug: "focus-cannon", label: "Focus Cannon" }],
        connectedTo: ["Next.js Route Handlers", "TypeScript"],
      },
    ],
  },
  {
    id: "databases",
    title: "Databases & Data Engineering",
    tagline:
      "Multi-schema relational modeling, provenance tracking, and structured analytical storage.",
    nodes: [
      {
        name: "PostgreSQL",
        context:
          "Relational database engine supporting strict schema boundaries, referential integrity, and auditability.",
        practicalUsage:
          "Core backbone of VELTRIX across four initiated schemas: core, analytics, ground_truth, and audit.",
        projects: [{ slug: "veltrix", label: "VELTRIX" }],
        connectedTo: ["SQL", "Python", "R"],
      },
      {
        name: "Supabase (Postgres)",
        context:
          "Hosted Postgres + Auth layer for rapid full-stack persistence.",
        practicalUsage:
          "Integrated optionally into Focus Cannon for syncing study missions and focus session telemetry.",
        projects: [{ slug: "focus-cannon", label: "Focus Cannon" }],
        connectedTo: ["PostgreSQL", "Supabase Auth & Persistence"],
      },
      {
        name: "Hybrid Analytical Pipelines",
        context:
          "Isolating raw ledger ingestion from derived risk indicators and synthetic benchmark datasets.",
        practicalUsage:
          "Under active architecture in VELTRIX for GST, ITC, vendor risk, and payment mismatch indicators.",
        projects: [{ slug: "veltrix", label: "VELTRIX" }],
        connectedTo: ["PostgreSQL", "Python", "R"],
      },
    ],
  },
  {
    id: "aiml",
    title: "Artificial Intelligence & ML",
    tagline:
      "Explainable machine learning research, data science internship work, and generative AI foundations.",
    nodes: [
      {
        name: "Explainable Machine Learning",
        context:
          "Interpretable modeling approaches designed so predictions remain inspectable by humans.",
        practicalUsage:
          "Co-authored ICSCNA 2026 paper (ICSCNA_654) on student attention-state detection and adaptive study prompting.",
        projects: [],
        connectedTo: ["Python", "Data Science Workflows"],
        researchLinked: true,
      },
      {
        name: "Data Science Workflows",
        context:
          "Data exploration, feature analysis, and applied analytical workflows.",
        practicalUsage:
          "Practiced during the Krutanic Data Science Internship (Feb–Apr 2026) and VELTRIX compliance experiments.",
        projects: [{ slug: "veltrix", label: "VELTRIX" }],
        connectedTo: ["Python", "R", "Explainable Machine Learning"],
      },
      {
        name: "Generative AI Fundamentals",
        context:
          "Foundational GenAI concepts and structured LLM prompt-to-JSON integration.",
        practicalUsage:
          "AWS Educate Generative AI Training Badge and structured Groq JSON-mode integration in Focus Cannon.",
        projects: [{ slug: "focus-cannon", label: "Focus Cannon" }],
        connectedTo: ["Groq LLM API", "Python"],
      },
    ],
  },
  {
    id: "tools",
    title: "Developer Tools",
    tagline:
      "Version control, open-source collaboration, cloud deployment, and rapid product prototyping.",
    nodes: [
      {
        name: "Git & GitHub",
        context:
          "Branching, issues, pull requests, and public repository maintenance.",
        practicalUsage:
          "Verified across GirlScript Summer of Code (GSSoC) contributions, Focus Cannon, and Smart Laptop Finder.",
        projects: [
          { slug: "smart-laptop-finder", label: "Smart Laptop Finder" },
          { slug: "focus-cannon", label: "Focus Cannon" },
        ],
        connectedTo: ["Vercel", "TypeScript"],
      },
      {
        name: "Vercel",
        context:
          "Production deployment configuration and Edge/SSR runtime optimization for Next.js.",
        practicalUsage:
          "Configured in Focus Cannon (vercel.json) and structured for Next.js production builds.",
        projects: [{ slug: "focus-cannon", label: "Focus Cannon" }],
        connectedTo: ["Next.js (App Router)", "Git & GitHub"],
      },
      {
        name: "Base44",
        context:
          "Rapid application prototyping platform for testing marketplace UX and product flows.",
        practicalUsage:
          "Hosts the active Rent and Share equipment marketplace prototype (rent-share-go-app.base44.app).",
        projects: [{ slug: "rent-and-share", label: "Rent and Share" }],
        connectedTo: ["React"],
      },
    ],
  },
  {
    id: "cs-fundamentals",
    title: "Computer Science Fundamentals",
    tagline:
      "Algorithmic problem-solving, weighted scoring logic, and system design foundations.",
    nodes: [
      {
        name: "Data Structures & Algorithms",
        context:
          "Core algorithmic reasoning and problem-solving focus in B.Tech CSE (Core) at VIT.",
        practicalUsage:
          "Applied in deterministic ranking/scoring heuristics (Smart Laptop Finder) and CSI/ACM technical chapter sessions.",
        projects: [{ slug: "smart-laptop-finder", label: "Smart Laptop Finder" }],
        connectedTo: ["Python", "TypeScript", "System & Schema Architecture"],
      },
      {
        name: "System & Schema Architecture",
        context:
          "Designing clear data boundaries, fallback-safe integrations, and human-in-the-loop audit trails.",
        practicalUsage:
          "Applied in VELTRIX's four-schema PostgreSQL isolation and Focus Cannon's local-fallback architecture.",
        projects: [
          { slug: "veltrix", label: "VELTRIX" },
          { slug: "focus-cannon", label: "Focus Cannon" },
          { slug: "rent-and-share", label: "Rent and Share" },
        ],
        connectedTo: ["PostgreSQL", "Next.js Route Handlers", "Data Structures & Algorithms"],
      },
    ],
  },
];
