export type BehindTechCategory =
  | "Frontend"
  | "3D Development"
  | "Animation"
  | "Styling"
  | "Development Tools";

export type TechLogoKey =
  | "nextjs"
  | "react"
  | "typescript"
  | "javascript"
  | "threejs"
  | "draco"
  | "glsl"
  | "framer"
  | "gsap"
  | "tailwind"
  | "css"
  | "scss"
  | "vscode"
  | "git"
  | "github";

export interface BehindTechItem {
  id: string;
  name: string;
  logo: TechLogoKey;
  category: BehindTechCategory;
  packageRef?: string;
  oneLineRole: string;
  contributionDetail: string;
  filesUsedIn: string[];
}

export const BEHIND_THE_EXPERIENCE_META = {
  title: "BEHIND THE EXPERIENCE",
  subtitle: "The technology and tools powering this interactive portfolio.",
  verificationNote:
    "Verified directly against package.json dependencies and active source files. The 3D campus renders directly with Three.js (v0.175.0) on React 19 rather than @react-three/fiber or @react-three/drei.",
} as const;

export const BEHIND_TECH_ITEMS: BehindTechItem[] = [
  // FRONTEND
  {
    id: "nextjs",
    name: "Next.js",
    logo: "nextjs",
    category: "Frontend",
    packageRef: "next@^15.3.0",
    oneLineRole: "Application framework, App Router static generation, and dynamic 3D chunk splitting.",
    contributionDetail:
      "Drives static/SSG routes for the dual-mode entry, /research, /resume, and /projects/[slug] pages, alongside next/dynamic lazy loading so Recruiter Mode never loads WebGL assets unless Explore Mode is activated.",
    filesUsedIn: ["src/app/layout.tsx", "src/app/page.tsx", "src/components/three/CinematicUniverseWrapper.tsx"],
  },
  {
    id: "react",
    name: "React",
    logo: "react",
    category: "Frontend",
    packageRef: "react@^19.0.0",
    oneLineRole: "Component-based UI architecture and unified state between Recruiter and Explore modes.",
    contributionDetail:
      "Provides ExperienceContext to synchronize active buildings, selected exhibits, pointer-lock telemetry, tutorial state, and persistent mode switching without duplicating data across modes.",
    filesUsedIn: ["src/components/motion/ExperienceContext.tsx", "src/components/PortfolioExperienceShell.tsx"],
  },
  {
    id: "typescript",
    name: "TypeScript",
    logo: "typescript",
    category: "Frontend",
    packageRef: "typescript@^5.8.0",
    oneLineRole: "Strict static typing across portfolio data models, 3D room bounds, and components.",
    contributionDetail:
      "Enforces strict contracts (tsc --noEmit) across building coordinates, exhibit metadata, PBR material sets, collision rectangles, and verified project/research schemas.",
    filesUsedIn: ["src/data/campusSpaces.ts", "src/lib/campusArchitecture.ts", "src/data/projects.ts"],
  },
  {
    id: "javascript",
    name: "JavaScript (Web APIs)",
    logo: "javascript",
    category: "Frontend",
    packageRef: "Browser ES2022+",
    oneLineRole: "Pointer Lock mouselook math, WASD physics integration, and Web Audio ambient synthesis.",
    contributionDetail:
      "Handles DOM pointer-lock events, throttled minimap telemetry projection, axis-separated XZ circle-vs-AABB collision loops, and optional Web Audio breeze generation.",
    filesUsedIn: ["src/components/three/CampusWorldCanvas.tsx", "src/lib/ambientAudio.ts"],
  },

  // 3D DEVELOPMENT
  {
    id: "threejs",
    name: "Three.js",
    logo: "threejs",
    category: "3D Development",
    packageRef: "three@^0.175.0",
    oneLineRole: "Real-time WebGL 3D campus rendering, lighting, raycasting, and character animation.",
    contributionDetail:
      "Powers the sunlit architectural campus, PBR concrete/travertine/oak materials, RGBELoader 1K HDRI sky reflections, SkeletonUtils + AnimationMixer human activities, and proximity sliding doors.",
    filesUsedIn: ["src/components/three/CampusWorldCanvas.tsx", "src/lib/campusArchitecture.ts", "src/lib/campusPopulation.ts"],
  },
  {
    id: "gltf-draco",
    name: "GLTF / Draco Pipeline",
    logo: "draco",
    category: "3D Development",
    packageRef: "three/examples/jsm/loaders",
    oneLineRole: "Cached GLB/GLTF 3D model streaming with local WebAssembly Draco mesh decompression.",
    contributionDetail:
      "Loads cached Poly Haven architectural furniture, botanical trees/shrubs, and Ready Player Me character rigs with automatic bounding-box floor normalization and zero duplicate network downloads.",
    filesUsedIn: ["src/lib/campusEnvironmentLoader.ts", "public/draco/"],
  },
  {
    id: "glsl",
    name: "Custom GLSL Shaders",
    logo: "glsl",
    category: "3D Development",
    packageRef: "onBeforeCompile GLSL",
    oneLineRole: "GPU vertex shader driving wind-swaying motion across instanced meadow grass.",
    contributionDetail:
      "Injects a lightweight sinusoidal vertex displacement hook onto Three.js InstancedMesh grass blades in a single draw call without CPU per-blade overhead.",
    filesUsedIn: ["src/lib/campusNature.ts"],
  },

  // ANIMATION
  {
    id: "framer-motion",
    name: "Framer Motion",
    logo: "framer",
    category: "Animation",
    packageRef: "framer-motion@^12.6.0",
    oneLineRole: "Declarative UI transitions and the dismissible opening sequence.",
    contributionDetail:
      "Animates the opening monogram preloader (with reduced-motion bypass and Escape skip) and refined state transitions inside overlays and Recruiter Mode panels.",
    filesUsedIn: ["src/components/motion/CinematicPreloader.tsx", "src/components/recruiter/RecruiterPortfolioView.tsx"],
  },
  {
    id: "gsap",
    name: "GSAP",
    logo: "gsap",
    category: "Animation",
    packageRef: "gsap@^3.12.7",
    oneLineRole: "Precision micro-interaction easing for interactive portfolio buttons.",
    contributionDetail:
      "Powers subtle pointer-responsive magnetic elasticity on primary buttons while automatically stepping back when prefers-reduced-motion is enabled.",
    filesUsedIn: ["src/components/ui/MagneticButton.tsx"],
  },

  // STYLING
  {
    id: "tailwind",
    name: "Tailwind CSS",
    logo: "tailwind",
    category: "Styling",
    packageRef: "tailwindcss@^4",
    oneLineRole: "Utility-first responsive layouts, editorial typography scale, and HUD surfaces.",
    contributionDetail:
      "Structures responsive grids, Recruiter Mode reading measure, crisp borders, and HUD drawer positioning across desktop, tablet, and mobile viewports.",
    filesUsedIn: ["src/app/globals.css", "src/components/recruiter/RecruiterPortfolioView.tsx"],
  },
  {
    id: "scss",
    name: "CSS & SCSS (Sass)",
    logo: "scss",
    category: "Styling",
    packageRef: "sass@^1.86.0",
    oneLineRole: "Atmospheric sheet styling, architectural corner geometry, and print resume rules.",
    contributionDetail:
      "Provides custom .campus-sheet frosted surfaces, .architectural-corner accents, warm neutral palette tokens, and clean @media print stylesheets for /resume.",
    filesUsedIn: ["src/styles/atmosphere.scss", "src/app/globals.css"],
  },

  // DEVELOPMENT TOOLS
  {
    id: "vscode",
    name: "Visual Studio Code",
    logo: "vscode",
    category: "Development Tools",
    packageRef: "Primary IDE",
    oneLineRole: "Workspace authoring environment with integrated TypeScript, ESLint, and Next.js CLI.",
    contributionDetail:
      "Used to organize the modular Next.js App Router codebase, inspect real-time tsc type diagnostics, and run production build validation.",
    filesUsedIn: ["tsconfig.json", "package.json"],
  },
  {
    id: "git-github",
    name: "Git & GitHub",
    logo: "github",
    category: "Development Tools",
    packageRef: "github.com/saisrikari8",
    oneLineRole: "Version control workflow and public source repository hosting.",
    contributionDetail:
      "Tracks iterative architectural upgrades, 3D environment milestones, and connects Recruiter Mode directly to public project repositories.",
    filesUsedIn: ["src/data/profile.ts", "src/data/projects.ts"],
  },
];

