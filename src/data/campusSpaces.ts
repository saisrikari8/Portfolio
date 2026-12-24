import { ProjectSlug } from "./projects";

export type CampusSpaceId =
  | "entrance"
  | "tech-projects"
  | "research-lab"
  | "experience"
  | "education"
  | "journey";

export interface ExhibitStationSpec {
  id: string;
  label: string;
  sublabel: string;
  /** Local 3D offset inside the building's interior room frame */
  localPosition: [number, number, number];
  /** Local camera offset when focusing this exhibit inside the interior */
  focusCameraOffset: [number, number, number];
  projectSlug?: ProjectSlug;
}

export interface RoomAreaSpec {
  name: string;
  localSpawn: [number, number, number];
  yawOffset?: number;
}

export interface CampusSpaceSpec {
  id: CampusSpaceId;
  order: number;
  numberLabel: string;
  shortLabel: string;
  title: string;
  subtitle: string;
  architecturalStyle: string;
  description: string;
  /** World coordinates on campus courtyard */
  position: [number, number, number];
  /** Y rotation in radians so building faces courtyard plaza */
  rotationY: number;
  /** Exterior camera framing this building from the courtyard */
  overviewCameraPos: [number, number, number];
  overviewTarget: [number, number, number];
  /** Exterior entrance doorway position (world space) before sliding inside */
  approachCameraPos: [number, number, number];
  approachTarget: [number, number, number];
  /** Inside the building room (local space relative to building origin) */
  interiorLocalCameraPos: [number, number, number];
  interiorLocalTarget: [number, number, number];
  /** Named interior zones / corridors inside this building */
  areas: RoomAreaSpec[];
  /** Accent color */
  accentHex: string;
  /** 2D SVG Floorplan coordinates (0-100 viewBox) */
  mapCoords: { x: number; y: number };
  exhibits: ExhibitStationSpec[];
}

export const BUILDING_ORDER: CampusSpaceId[] = [
  "tech-projects",
  "research-lab",
  "experience",
  "education",
  "journey",
];

export const GUIDED_SEQUENCE: CampusSpaceId[] = [
  "entrance",
  "tech-projects",
  "research-lab",
  "experience",
  "education",
  "journey",
];

