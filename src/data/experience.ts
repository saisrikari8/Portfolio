export interface ExperienceEntry {
  id: string;
  category:
    | "Education"
    | "Research"
    | "Engineering"
    | "Internships"
    | "Leadership"
    | "Certifications";
  title: string;
  organization: string;
  period: string;
  status: string;
  description: string;
  isPlaceholder: boolean;
  link?: { label: string; href: string; external?: boolean };
}

export const EXPERIENCE_ENTRIES: ExperienceEntry[] = [
  {
    id: "exp-education-vit",
    category: "Education",
    title: "Bachelor of Technology (B.Tech) — CSE (Core)",
    organization: "Vellore Institute of Technology",
    period: "2025 – 2029",
    status: "CSE Sophomore",
    description:
      "Undergraduate Computer Science and Engineering (Core) student focusing on Data Structures & Algorithms, Software Development, Databases, and Applied Machine Learning.",
    isPlaceholder: false,
  },
  {
    id: "exp-krutanic",
    category: "Internships",
    title: "Data Science Intern",
    organization: "Krutanic",
    period: "February 2026 – April 2026 (3 months)",
    status: "Completed Internship",
    description:
      "Worked as a Data Science Intern in India, gaining hands-on exposure to data workflows and analytical problem solving.",
    isPlaceholder: false,
  },
  {
    id: "exp-gssoc",
    category: "Engineering",
    title: "Open-Source Contributor",
    organization: "GirlScript Summer of Code (GSSoC)",
    period: "May 2026 – September 2026 (5 months)",
    status: "Open Source",
    description:
      "Selected contributor learning and contributing to open-source projects, practicing GitHub workflows (issues, commits, pull requests), and collaborating with the developer community.",
    isPlaceholder: false,
  },
  {
    id: "exp-research-icscna",
    category: "Research",
    title: "Co-Author — ICSCNA 2026 Conference Paper (ID: ICSCNA_654)",
    organization:
      "International Conference on Smart Computing and Network Administration",
    period: "5 November 2026 · 2:00–2:20 PM",
    status: "Verified on Schedule",
    description:
      "\"Explainable Machine Learning for Student Attention-State Detection and Adaptive Study Prompting\" — scheduled in Session 5 – Parallel Session 6 alongside co-authors S. P. Siddique Ibrahim, R. Jovitha, I. Lahari, V. Nikitha, and Ishita Gusain.",
    isPlaceholder: false,
    link: { label: "View Research Page", href: "/research" },
  },
  {
    id: "exp-ml-club",
    category: "Leadership",
    title: "Web Development Member",
    organization: "Machine Learning Club VIT-AP",
    period: "October 2026 – Present",
    status: "Active Role",
    description:
      "Contributing as a web development member inside the university Machine Learning Club ecosystem.",
    isPlaceholder: false,
  },
  {
    id: "exp-vit-acm",
    category: "Leadership",
    title: "Member Technical",
    organization: "VIT ACM Student Chapter",
    period: "July 2026 – December 2026 (6 months)",
    status: "Technical Chapter",
    description:
      "Served as a technical member within the VIT ACM Student Chapter.",
    isPlaceholder: false,
  },
  {
    id: "exp-csi-vit",
    category: "Leadership",
    title: "Team Member",
    organization: "CSI Chapter VIT",
    period: "October 2025 – Present",
    status: "Active Role",
    description:
      "Actively participating in organizing and attending technical workshops, coding events, and knowledge-sharing sessions while strengthening programming and AI/ML skills.",
    isPlaceholder: false,
  },
  {
    id: "exp-campuscrew",
    category: "Leadership",
    title: "CampusCrew Ambassador",
    organization: "CampusCrew",
    period: "December 2026 – Present",
    status: "Active Role",
    description: "Serving as CampusCrew Ambassador.",
    isPlaceholder: false,
  },
  {
    id: "exp-veltrix",
    category: "Engineering",
    title: "Architect & Developer — VELTRIX (Under Development)",
    organization: "Independent Platform",
    period: "Ongoing",
    status: "Active Development",
    description:
      "Designing an India-focused Financial Integrity & Compliance Intelligence Platform using PostgreSQL (core, analytics, ground_truth, audit schemas), Python, and R to surface reviewable risk indicators.",
    isPlaceholder: false,
    link: { label: "Case Study", href: "/projects/veltrix" },
  },
  {
    id: "exp-rent-share",
    category: "Engineering",
    title: "Product Builder — Rent and Share",
    organization: "Base44 Marketplace Exploration",
    period: "Active Exploration",
    status: "Live Prototype",
    description:
      "Exploring an India-first peer-to-peer equipment rental marketplace covering listings, search/filters, booking workflows, owner controls, and maintenance support concepts.",
    isPlaceholder: false,
    link: {
      label: "Open Prototype",
      href: "https://rent-share-go-app.base44.app/",
      external: true,
    },
  },
  {
    id: "exp-oss-repos",
    category: "Engineering",
    title: "Public Repositories — Focus Cannon & Smart Laptop Finder",
    organization: "GitHub (@saisrikari8)",
    period: "Published",
    status: "Public Codebases",
    description:
      "Built Focus Cannon (Next.js 16, TypeScript, Tailwind CSS v4, optional Groq/Supabase) and Smart Laptop Finder (ES6 weighted scoring + Indian store comparison).",
    isPlaceholder: false,
    link: {
      label: "GitHub Profile",
      href: "https://github.com/saisrikari8",
      external: true,
    },
  },
  {
    id: "exp-cert-aws",
    category: "Certifications",
    title: "AWS Educate Introduction to Generative AI — Training Badge",
    organization: "AWS Educate",
    period: "Verified on LinkedIn",
    status: "Training Badge",
    description:
      "Foundational training badge covering core concepts in Generative AI through AWS Educate.",
    isPlaceholder: false,
  },
  {
    id: "exp-cert-matlab",
    category: "Certifications",
    title: "MATLAB Onramp",
    organization: "MathWorks",
    period: "Verified on LinkedIn",
    status: "Completed",
    description:
      "Foundational interactive course in MATLAB syntax, arrays, plotting, and computational workflows.",
    isPlaceholder: false,
  },
  {
    id: "exp-cert-gemini",
    category: "Certifications",
    title:
      "Certificate of Participation — Google Gemini QuizOff 2026 (CampusCrew 100K Special)",
    organization: "CampusCrew",
    period: "2026",
    status: "Participation",
    description:
      "Certificate of participation in the CampusCrew 100K Special Certificate Distribution of Google Gemini QuizOff 2026.",
    isPlaceholder: false,
  },
];