export const BEHIND_CATEGORIES: BehindTechCategory[] = [
  "Frontend",
  "3D Development",
  "Animation",
  "Styling",
  "Development Tools",
];

export interface ArchitectureBranch {
  label: string;
  role: string;
  children?: ArchitectureBranch[];
}

export const PORTFOLIO_ARCHITECTURE_TREE: ArchitectureBranch = {
  label: "Next.js 15 (App Router & SSG)",
  role: "Routing, SEO, & dynamic WebGL code-splitting",
  children: [
    {
      label: "React 19 + TypeScript",
      role: "Shared verified data modules & ExperienceContext",
      children: [
        {
          label: "Recruiter Mode (Zero WebGL)",
          role: "Tailwind CSS v4 · SCSS · Framer Motion · GSAP · Editorial Portfolio",
        },
        {
          label: "Explore Mode (Dynamic 3D Canvas)",
          role: "Three.js (v0.175)",
          children: [
            {
              label: "GLTF / Draco + 1K HDRI + PBR Maps",
              role: "Buildings, furnished rooms & varied RPM humans",
            },
            {
              label: "Custom GLSL + XZ Physics Engine",
              role: "Wind grass shader, Pointer Lock & WASD wall collisions",
            },
          ],
        },
      ],
    },
  ],
};
