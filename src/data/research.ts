export const FEATURED_PAPER = {
  paperId: "ICSCNA_654",
  title:
    "Explainable Machine Learning for Student Attention-State Detection and Adaptive Study Prompting",
  conference:
    "International Conference on Smart Computing and Network Administration (ICSCNA 2026)",
  scheduleUrl: "https://icoscn.com/2026/presentation-schedule.html",
  presentationDate: "5 November 2026",
  presentationTime: "2:00–2:20 PM",
  session: "Session 5 – Parallel Session 6",
  status: "Scheduled Conference Presentation",
  verificationNote:
    "Verified on the official ICSCNA 2026 presentation schedule. Indexing status (such as IEEE Xplore, journal publication, or formal proceedings release) is not claimed until officially published and verified.",
  coAuthors: [
    "S. P. Siddique Ibrahim",
    "R. Jovitha",
    "I. Lahari",
    "V. Nikitha",
    "Sai Srikari Somavarapu",
    "Ishita Gusain",
  ],
  highlightAuthor: "Sai Srikari Somavarapu",
  sections: {
    abstract: {
      isPlaceholder: true,
      content:
        "[EDITABLE PLACEHOLDER — Insert the verbatim or approved abstract from the submitted ICSCNA_654 manuscript once finalized for public portfolio display.]",
    },
    researchProblem: {
      isPlaceholder: true,
      summary:
        "Digital and self-paced study environments often lack real-time visibility into learner engagement, while opaque machine learning detectors fail to explain why an attention shift was inferred.",
      placeholderPrompt:
        "[EDITABLE PLACEHOLDER — Add specific problem framing, target student context, and research questions from your manuscript.]",
    },
    methodology: {
      isPlaceholder: true,
      placeholderPrompt:
        "[EDITABLE PLACEHOLDER — Specify the dataset, feature pipeline, model family/families, and evaluation protocol directly from the paper. No model names or accuracy metrics are fabricated here.]",
    },
    xaiApproach: {
      isPlaceholder: true,
      pillarTitle: "Explainable Machine Learning Approach",
      description:
        "Focuses on transparent, interpretable attribution so attention-state classifications can be inspected and understood rather than treated as black-box labels.",
      placeholderPrompt:
        "[EDITABLE PLACEHOLDER — Specify the exact XAI technique(s) used (e.g., feature attribution / local or global explainability methods) as documented in the paper.]",
    },
    attentionStateDetection: {
      isPlaceholder: true,
      pillarTitle: "Student Attention-State Detection",
      description:
        "Models learner attention states to distinguish engaged focus from periods requiring supportive pedagogical re-engagement.",
      placeholderPrompt:
        "[EDITABLE PLACEHOLDER — Specify the input modalities, attention-state classes, and detection intervals defined in your study.]",
    },
    adaptiveStudyPrompting: {
      isPlaceholder: true,
      pillarTitle: "Adaptive Study Prompting",
      description:
        "Connects detected attention states and model explanations to timely, context-appropriate study prompts aimed at supporting focus.",
      placeholderPrompt:
        "[EDITABLE PLACEHOLDER — Describe the prompting triggers, prompt taxonomy, or adaptive feedback rules implemented in the paper.]",
    },
    experimentalSetup: {
      isPlaceholder: true,
      content:
        "[EDITABLE PLACEHOLDER — Document hardware/software environment, train/validation splits, baselines, and evaluation metrics from the paper.]",
    },
    findings: {
      isPlaceholder: true,
      content:
        "[EDITABLE PLACEHOLDER — Add verified quantitative metrics, ablation findings, and qualitative observations directly from the accepted paper. No accuracy numbers are invented.]",
    },
    myContribution: {
      isPlaceholder: true,
      content:
        "[EDITABLE PLACEHOLDER — Describe your specific contributions across problem formulation, feature engineering, modeling, explainability analysis, adaptive prompting logic, or manuscript authoring.]",
    },
    paperDocumentLink: {
      isPlaceholder: true,
      label: "[EDITABLE PLACEHOLDER — Link to Preprint / Author PDF / DOI when available]",
      url: "",
    },
  },
} as const;

export const VERIFIED_CERTIFICATIONS = [
  {
    category: "Cloud & AI Certification",
    title: "AWS Educate Introduction to Generative AI — Training Badge",
    issuer: "AWS Educate",
    description:
      "Foundational credential covering core principles and concepts in Generative AI.",
  },
  {
    category: "Technical Computing",
    title: "MATLAB Onramp",
    issuer: "MathWorks",
    description:
      "Hands-on credential in MATLAB arrays, scripting, visualization, and numerical computation.",
  },
  {
    category: "Participation & Recognition",
    title: "Google Gemini QuizOff 2026 (CampusCrew 100K Special)",
    issuer: "CampusCrew",
    description:
      "Certificate of participation in the CampusCrew 100K Special distribution event.",
  },
] as const;

export const ADDITIONAL_ACADEMIC_SLOTS = [
  {
    category: "Future Publications",
    title: "[EDITABLE PLACEHOLDER — Upcoming Manuscript / Technical Report]",
    description:
      "Reserved for future conference papers, preprints, or independent technical research.",
  },
  {
    category: "Technical Presentations",
    title: "[EDITABLE PLACEHOLDER — Workshops / Seminars / Talks]",
    description:
      "Space for conference slide decks, university workshops, or engineering demo talks.",
  },
] as const;
