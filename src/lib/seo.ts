import { PROFILE, SITE_URL } from "@/data/profile";
import { PROJECTS, ProjectCaseStudy } from "@/data/projects";
import { FEATURED_PAPER } from "@/data/research";

export function getPersonJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": `${SITE_URL}/#person`,
    name: PROFILE.name,
    url: SITE_URL,
    image: `${SITE_URL}${PROFILE.avatar.src}`,
    email: PROFILE.links.email.value,
    jobTitle: PROFILE.positioning,
    description: PROFILE.heroStatement,
    homeLocation: {
      "@type": "Place",
      name: PROFILE.location,
    },
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: PROFILE.education.institution,
    },
    sameAs: [PROFILE.links.linkedin, PROFILE.links.github],
    knowsAbout: [
      "Software Engineering",
      "Product Development",
      "Data Structures and Algorithms",
      "PostgreSQL",
      "Python",
      "R",
      "TypeScript",
      "Next.js",
      "React",
      "Explainable Machine Learning",
    ],
  };
}

export function getProfilePageJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    dateCreated: "2026-12-12T00:00:00+05:30",
    dateModified: "2026-12-13T00:00:00+05:30",
    mainEntity: {
      "@id": `${SITE_URL}/#person`,
    },
    url: SITE_URL,
    name: `${PROFILE.name} — ${PROFILE.conceptName}`,
  };
}

export function getWebsiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: `${PROFILE.name} — ${PROFILE.conceptName}`,
    url: SITE_URL,
    description: PROFILE.heroStatement,
    author: {
      "@id": `${SITE_URL}/#person`,
    },
    mainEntity: PROJECTS.map((project) => ({
      "@type": "CreativeWork",
      name: project.name,
      url: `${SITE_URL}/projects/${project.slug}`,
      description: project.summary,
    })),
  };
}

export function getProjectJsonLd(project: ProjectCaseStudy) {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: project.name,
    description: project.summary,
    applicationCategory: project.category,
    url: `${SITE_URL}/projects/${project.slug}`,
    codeRepository: project.repoUrl,
    sameAs: project.liveUrl ? [project.liveUrl] : undefined,
    author: {
      "@type": "Person",
      name: PROFILE.name,
      url: SITE_URL,
    },
    keywords: project.technologies.join(", "),
  };
}

export function getResearchJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "ScholarlyArticle",
    headline: FEATURED_PAPER.title,
    identifier: FEATURED_PAPER.paperId,
    name: FEATURED_PAPER.title,
    url: `${SITE_URL}/research`,
    isPartOf: {
      "@type": "Event",
      name: FEATURED_PAPER.conference,
      startDate: "2026-11-05T14:00:00+05:30",
      endDate: "2026-11-05T14:20:00+05:30",
      url: FEATURED_PAPER.scheduleUrl,
    },
    author: FEATURED_PAPER.coAuthors.map((author) => ({
      "@type": "Person",
      name: author,
    })),
  };
}
