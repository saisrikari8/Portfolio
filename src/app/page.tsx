import Link from "next/link";
import PortfolioExperienceShell from "@/components/PortfolioExperienceShell";
import { PROFILE } from "@/data/profile";
import { PROJECTS } from "@/data/projects";
import { FEATURED_PAPER, VERIFIED_CERTIFICATIONS } from "@/data/research";
import { EXPERIENCE_ENTRIES } from "@/data/experience";
import { TECHNICAL_UNIVERSE } from "@/data/universe";
import {
  BEHIND_TECH_ITEMS,
  BEHIND_THE_EXPERIENCE_META,
} from "@/data/behindExperience";

export default function HomePage() {
  return (
    <div className="relative min-h-screen w-full bg-[#F5EFE4]">
      <PortfolioExperienceShell />

      {/* Semantic Server-Rendered Portfolio Directory for SEO, Search Crawlers & Screen Readers */}
      <section aria-label="Portfolio Content Directory" className="sr-only">
        <h1>
          {PROFILE.name} — {PROFILE.positioning}
        </h1>
        <p>{PROFILE.academicTag}</p>
        <p>{PROFILE.heroStatement}</p>
        {PROFILE.aboutNarrative.map((p, idx) => (
          <p key={idx}>{p}</p>
        ))}

        <h2>Projects</h2>
        {PROJECTS.map((proj) => (
          <article key={proj.slug}>
            <h3>
              {proj.name} — {proj.tagline}
            </h3>
            <p>{proj.summary}</p>
            <p>Status: {proj.status}</p>
            <p>Technologies: {proj.technologies.join(", ")}</p>
            <Link href={`/projects/${proj.slug}`}>
              Read {proj.name} Case Study
            </Link>
          </article>
        ))}

        <h2>Research and Publications</h2>
        <article>
          <h3>{FEATURED_PAPER.title}</h3>
          <p>
            {FEATURED_PAPER.conference} — Paper ID: {FEATURED_PAPER.paperId}
          </p>
          <p>
            {FEATURED_PAPER.presentationDate} ·{" "}
            {FEATURED_PAPER.presentationTime} · {FEATURED_PAPER.session}
          </p>
          <p>Co-authors: {FEATURED_PAPER.coAuthors.join(", ")}</p>
          <Link href="/research">View Full Research Presentation</Link>
        </article>

        <h2>{BEHIND_THE_EXPERIENCE_META.title}</h2>
        <p>{BEHIND_THE_EXPERIENCE_META.subtitle}</p>
        <ul>
          {BEHIND_TECH_ITEMS.map((item) => (
            <li key={item.id}>
              {item.name} ({item.category}): {item.oneLineRole}
            </li>
          ))}
        </ul>

        <h2>Professional Experience, Education and Journey</h2>
        <ul>
          {EXPERIENCE_ENTRIES.map((exp) => (
            <li key={exp.id}>
              {exp.title} at {exp.organization} ({exp.period}) —{" "}
              {exp.description}
            </li>
          ))}
        </ul>

        <h2>Verified Certifications and Technical Skills</h2>
        <ul>
          {VERIFIED_CERTIFICATIONS.map((cert) => (
            <li key={cert.title}>
              {cert.title} — {cert.issuer}
            </li>
          ))}
        </ul>
        <ul>
          {TECHNICAL_UNIVERSE.flatMap((c) => c.nodes).map((n) => (
            <li key={n.name}>
              {n.name}: {n.practicalUsage}
            </li>
          ))}
        </ul>

        <h2>Contact and Links</h2>
        <a href={PROFILE.links.linkedin}>LinkedIn</a>
        <a href={PROFILE.links.github}>GitHub</a>
        <a href={PROFILE.links.email.href}>{PROFILE.links.email.value}</a>
        <Link href="/resume">Résumé</Link>
      </section>
    </div>
  );
}
