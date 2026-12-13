import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ExternalLink, FileDown, Mail, MapPin } from "lucide-react";
import { PROFILE } from "@/data/profile";
import { PROJECTS } from "@/data/projects";
import { FEATURED_PAPER, VERIFIED_CERTIFICATIONS } from "@/data/research";
import { TECHNICAL_UNIVERSE } from "@/data/universe";
import { EXPERIENCE_ENTRIES } from "@/data/experience";
import PrintResumeButton from "@/components/resume/PrintResumeButton";
import OrbitalBackground from "@/components/visuals/OrbitalBackground";
import ParticleField from "@/components/visuals/ParticleField";

export const metadata: Metadata = {
  title: "Résumé",
  description: `Curriculum Vitae and engineering summary for ${PROFILE.name} (${PROFILE.positioning}).`,
  alternates: {
    canonical: "/resume",
  },
};

export default function ResumePage() {
  const experienceItems = EXPERIENCE_ENTRIES.filter(
    (e) =>
      ["Internships", "Leadership", "Engineering"].includes(e.category) &&
      !e.id.startsWith("exp-veltrix") &&
      !e.id.startsWith("exp-rent-share") &&
      !e.id.startsWith("exp-oss")
  );

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#F5EFE4] pt-24 pb-24 print:bg-white print:pt-4">
      <div className="no-print">
        <OrbitalBackground variant="identity" />
        <ParticleField density="subtle" />
      </div>

      <div className="relative z-10 mx-auto max-w-4xl px-5 sm:px-8">
        <div className="no-print mb-8 flex flex-wrap items-center justify-between gap-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-[#4A524C] hover:text-[#C65D3B]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Return to Campus</span>
          </Link>

          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2 border border-dashed border-[#8B6240]/40 bg-[#EFE7D8] px-4 py-2 font-mono text-[11px] text-[#4A524C]">
              <FileDown className="h-3.5 w-3.5 text-[#C65D3B]" />
              <span>Optional Static PDF: [UPLOAD /public/resume.pdf]</span>
            </span>
            <PrintResumeButton />
          </div>
        </div>

        {/* Structured CV Sheet */}
        <article className="campus-sheet architectural-corner p-7 sm:p-12 print:border-0 print:bg-white print:p-0 print:shadow-none">
          <header className="flex flex-col gap-5 border-b border-[#1F2421]/15 pb-6 sm:flex-row sm:items-center sm:justify-between print:border-slate-300">
            <div>
              <h1 className="font-display text-3xl font-bold tracking-tight text-[#1F2421] sm:text-4xl">
                {PROFILE.name}
              </h1>
              <p className="mt-1 font-mono text-xs uppercase tracking-[0.16em] text-[#2E4F3E]">
                {PROFILE.positioning}
              </p>
              <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-xs text-[#4A524C]">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-[#C65D3B]" />
                  {PROFILE.location}
                </span>
                <a
                  href={PROFILE.links.email.href}
                  className="inline-flex items-center gap-1.5 hover:text-[#C65D3B]"
                >
                  <Mail className="h-3.5 w-3.5 text-[#C65D3B]" />
                  {PROFILE.links.email.value}
                </a>
                <a
                  href={PROFILE.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-[#C65D3B]"
                >
                  LinkedIn <ExternalLink className="h-3 w-3" />
                </a>
                <a
                  href={PROFILE.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-[#C65D3B]"
                >
                  GitHub (github.com/saisrikari8) <ExternalLink className="h-3 w-3" />
                </a>
              </div>
            </div>

            <div className="shrink-0 self-start overflow-hidden border border-[#8B6240]/35 bg-[#EFE7D8] p-1 print:border-slate-300">
              <Image
                src={PROFILE.avatar.src}
                alt={PROFILE.avatar.alt}
                width={84}
                height={96}
                className="h-24 w-20 object-cover object-top"
              />
            </div>
          </header>

          {/* Education */}
          <section className="mt-7 border-b border-[#1F2421]/10 pb-6 print:border-slate-200">
            <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#C65D3B]">
              Education
            </h2>
            <div className="mt-3 text-sm">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <p className="font-semibold text-[#1F2421]">
                  {PROFILE.education.institution}
                </p>
                <span className="font-mono text-xs text-[#2E4F3E]">
                  {PROFILE.education.duration}
                </span>
              </div>
              <p className="text-[#4A524C]">{PROFILE.education.degree}</p>
            </div>
          </section>

          {/* Experience & Leadership */}
          <section className="mt-7 border-b border-[#1F2421]/10 pb-6 print:border-slate-200">
            <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#C65D3B]">
              Internships, Open Source &amp; Technical Chapters
            </h2>
            <div className="mt-4 space-y-4">
              {experienceItems.map((item) => (
                <div key={item.id} className="space-y-1">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-sm font-semibold text-[#1F2421]">
                      {item.title} —{" "}
                      <span className="text-[#2E4F3E]">{item.organization}</span>
                    </h3>
                    <span className="font-mono text-[11px] text-[#6B655B]">
                      {item.period}
                    </span>
                  </div>
                  <p className="text-xs leading-relaxed text-[#4A524C]">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Selected Projects */}
          <section className="mt-7 border-b border-[#1F2421]/10 pb-6 print:border-slate-200">
            <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#C65D3B]">
              Engineering Projects
            </h2>
            <div className="mt-4 space-y-5">
              {PROJECTS.map((project) => (
                <div key={project.slug} className="space-y-1">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-base font-semibold text-[#1F2421]">
                      {project.name}
                    </h3>
                    <span className="font-mono text-[11px] text-[#2E4F3E]">
                      {project.status}
                    </span>
                  </div>
                  <p className="text-xs leading-relaxed text-[#4A524C]">
                    {project.summary}
                  </p>
                  <p className="font-mono text-[11px] text-[#6B655B]">
                    Stack: {project.technologies.join(" · ")}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Research */}
          <section className="mt-7 border-b border-[#1F2421]/10 pb-6 print:border-slate-200">
            <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#2E4F3E]">
              Research &amp; Conference Presentations
            </h2>
            <div className="mt-3 space-y-1.5 text-sm">
              <p className="font-semibold text-[#1F2421]">
                {FEATURED_PAPER.title}
              </p>
              <p className="text-xs font-medium text-[#2E4F3E]">
                {FEATURED_PAPER.conference} · Paper ID: {FEATURED_PAPER.paperId}
              </p>
              <p className="text-xs text-[#4A524C]">
                Scheduled: {FEATURED_PAPER.presentationDate},{" "}
                {FEATURED_PAPER.presentationTime} ({FEATURED_PAPER.session})
              </p>
              <p className="text-xs text-[#4A524C]">
                Co-authors: {FEATURED_PAPER.coAuthors.join(", ")}
              </p>
            </div>
          </section>

          {/* Certifications & Technical Stack */}
          <section className="mt-7 grid gap-6 sm:grid-cols-2">
            <div>
              <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#C65D3B]">
                Certifications
              </h2>
              <ul className="mt-3 space-y-2 text-xs text-[#4A524C]">
                {VERIFIED_CERTIFICATIONS.map((c) => (
                  <li key={c.title}>
                    <span className="font-semibold text-[#1F2421]">
                      {c.title}
                    </span>{" "}
                    ({c.issuer})
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#C65D3B]">
                Engineering Universe
              </h2>
              <div className="mt-3 space-y-2">
                {TECHNICAL_UNIVERSE.map((cat) => (
                  <div key={cat.id} className="text-xs">
                    <span className="font-semibold text-[#1F2421]">
                      {cat.title}:{" "}
                    </span>
                    <span className="text-[#4A524C]">
                      {cat.nodes.map((n) => n.name).join(", ")}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </article>
      </div>
    </div>
  );
}
