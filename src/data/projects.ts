export type ProjectSlug =
  | "veltrix"
  | "rent-and-share"
  | "smart-laptop-finder"
  | "focus-cannon";

export interface ProjectCaseStudy {
  slug: ProjectSlug;
  index: string;
  name: string;
  tagline: string;
  category: string;
  status: string;
  statusTone: "active-dev" | "prototype" | "implemented" | "iteration";
  accentTheme: "blue-steel" | "emerald-violet" | "cyan-matrix" | "indigo-hud";
  summary: string;
  problemSummary: string;
  technologies: string[];
  repoUrl?: string;
  liveUrl?: string;
  visualPlate: { src: string; alt: string; caption: string };
  honestyNote: string;
  highlights: string[];
  caseStudy: {
    problemDefinition: string;
    architecture: {
      overview: string;
      layers: { name: string; role: string; details: string }[];
    };
    technicalDecisions: { decision: string; rationale: string }[];
    implementationDetails: string[];
    challenges: string[];
    testingAndValidation: string[];
    lessonsLearned: string[];
    currentLimitations: string[];
    futureImprovements: string[];
  };
}

export const PROJECTS: ProjectCaseStudy[] = [
  {
    slug: "veltrix",
    index: "01",
    name: "VELTRIX",
    tagline: "Beyond the Numbers.",
    category: "Financial Integrity & Compliance Intelligence",
    status: "Under Development",
    statusTone: "active-dev",
    accentTheme: "blue-steel",
    summary:
      "An independent India-focused Financial Integrity and Compliance Intelligence Platform designed to surface potential accounting, GST, and transactional irregularities as explainable risk indicators requiring human review.",
    problemSummary:
      "Reviewing fragmented financial, tax, and vendor records across Indian compliance contexts requires isolating subtle anomalies—such as Input Tax Credit discrepancies, payment mismatches, and suspicious transaction networks—without making automated, black-box fraud accusations.",
    technologies: [
      "PostgreSQL",
      "Python",
      "R",
      "Hybrid Analytical Architecture",
      "Multi-Schema SQL Design",
      "Synthetic & Public Datasets",
    ],
    visualPlate: {
      src: "/media/projects/veltrix/visual.jpg",
      alt: "Abstract financial data topology and transaction network diagram for VELTRIX",
      caption: "Conceptual Network Topology (Dashboard UI in development)",
    },
    honestyNote:
      "VELTRIX is actively under development and is not a completed or production-ready platform. Its analytical outputs are structured as potential risk indicators for human review, never definitive fraud accusations.",
    highlights: [
      "Four-schema PostgreSQL separation: core, analytics, ground_truth, audit",
      "Hybrid Python + R analytical pipeline exploration",
      "Focus on GST compliance, ITC issues, vendor risks & payment mismatches",
    ],
    caseStudy: {
      problemDefinition:
        "Financial and compliance audits in India span invoice registries, GST filings, Input Tax Credit (ITC) claims, vendor ledgers, and payment trails. Manual cross-verification across disconnected tables is slow and error-prone, while opaque automated flags erode trust. VELTRIX is being architected to organize these signals into traceable, human-reviewable risk indicators.",
      architecture: {
        overview:
          "VELTRIX separates transactional storage, analytical computation, benchmark validation, and traceability into four distinct PostgreSQL schemas paired with a hybrid Python and R analytical layer.",
        layers: [
          {
            name: "core schema",
            role: "Normalized Ledger & Entity Store",
            details:
              "Initiated to house canonical entities—vendors, invoices, payment records, and tax references—establishing referential integrity before downstream scoring.",
          },
          {
            name: "analytics schema",
            role: "Feature & Anomaly Indicator Store",
            details:
              "Designed for derived risk features covering expense/revenue anomalies, GST compliance discrepancies, ITC mismatches, and network relationships.",
          },
          {
            name: "ground_truth schema",
            role: "Benchmark & Synthetic Scenario Reference",
            details:
              "Structured to hold labeled synthetic scenarios and publicly available reference datasets for validating indicator behavior without polluting live ledger tables.",
          },
          {
            name: "audit schema",
            role: "Traceability & Human Review Log",
            details:
              "Planned to record rule triggers, indicator provenance, and reviewer dispositions so every flagged anomaly remains explainable and auditable.",
          },
        ],
      },
      technicalDecisions: [
        {
          decision: "Four-schema PostgreSQL isolation (core, analytics, ground_truth, audit)",
          rationale:
            "Separating raw records from derived analytics, validation datasets, and audit logs prevents accidental data contamination and supports clean access boundaries.",
        },
        {
          decision: "Hybrid Python + R analytical workflow",
          rationale:
            "Leverages Python for data ingestion, pipeline orchestration, and network/graph preparation while utilizing R for statistical anomaly analysis and distribution diagnostics.",
        },
        {
          decision: "Risk-indicator framing over binary classification",
          rationale:
            "Compliance anomalies require human domain judgment; presenting weighted, explainable indicators avoids false certainty and supports responsible review.",
        },
      ],
      implementationDetails: [
        "Database schema modeling initiated in PostgreSQL across core, analytics, ground_truth, and audit namespaces.",
        "Exploration of analytical detection domains: accounting irregularities, GST compliance discrepancies, Input Tax Credit (ITC) issues, vendor risk profiling, expense/revenue anomalies, payment mismatches, and suspicious transaction networks.",
        "Evaluation and structuring of synthetic and publicly available datasets to test anomaly-detection hypotheses safely prior to any production integration.",
      ],
      challenges: [
        "Designing schema boundaries that accommodate heterogeneous Indian GST and accounting edge cases without premature rigidity.",
        "Generating realistic synthetic anomaly patterns (e.g., circular vendor networks or ITC timing mismatches) that mirror real compliance scenarios without access to proprietary corporate books.",
        "Ensuring Python and R analytical outputs map cleanly back to auditable PostgreSQL records.",
      ],
      testingAndValidation: [
        "Schema-level validation using synthetic and publicly available datasets stored in the ground_truth namespace.",
        "Currently pre-production; end-to-end automated benchmark suites and production stress testing remain upcoming milestones.",
      ],
      lessonsLearned: [
        "Clear schema separation early in a data-intensive project drastically reduces downstream migration friction.",
        "In financial integrity systems, explainability and auditability are architectural prerequisites rather than post-hoc UI features.",
      ],
      currentLimitations: [
        "Platform is under active development and not yet production-ready.",
        "Currently operates against synthetic and publicly available datasets rather than live enterprise ERP feeds.",
        "Frontend review dashboard, automated ingestion connectors, and benchmark evaluation metrics are still in progress.",
      ],
      futureImprovements: [
        "Complete end-to-end indicator scoring pipelines with reproducible test fixtures in ground_truth.",
        "Build an analyst review interface surfacing evidence chains from the audit schema.",
        "Add graph-based transaction network visualization for multi-hop vendor anomaly inspection.",
      ],
    },
  },
  {
    slug: "rent-and-share",
    index: "02",
    name: "Rent and Share",
    tagline: "Share it. Rent it. Use it.",
    category: "India-First Equipment Rental Marketplace",
    status: "Active Exploration / Base44 Prototype",
    statusTone: "prototype",
    accentTheme: "emerald-violet",
    summary:
      "An India-first peer-to-peer equipment rental marketplace enabling people to discover, rent, and share high-utility gear—from cameras and tools to projectors, farm machinery, and event equipment.",
    problemSummary:
      "Specialized equipment is expensive to purchase for short-term needs while often sitting idle in owners' inventories. Building trust across peer-to-peer rentals requires clear discovery, booking workflows, owner controls, and maintenance accountability.",
    technologies: [
      "Base44 Application Platform",
      "React SPA Architecture",
      "Fraunces & Plus Jakarta Sans",
      "Marketplace Workflow Design",
    ],
    liveUrl: "https://rent-share-go-app.base44.app/",
    visualPlate: {
      src: "/media/projects/rent-and-share/visual.jpg",
      alt: "Abstract geometric spatial exchange grid representing Rent and Share marketplace workflows",
      caption: "Conceptual Marketplace Grid (Live Prototype Linked)",
    },
    honestyNote:
      "Hosted as a Base44 web application prototype. Because full backend workflow verification and authenticated end-to-end testing were not audited in code here, workflows such as bookings, messaging, admin operations, and maintenance support are presented as product architecture and features under exploration.",
    highlights: [
      "India-first P2P equipment discovery across tools, cameras, projectors & farm gear",
      "Dual-sided renter & owner workflow design",
      "Explores booking states, admin moderation & repair/maintenance support",
    ],
    caseStudy: {
      problemDefinition:
        "Across India, individuals, creators, contractors, and small farms frequently need specialized equipment—cameras, power tools, projectors, event gear, and machinery—for days or weeks rather than permanent ownership. Rent and Share explores a unified marketplace where owners monetize idle assets and renters access verified gear locally.",
      architecture: {
        overview:
          "Published via Base44 as a single-page web application using Fraunces and Plus Jakarta Sans typography with a deep forest-green (#0F3D2E) marketplace identity, structured around dual-sided renter and owner journeys.",
        layers: [
          {
            name: "Discovery & Filtering Surface",
            role: "Renter Entry Point",
            details:
              "Equipment catalog exploration by category, rental duration (day/week), and search/filter criteria.",
          },
          {
            name: "Booking & Transaction Flow",
            role: "Lifecycle State Machine",
            details:
              "Product design covering availability windows, rental requests, confirmation states, and buy/sell/exchange eligibility.",
          },
          {
            name: "Owner & Admin Workspaces",
            role: "Supply & Governance Layer",
            details:
              "Exploratory workflows for listing management, owner dashboards, authentication, messaging, and administrative oversight.",
          },
          {
            name: "Repair & Maintenance Support",
            role: "Asset Longevity Module",
            details:
              "Conceptual workflow addressing post-rental condition tracking, servicing schedules, and equipment reliability.",
          },
        ],
      },
      technicalDecisions: [
        {
          decision: "Rapid product validation on Base44 before custom infrastructure investment",
          rationale:
            "Allows fast iteration on marketplace UX, listing structures, and user flows in an accessible live environment while identifying real edge cases.",
        },
        {
          decision: "Editorial forest-green (#0F3D2E) + serif/sans pairing (Fraunces + Plus Jakarta Sans)",
          rationale:
            "Differentiates an equipment utility marketplace from cluttered classifieds by establishing warmth, legibility, and trust.",
        },
        {
          decision: "Including repair and maintenance support inside the marketplace scope",
          rationale:
            "High-value equipment sharing breaks down without clear accountability for wear, servicing, and readiness between bookings.",
        },
      ],
      implementationDetails: [
        "Live prototype accessible at rent-share-go-app.base44.app with configured web manifest, metadata, and responsive viewport styling.",
        "Core product flows scoped around equipment listings, search and filters, owner dashboard, booking workflows, authentication, messaging, administrative workflows, and repair/maintenance support.",
      ],
      challenges: [
        "Balancing low-friction listing creation for equipment owners with sufficient detail (condition, deposit/terms, availability) for renters.",
        "Designing trust and dispute-prevention workflows (verification, messaging, maintenance logs) appropriate for physical asset handoffs.",
        "Transitioning exploratory no-code/low-code flows into a rigorously testable, custom-engineered multi-tenant backend.",
      ],
      testingAndValidation: [
        "Live application shell and metadata verified at https://rent-share-go-app.base44.app/.",
        "End-to-end authenticated booking, messaging, and payment/admin transactions have not been independently verified as production-hardened.",
      ],
      lessonsLearned: [
        "Two-sided physical marketplaces succeed or fail on operational edge cases—handover checklists, maintenance downtime, and cancellation rules—more than listing grids.",
        "Rapid prototyping surfaces UX gaps early, clarifying which workflows merit dedicated backend state machines.",
      ],
      currentLimitations: [
        "Currently operates as a Base44-hosted prototype rather than a custom microservices backend.",
        "Full feature completion across authentication, live messaging, administrative moderation, and maintenance workflows requires deeper verification and hardening.",
      ],
      futureImprovements: [
        "Formalize booking state transitions with conflict-free calendar locking and audit logs.",
        "Add structured pre/post-rental inspection checklists to anchor the repair and maintenance workflow.",
        "Introduce geo-radius search tailored to Indian pin codes and regional equipment hubs.",
      ],
    },
  },
  {
    slug: "smart-laptop-finder",
    index: "03",
    name: "Smart Laptop Finder",
    tagline: "Weighted Decision Engine & Multi-Store Price Comparison.",
    category: "Client-Side Recommendation & Comparison Tool",
    status: "Implemented Client-Side App",
    statusTone: "implemented",
    accentTheme: "cyan-matrix",
    summary:
      "A zero-dependency HTML5, CSS3, and ES6 JavaScript web application that scores a 24-laptop Indian catalog against user budget, workload, brand, priority, and keyword queries, paired with multi-store price comparison.",
    problemSummary:
      "Choosing a laptop in the Indian market means navigating dense hardware specs across fluctuating store prices. Shoppers need a transparent scoring model that balances budget constraints with specific workloads and priority trade-offs.",
    technologies: [
      "HTML5",
      "CSS3",
      "JavaScript (ES6)",
      "Weighted Scoring Algorithm",
      "Intl.NumberFormat (INR)",
    ],
    repoUrl: "https://github.com/saisrikari8/laptop-recommendation-system",
    visualPlate: {
      src: "/media/projects/smart-laptop-finder/visual.jpg",
      alt: "Wireframe laptop hardware telemetry visualization for Smart Laptop Finder",
      caption: "Conceptual Hardware Telemetry Plate",
    },
    honestyNote:
      "Verified directly from the GitHub repository. The multi-store catalog (24 laptops) and 'Sync Live Prices' action operate on client-side catalog data with a simulated ±0.5% price refresh rather than live retailer API scraping.",
    highlights: [
      "Deterministic weighted scoring engine in pure ES6 JavaScript",
      "24-laptop Indian catalog (₹28,990 – ₹3,42,900) across 6 store tiers",
      "Interactive store offer modal & multi-term specification search",
    ],
    caseStudy: {
      problemDefinition:
        "Hardware buyers often overpay or pick mismatched specs because retailer filters treat each attribute independently. Smart Laptop Finder translates qualitative preferences—workload, portability vs. battery vs. display priority, and natural specification keywords—into a ranked shortlist with cross-store price visibility.",
      architecture: {
        overview:
          "A self-contained static web application requiring zero build steps or server dependencies. index.html encapsulates the responsive dark-mode UI, embedded 24-device catalog, store metadata, scoring pipeline, and comparison modal, while app.js houses an extended catalog structure and price-history curve generator.",
        layers: [
          {
            name: "Catalog & Store Metadata Layer",
            role: "Structured Client Dataset",
            details:
              "24 laptops spanning Acer, Lenovo, HP, Xiaomi, ASUS, MSI, Dell, Apple, Microsoft, Framework, Samsung, and Razer, mapped to 6 Indian stores (Amazon, Flipkart, Croma, Reliance Digital, Tata CLIQ, Vijay Sales).",
          },
          {
            name: "Weighted Scoring Engine",
            role: "Deterministic Ranking Pipeline",
            details:
              "Filters devices within 1.15× of the budget slider (₹25,000–₹3,50,000), then aggregates points for exact budget fit (+35, or gradual penalty above budget), brand match (+25), workload alignment (+30), priority rating (getRating × 5), and matched search terms (+40 each).",
          },
          {
            name: "Comparison & Offer Modal",
            role: "Decision-Support UI",
            details:
              "Highlights the lowest-price retailer per device and opens store-specific modals displaying simulated bank card offers, delivery estimates, and store ratings.",
          },
        ],
      },
      technicalDecisions: [
        {
          decision: "1.15× budget ceiling with linear over-budget penalty instead of hard cutoff",
          rationale:
            "Prevents slightly higher-priced, far better-fitting laptops (e.g., ₹2,000 above budget) from disappearing completely while still rewarding within-budget choices.",
        },
        {
          decision: "Zero-dependency vanilla ES6 implementation",
          rationale:
            "Allows anyone to clone and open index.html directly in a browser with instant load times and zero framework overhead.",
        },
        {
          decision: "Tokenized multi-term keyword matching across specs and semantic keywords",
          rationale:
            "Users searching '16GB OLED' match across unified hardware strings and curated use-case keywords without needing rigid dropdown combinations.",
        },
      ],
      implementationDetails: [
        "Implemented INR currency formatting via Intl.NumberFormat('en-IN') across ₹25,000 to ₹3,50,000 step controls.",
        "Built workload selector pills (Coding, Gaming, Creator, Business), 9 brand filters, 5 priority modes (Balanced, Perf, Battery, Port, Display), and toggleable quick-spec shortcut tags (Ryzen, Intel, OLED, 16GB, 1TB).",
        "Added a Sync Live Prices interaction that perturbs store prices within ±0.5% client-side to demonstrate price-delta re-ranking.",
        "Authored an extended 6-month price-history helper (generatePriceHistory) and detailed hardware specs in app.js.",
      ],
      challenges: [
        "Calibrating score weights so a single keyword match does not completely override severe over-budget penalties or workload mismatches.",
        "Keeping index.html and app.js synchronized as the interface evolved toward a streamlined single-file demo.",
      ],
      testingAndValidation: [
        "Verified scoring logic, DOM event bindings, catalog structure, and modal transitions through direct repository source inspection.",
        "Manual browser interaction supported out-of-the-box by opening index.html; automated unit tests are not yet present in the repository.",
      ],
      lessonsLearned: [
        "Transparent weighted heuristics are easy to debug, explain, and tune when weights are explicit rather than hidden.",
        "Maintaining a single canonical data source prevents divergence between standalone script files (app.js) and inline entry points (index.html).",
      ],
      currentLimitations: [
        "Catalog pricing, bank offers, and 'Sync Live Prices' updates are static/simulated client-side rather than fetched from live e-commerce APIs.",
        "No backend persistence for user wishlists, price alerts, or automated unit test suite.",
      ],
      futureImprovements: [
        "Consolidate catalog data into a single JSON/ES module consumed consistently across components.",
        "Integrate scheduled backend price ingestion or affiliate feeds with real historical price tracking.",
        "Add unit tests for the scoring function and edge-case query matching.",
      ],
    },
  },
  {
    slug: "focus-cannon",
    index: "04",
    name: "Focus Cannon",
    tagline: "AI-Assisted Academic Focus & Recovery Workspace.",
    category: "Productivity & Study Planning Application",
    status: "Functional Prototype / Active Iteration",
    statusTone: "iteration",
    accentTheme: "indigo-hud",
    summary:
      "A Next.js, TypeScript, and Tailwind CSS productivity workspace featuring a multi-mode focus timer, gamified XP/streak tracking, emergency 'SAVE ME' recovery planning, and optional Groq LLM + Supabase integration with full local fallback.",
    problemSummary:
      "Students juggling overlapping coursework and deadlines struggle both to start deep-work blocks and to recover when they fall behind. Focus Cannon combines a structured timer loop with tactical mission breakdowns and low-friction local execution.",
    technologies: [
      "Next.js 16 (App Router)",
      "React 19",
      "TypeScript",
      "Tailwind CSS v4",
      "Groq API (Llama 3.3 70B)",
      "Supabase",
      "Lucide Icons",
    ],
    repoUrl: "https://github.com/saisrikari8/focus-cannon",
    visualPlate: {
      src: "/media/projects/focus-cannon/visual.jpg",
      alt: "Orbital timer rings and focused beam visualization for Focus Cannon",
      caption: "Conceptual Focus Telemetry Plate",
    },
    honestyNote:
      "Verified directly from the GitHub repository. AI mission generation and weekly analytics work via Groq when an API key is provided and gracefully fall back to deterministic local plans otherwise. Distraction shield enforcement and Google Calendar sync are currently UI/state simulations.",
    highlights: [
      "8 App Router views: Dashboard, Focus, Missions, Calendar, Analytics, Achievements, Save Me & Settings",
      "Server-side /api/groq route with automatic local fallback when keys are absent",
      "Optional Supabase Auth & DB sync with seamless guest-mode persistence",
    ],
    caseStudy: {
      problemDefinition:
        "Generic Pomodoro timers lack academic context—courses, exam urgency, and recovery planning—while heavy SaaS tools require account setup before delivering value. Focus Cannon structures study blocks into XP-rewarded missions while remaining immediately usable in guest/local mode.",
      architecture: {
        overview:
          "Built on Next.js 16 App Router with a centralized React Context (AppContext) managing user profile stats, missions, calendar events, focus sessions, badges, and settings, flanked by optional Next.js API and Supabase integration layers.",
        layers: [
          {
            name: "App Router Workspace (8 Routes)",
            role: "Task-Oriented UI Modules",
            details:
              "Dedicated views for /dashboard, /focus, /missions, /calendar, /analytics, /achievements, /save-me, and /settings sharing a persistent sidebar/topbar shell.",
          },
          {
            name: "FocusEngine & AppContext",
            role: "Client State & Timer Loop",
            details:
              "Supports Pomodoro (configurable), Deep Work (45m), and Sprint (15m) intervals, calculating session XP via (minutes × 3 + distractionsBlocked × 5).",
          },
          {
            name: "Optional Groq AI Route (/api/groq)",
            role: "Planner & Insight Generation",
            details:
              "Server route calling llama-3.3-70b-versatile with JSON-mode output for missions and weekly reports, automatically degrading to local structured fallbacks if no API key or quota is available.",
          },
          {
            name: "Optional Supabase Client (lib/supabase.ts)",
            role: "Auth & Cloud Persistence",
            details:
              "Upserts user_profiles, missions, and focus_sessions when NEXT_PUBLIC_SUPABASE_URL and anon keys are configured; runs purely in local guest mode otherwise.",
          },
        ],
      },
      technicalDecisions: [
        {
          decision: "Graceful fallback architecture for both Groq AI and Supabase",
          rationale:
            "Ensures the application never crashes or blocks demonstration when environment secrets are absent, switching cleanly to deterministic local state.",
        },
        {
          decision: "Server-side /api/groq proxy route",
          rationale:
            "Keeps optional server GROQ_API_KEY credentials off the client bundle while supporting user-supplied keys in settings for experimentation.",
        },
        {
          decision: "Dedicated 'SAVE ME' emergency recovery workflow",
          rationale:
            "Addresses exam-cram panic directly by turning available hours into prioritized 45-minute sprint blocks rather than generic to-do lists.",
        },
      ],
      implementationDetails: [
        "Implemented multi-page Next.js 16 + React 19 + Tailwind CSS v4 interface with responsive desktop sidebar and mobile navigation.",
        "Built FocusEngine with three timer presets, active mission binding, completion summary, and simulated distraction-shield counter.",
        "Created lib/groq.ts and app/api/groq/route.ts supporting both mission planning ('missions') and performance summaries ('weekly_report').",
        "Configured Vercel deployment metadata (vercel.json) and TypeScript interfaces in lib/types.ts.",
      ],
      challenges: [
        "Maintaining responsive UI feedback and consistent XP/level progression across both guest state and asynchronous Supabase sync calls.",
        "Designing structured JSON prompts for Groq so AI-generated missions always conform to the client's Mission TypeScript interface.",
      ],
      testingAndValidation: [
        "Verified repository structure, Next.js App Router pages, Groq API route handler, fallback logic, and Supabase client wrappers via direct source inspection.",
        "No automated unit or end-to-end test suite is currently included in the repository.",
      ],
      lessonsLearned: [
        "Fallback-first integration design makes full-stack prototypes resilient and dramatically easier for reviewers to run locally.",
        "Distinguishing simulated UI mechanics from OS-level or OAuth integrations early keeps engineering documentation trustworthy.",
      ],
      currentLimitations: [
        "Distraction Shield enforcement and distraction counting are simulated within the web app rather than blocking OS applications or browser tabs.",
        "Google Calendar sync in /calendar is simulated in client state rather than backed by live Google OAuth tokens.",
        "Client state resets on refresh unless persisted via configured Supabase tables or added localStorage hydration.",
      ],
      futureImprovements: [
        "Add browser-extension companion or Web Notifications / Page Visibility API tracking for genuine tab-leave detection.",
        "Implement localStorage state persistence alongside authenticated Supabase Row-Level Security policies.",
        "Integrate real OAuth-backed Google Calendar event sync and automated Vitest/Playwright coverage.",
      ],
    },
  },
];

export function getProjectBySlug(slug: string): ProjectCaseStudy | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}
