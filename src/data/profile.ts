export interface ContactField {
  value: string;
  href?: string;
  isPlaceholder: boolean;
}

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : process.env.VERCEL_URL
    ? `https://${process.env.VERCEL_URL}`
    : "https://saisrikari.dev");

export const PROFILE = {
  name: "Sai Srikari Somavarapu",
  monogram: "SSS",
  avatar: {
    src: "/images/profile.jpg",
    width: 402,
    height: 462,
    alt: "Portrait of Sai Srikari Somavarapu, Computer Science & Engineering student and software builder",
  },
  conceptName: "THE DIGITAL SIGNATURE",
  positioning: "Software Engineering | Product Development | Applied Technology",
  location: "Hyderabad, Telangana, India",
  academicTag: "B.Tech CSE (Core) Sophomore · Vellore Institute of Technology",
  heroStatement:
    "CSE sophomore at VIT building meaningful software products, analytical systems, and practical engineering solutions with deliberate craft.",
  aboutNarrative: [
    "I am Sai Srikari Somavarapu — a Computer Science and Engineering (Core) sophomore at Vellore Institute of Technology (2025–2029), based in Hyderabad, Telangana, India. My focus spans software engineering, data structures and algorithms, product development, and applied technology.",
    "Through internships, open-source contributions in GirlScript Summer of Code, technical roles in VIT ACM, CSI, and the Machine Learning Club VIT-AP, as well as independent builds like VELTRIX, Rent and Share, Smart Laptop Finder, and Focus Cannon, I enjoy turning complex problems into structured, usable software.",
    "I am actively building toward software engineering and product development opportunities with leading technology teams such as Google, Microsoft, and high-craft product organizations.",
  ],
  interests: [
    {
      title: "Product-Centric Software Architecture",
      detail:
        "Designing modular full-stack applications and resilient data schemas that stay maintainable as requirements evolve.",
    },
    {
      title: "Applied Data & Analytical Systems",
      detail:
        "Combining PostgreSQL, Python, and R to surface interpretable risk indicators and decision-support signals.",
    },
    {
      title: "Explainable Machine Learning",
      detail:
        "Bridging predictive models and human-understandable reasoning, explored through academic research in educational technology.",
    },
    {
      title: "Interactive Web & Visual Engineering",
      detail:
        "Crafting accessible, high-contrast interfaces where typography, motion, and spatial shaders reinforce clarity.",
    },
  ],
  links: {
    linkedin: "https://www.linkedin.com/in/sai-srikari-s-577a41398/",
    github: "https://github.com/saisrikari8",
    email: {
      value: "saisrikarisomavarapu@gmail.com",
      href: "mailto:saisrikarisomavarapu@gmail.com",
      isPlaceholder: false,
    } satisfies ContactField,
    resumePdf: {
      value: "/resume",
      isPlaceholder: true,
    } satisfies ContactField,
  },
  education: {
    institution: "Vellore Institute of Technology",
    degree: "Bachelor of Technology (B.Tech), CSE (Core)",
    duration: "2025 – 2029",
    location: "Hyderabad, Telangana, India (Profile Location)",
    isPlaceholder: false,
  },
  aboutMilestones: [
    {
      period: "2025 – 2029",
      track: "Education",
      title: "B.Tech in Computer Science & Engineering (Core)",
      subtitle: "Vellore Institute of Technology",
      description:
        "Pursuing undergraduate Computer Science & Engineering while focusing on DSA, software development, and applied ML.",
      verified: true,
    },
    {
      period: "Feb – Apr 2026",
      track: "Experience",
      title: "Data Science Intern — Krutanic",
      subtitle: "3 Months · India",
      description:
        "Completed a data science internship applying analytical workflows and data-driven problem solving.",
      verified: true,
    },
    {
      period: "May – Sep 2026",
      track: "Experience",
      title: "Open-Source Contributor — GirlScript Summer of Code (GSSoC)",
      subtitle: "5 Months · Open Source",
      description:
        "Selected contributor working across GitHub workflows (issues, commits, pull requests), coding, and developer community collaboration.",
      verified: true,
    },
    {
      period: "2025 – Present",
      track: "Beyond the Classroom",
      title: "Technical Chapters — CSI, VIT ACM & ML Club VIT-AP",
      subtitle: "CSI Chapter VIT · VIT ACM Student Chapter · Machine Learning Club VIT-AP",
      description:
        "Web Development Member at Machine Learning Club VIT-AP (Oct 2026 – Present), Member Technical at VIT ACM Student Chapter (Jul – Dec 2026), and Team Member at CSI Chapter VIT (Oct 2025 – Present).",
      verified: true,
    },
    {
      period: "Dec 2026 – Present",
      track: "Beyond the Classroom",
      title: "CampusCrew Ambassador",
      subtitle: "CampusCrew",
      description:
        "Serving as CampusCrew Ambassador alongside technical and open-source engagements.",
      verified: true,
    },
    {
      period: "Nov 2026 (Scheduled)",
      track: "Research & Builds",
      title: "ICSCNA 2026 Research Presentation & Independent Builds",
      subtitle: "Paper ID: ICSCNA_654 · VELTRIX · Rent & Share · GitHub",
      description:
        "Scheduled to co-present research on explainable ML for student attention-state detection while developing VELTRIX, Rent and Share, Smart Laptop Finder, and Focus Cannon.",
      verified: true,
    },
  ],
} as const;