export const CAMPUS_SPACES: Record<CampusSpaceId, CampusSpaceSpec> = {
  entrance: {
    id: "entrance",
    order: 0,
    numberLabel: "00",
    shortLabel: "Campus Plaza",
    title: "Main Campus Entrance",
    subtitle: "Sai Srikari Somavarapu · CSE Sophomore & Builder",
    architecturalStyle: "Limestone Reflecting Courtyard & Arrival Pavilion",
    description:
      "Bright landscaped entrance courtyard introducing Sai Srikari Somavarapu, About Me, Core Technical Skills, and direct Contact Courtyard links.",
    position: [0, 0, 12],
    rotationY: 0,
    overviewCameraPos: [0, 14.5, 42],
    overviewTarget: [0, 2.2, -3],
    approachCameraPos: [0, 1.85, 22],
    approachTarget: [0, 1.65, 12],
    interiorLocalCameraPos: [0, 1.85, 6.2],
    interiorLocalTarget: [0, 1.6, 0],
    areas: [
      { name: "Central Reflecting Court", localSpawn: [0, 1.85, 6.2] },
      { name: "North Campus Avenue", localSpawn: [0, 1.75, -8] },
    ],
    accentHex: "#C65D3B",
    mapCoords: { x: 50, y: 78 },
    exhibits: [
      {
        id: "about-me",
        label: "About Sai Srikari",
        sublabel: "Identity & Problem-Solving",
        localPosition: [-2.4, 1.4, 1.2],
        focusCameraOffset: [-2.1, 2.1, 4.4],
      },
      {
        id: "skills-overview",
        label: "Technical Universe",
        sublabel: "Verified Stack & Projects",
        localPosition: [0, 1.7, 0],
        focusCameraOffset: [0, 2.2, 3.8],
      },
      {
        id: "contact-courtyard",
        label: "Contact & Links",
        sublabel: "LinkedIn · GitHub · Résumé",
        localPosition: [2.4, 1.4, 1.2],
        focusCameraOffset: [2.1, 2.1, 4.4],
      },
    ],
  },
  "tech-projects": {
    id: "tech-projects",
    order: 1,
    numberLabel: "01",
    shortLabel: "Tech & Projects",
    title: "Building 01 — Technology & Projects",
    subtitle: "Software Studio · Hardware & Stack Wing",
    architecturalStyle: "Glass & Terracotta Engineering Hall",
    description:
      "Multi-zone engineering hall with developer workstations for VELTRIX, Rent and Share, Smart Laptop Finder, and Focus Cannon, plus a partitioned rear Engineering Stack & Tooling bay.",
    position: [-23, 0, -4],
    rotationY: Math.PI / 2,
    overviewCameraPos: [-4, 11.5, 13],
    overviewTarget: [-21, 2.4, -4],
    approachCameraPos: [-13.5, 1.85, -4],
    approachTarget: [-21.5, 1.7, -4],
    interiorLocalCameraPos: [0, 2.09, 2.6],
    interiorLocalTarget: [0, 1.65, -1.6],
    areas: [
      { name: "Project Demo Floor", localSpawn: [0, 2.09, 2.6] },
      { name: "Hardware & Stack Corridor", localSpawn: [0, 2.09, -1.6] },
    ],
    accentHex: "#C65D3B",
    mapCoords: { x: 22, y: 42 },
    exhibits: [
      {
        id: "veltrix",
        label: "VELTRIX",
        sublabel: "PostgreSQL · Python · R Compliance",
        localPosition: [-4.2, 1.4, 0.8],
        focusCameraOffset: [-2.2, 2.1, 3.1],
        projectSlug: "veltrix",
      },
      {
        id: "rent-and-share",
        label: "Rent and Share",
        sublabel: "India-First Equipment Marketplace",
        localPosition: [-1.5, 1.4, -0.4],
        focusCameraOffset: [-0.8, 2.1, 2.5],
        projectSlug: "rent-and-share",
      },
      {
        id: "smart-laptop-finder",
        label: "Smart Laptop Finder",
        sublabel: "ES6+ Weighted Ranking Engine",
        localPosition: [1.5, 1.4, -0.4],
        focusCameraOffset: [0.8, 2.1, 2.5],
        projectSlug: "smart-laptop-finder",
      },
      {
        id: "focus-cannon",
        label: "Focus Cannon",
        sublabel: "Next.js 16 · TypeScript Focus Workspace",
        localPosition: [4.2, 1.4, 0.8],
        focusCameraOffset: [2.2, 2.1, 3.1],
        projectSlug: "focus-cannon",
      },
      {
        id: "skills-workbench",
        label: "Engineering Stack",
        sublabel: "Languages, Backend & Data Tools",
        localPosition: [-2.2, 1.4, -2.7],
        focusCameraOffset: [-2.0, 2.1, -0.3],
      },
      {
        id: "behind-experience",
        label: "Behind This Portfolio",
        sublabel: "Next.js · React · Three.js Stack",
        localPosition: [2.2, 1.4, -2.7],
        focusCameraOffset: [2.0, 2.1, -0.3],
      },
    ],
  },
  "research-lab": {
    id: "research-lab",
    order: 2,
    numberLabel: "02",
    shortLabel: "Research Lab",
    title: "Building 02 — Research & Innovation Lab",
    subtitle: "ICSCNA 2026 Hall · XAI Optics · Robotics Wing",
    architecturalStyle: "Precast Concrete & Skylight Research Institute",
    description:
      "Three-zone scientific facility presenting ICSCNA_654 on its central presentation stage, flanked by glass-partitioned XAI Computation & Microscopy and Robotics & Sensor wings.",
    position: [23, 0, -4],
    rotationY: -Math.PI / 2,
    overviewCameraPos: [4, 11.5, 13],
    overviewTarget: [21, 2.4, -4],
    approachCameraPos: [13.5, 1.85, -4],
    approachTarget: [21.5, 1.7, -4],
    interiorLocalCameraPos: [0, 2.09, 2.6],
    interiorLocalTarget: [0, 1.7, -1.8],
    areas: [
      { name: "ICSCNA Presentation Hall", localSpawn: [0, 2.09, 2.4] },
      { name: "XAI Microscopy Wing", localSpawn: [-3.4, 2.09, 1.5] },
      { name: "Robotics Test Bay", localSpawn: [3.4, 2.09, 1.5] },
    ],
    accentHex: "#2E4F3E",
    mapCoords: { x: 78, y: 42 },
    exhibits: [
      {
        id: "icscna-paper",
        label: "Paper ICSCNA_654",
        sublabel: "ICSCNA 2026 Presentation",
        localPosition: [0, 1.8, -2.5],
        focusCameraOffset: [0, 2.15, 1.5],
      },
      {
        id: "xai-methodology",
        label: "XAI & Prompting Lab",
        sublabel: "Attention Detection Architecture",
        localPosition: [-3.6, 1.3, -1.2],
        focusCameraOffset: [-2.8, 2.1, 2.1],
      },
      {
        id: "robotics-rig",
        label: "Robotics & Sensor Bench",
        sublabel: "Collaborative Experimentation",
        localPosition: [3.6, 1.3, -1.2],
        focusCameraOffset: [2.8, 2.1, 2.1],
      },
    ],
  },
  experience: {
    id: "experience",
    order: 3,
    numberLabel: "03",
    shortLabel: "Experience",
    title: "Building 03 — Professional Experience",
    subtitle: "Collaboration Lounge & Industry Corridor",
    architecturalStyle: "Travertine & Timber Corporate Studio",
    description:
      "Corporate workspace with a reception collaboration lounge leading into private workstations for Krutanic Data Science internship, GSSoC open-source engineering, CampusCrew Ambassador, and technical chapters.",
    position: [-23, 0, 18],
    rotationY: Math.PI / 2,
    overviewCameraPos: [-4, 11.5, 31],
    overviewTarget: [-21, 2.2, 18],
    approachCameraPos: [-13.5, 1.85, 18],
    approachTarget: [-21.5, 1.7, 18],
    interiorLocalCameraPos: [0, 2.09, 2.5],
    interiorLocalTarget: [0, 1.6, -1.4],
    areas: [
      { name: "Collaboration Lounge", localSpawn: [0, 2.09, 2.5] },
      { name: "Experience Workstations", localSpawn: [0, 2.09, 0.2] },
    ],
    accentHex: "#D97736",
    mapCoords: { x: 22, y: 68 },
    exhibits: [
      {
        id: "krutanic",
        label: "Krutanic Internship",
        sublabel: "Data Science Intern · Feb–Apr 2026",
        localPosition: [-3.2, 1.3, -1.7],
        focusCameraOffset: [-2.4, 2.05, 1.8],
      },
      {
        id: "gssoc",
        label: "GSSoC Open Source",
        sublabel: "Contributor · May–Sep 2026",
        localPosition: [0, 1.3, -2.1],
        focusCameraOffset: [0, 2.05, 1.6],
      },
      {
        id: "campuscrew",
        label: "CampusCrew & Chapters",
        sublabel: "Ambassador · ML Club · ACM · CSI",
        localPosition: [3.2, 1.3, -1.7],
        focusCameraOffset: [2.4, 2.05, 1.8],
      },
      {
        id: "contact-desk",
        label: "Collaboration Lounge",
        sublabel: "Direct Contact & Links",
        localPosition: [0.1, 1.1, 1.2],
        focusCameraOffset: [0.1, 2.0, 3.1],
      },
    ],
  },
  education: {
    id: "education",
    order: 4,
    numberLabel: "04",
    shortLabel: "Education",
    title: "Building 04 — Education Pavilion",
    subtitle: "VIT Study Hall & Credentials Archive",
    architecturalStyle: "Warm Oak Colonnade & Study Wing",
    description:
      "Academic pavilion with oak study carrels, encyclopedia library shelves, verified badges (AWS Educate, MathWorks MATLAB Onramp, Google Gemini QuizOff), and editable coursework archives.",
    position: [23, 0, 18],
    rotationY: -Math.PI / 2,
    overviewCameraPos: [4, 11.5, 31],
    overviewTarget: [21, 2.2, 18],
    approachCameraPos: [13.5, 1.85, 18],
    approachTarget: [21.5, 1.7, 18],
    interiorLocalCameraPos: [0, 2.09, 2.5],
    interiorLocalTarget: [0, 1.6, -1.5],
    areas: [
      { name: "Study Carrels", localSpawn: [-2.4, 2.09, 2.2] },
      { name: "Credentials Archive", localSpawn: [0.4, 2.09, 1.4] },
    ],
    accentHex: "#355854",
    mapCoords: { x: 78, y: 68 },
    exhibits: [
      {
        id: "vit-degree",
        label: "VIT B.Tech CSE",
        sublabel: "Core Computer Science · 2025–2029",
        localPosition: [-3.0, 1.3, -1.3],
        focusCameraOffset: [-2.3, 2.05, 1.8],
      },
      {
        id: "certifications",
        label: "Verified Credentials",
        sublabel: "AWS Educate · MathWorks · Gemini QuizOff",
        localPosition: [0.4, 1.3, -2.4],
        focusCameraOffset: [0.4, 2.1, 1.2],
      },
      {
        id: "academic-record",
        label: "Curriculum & Notes",
        sublabel: "Editable GPA & Coursework Slots",
        localPosition: [3.3, 1.3, -1.3],
        focusCameraOffset: [2.3, 2.05, 1.8],
      },
    ],
  },
  journey: {
    id: "journey",
    order: 5,
    numberLabel: "05",
    shortLabel: "My Journey",
    title: "Building 05 — My Journey Gallery",
    subtitle: "Skylight Rotunda & Chronological Promenade",
    architecturalStyle: "North Skylight Exhibition Atrium",
    description:
      "Museum-grade gallery featuring four illuminated chronological monoliths connecting university foundations, Krutanic internship, GSSoC, ICSCNA 2026, CampusCrew, and product engineering.",
    position: [0, 0, -28],
    rotationY: 0,
    overviewCameraPos: [0, 12, -5],
    overviewTarget: [0, 2.4, -26],
    approachCameraPos: [0, 1.85, -18.5],
    approachTarget: [0, 1.75, -26.5],
    interiorLocalCameraPos: [0, 2.09, 2.6],
    interiorLocalTarget: [0, 1.65, -1.8],
    areas: [
      { name: "Gallery West Hall", localSpawn: [-3.0, 2.09, 2.0] },
      { name: "Gallery East Hall", localSpawn: [3.0, 2.09, 2.0] },
    ],
    accentHex: "#B88933",
    mapCoords: { x: 50, y: 18 },
    exhibits: [
      {
        id: "milestone-2025",
        label: "2025 Foundations",
        sublabel: "VIT CSE (Core) & CSI Chapter",
        localPosition: [-4.2, 1.3, -1.5],
        focusCameraOffset: [-3.2, 2.1, 1.9],
      },
      {
        id: "milestone-mid2026",
        label: "Early–Mid 2026",
        sublabel: "Krutanic Intern · GSSoC · VIT ACM",
        localPosition: [-1.4, 1.3, -1.8],
        focusCameraOffset: [-1.2, 2.1, 1.8],
      },
      {
        id: "milestone-late2026",
        label: "Late 2026 Milestones",
        sublabel: "ML Club · ICSCNA 2026 · CampusCrew",
        localPosition: [1.4, 1.3, -1.8],
        focusCameraOffset: [1.2, 2.1, 1.8],
      },
      {
        id: "milestone-horizon",
        label: "Ongoing Engineering",
        sublabel: "VELTRIX · Rent & Share · Next Steps",
        localPosition: [4.2, 1.3, -1.5],
        focusCameraOffset: [3.2, 2.1, 1.9],
      },
    ],
  },
};

export const CAMPUS_BUILDING_LIST: CampusSpaceSpec[] = BUILDING_ORDER.map(
  (id) => CAMPUS_SPACES[id]
);
