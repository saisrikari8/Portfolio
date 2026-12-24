import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  Github,
  Layers,
  ShieldCheck,
} from "lucide-react";
import { PROJECTS, getProjectBySlug } from "@/data/projects";
import { PROFILE } from "@/data/profile";
import JsonLd from "@/components/ui/JsonLd";
import { getProjectJsonLd } from "@/lib/seo";
import OrbitalBackground from "@/components/visuals/OrbitalBackground";
import ParticleField from "@/components/visuals/ParticleField";
import ChapterLabel from "@/components/ui/ChapterLabel";
import GlowDivider from "@/components/ui/GlowDivider";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return PROJECTS.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return {};

  return {
    title: `${project.name} — Case Study`,
    description: `${project.name} (${project.status}): ${project.summary}`,
    alternates: {
      canonical: `/projects/${project.slug}`,
    },
    openGraph: {
      title: `${project.name} — Engineering Case Study | ${PROFILE.name}`,
      description: project.summary,
      url: `/projects/${project.slug}`,
    },
  };
}

export default async function ProjectCaseStudyPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const currentIdx = PROJECTS.findIndex((p) => p.slug === project.slug);
  const nextProject = PROJECTS[(currentIdx + 1) % PROJECTS.length];

  return (
    <article className="relative min-h-screen overflow-hidden bg-[#F5EFE4] pt-24 pb-24">
      <JsonLd data={getProjectJsonLd(project)} />
      <OrbitalBackground variant="creations" />
      <ParticleField density="balanced" />

      <div className="relative z-10 mx-auto max-w-5xl px-5 sm:px-8">
        {/* Back Breadcrumb */}
        <div className="mb-8">
          <Link
            href="/?building=tech-projects"
            className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-[#4A524C] transition-colors hover:text-[#C65D3B]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Return to Tech &amp; Projects Hall</span>
          </Link>
        </div>

        {/* Hero Banner */}
        <header className="campus-sheet architectural-corner p-7 sm:p-11">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <ChapterLabel
              index={project.index}
              chapter="INNOVATION CENTRE · CASE STUDY"
              sublabel={project.category}
            />
            <span className="border border-[#2E4F3E]/35 bg-[#2E4F3E]/10 px-3 py-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#2E4F3E]">
              {project.status}
            </span>
          </div>

          <h1 className="mt-5 font-display text-4xl font-bold tracking-[-0.02em] text-[#1F2421] sm:text-6xl">
            {project.name}
          </h1>
          <p className="mt-2 font-mono text-xs uppercase tracking-[0.18em] text-[#C65D3B]">
            {project.tagline}
          </p>

          <p className="mt-6 max-w-3xl text-base leading-relaxed text-[#4A524C] sm:text-lg">
            {project.summary}
          </p>

          <ul className="mt-6 flex flex-wrap gap-2">
            {project.technologies.map((tech) => (
              <li
                key={tech}
                className="border border-[#8B6240]/25 bg-[#EFE7D8] px-3 py-1 font-mono text-[11px] text-[#1F2421]"
              >
                {tech}
              </li>
            ))}
          </ul>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#C65D3B] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#FAF6EE] transition-colors hover:bg-[#2E4F3E]"
              >
                <Github className="h-4 w-4" />
                <span>Inspect Repository</span>
              </a>
            )}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-[#2E4F3E]/40 bg-[#FAF6EE] px-5 py-2.5 font-mono text-xs uppercase tracking-[0.12em] text-[#2E4F3E] transition-colors hover:bg-[#2E4F3E] hover:text-[#FAF6EE]"
              >
                <span>Open Live Prototype</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            )}
          </div>
        </header>

        {/* Verification / Honesty Callout */}
        <aside className="mt-8 border border-[#8B6240]/30 bg-[#EFE7D8] p-5 text-sm leading-relaxed text-[#4A524C]">
          <div className="flex items-start gap-3">
            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-[#C65D3B]" />
            <div>
              <strong className="font-mono text-xs uppercase tracking-[0.14em] text-[#C65D3B]">
                Verification &amp; Scope Note
              </strong>
              <p className="mt-1 text-xs sm:text-sm">{project.honestyNote}</p>
            </div>
          </div>
        </aside>

        {/* Engineering Case Study Body */}
        <div className="mt-14 space-y-14">
          <section aria-labelledby="problem-heading" className="space-y-4">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#C65D3B]">
              01 / Problem Definition
            </p>
            <h2
              id="problem-heading"
              className="font-display text-2xl font-bold text-[#1F2421]"
            >
              Why This System Exists
            </h2>
            <p className="border-l-2 border-[#C65D3B] pl-5 text-sm leading-relaxed text-[#4A524C] sm:text-base">
              {project.caseStudy.problemDefinition}
            </p>
          </section>

          <GlowDivider />

          <section aria-labelledby="architecture-heading" className="space-y-6">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#2E4F3E]">
                02 / System Architecture
              </p>
              <h2
                id="architecture-heading"
                className="mt-1 font-display text-2xl font-bold text-[#1F2421]"
              >
                Structural Layers &amp; Responsibilities
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#4A524C] sm:text-base">
                {project.caseStudy.architecture.overview}
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {project.caseStudy.architecture.layers.map((layer) => (
                <div
                  key={layer.name}
                  className="campus-sheet architectural-corner p-5"
                >
                  <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#C65D3B]">
                    <Layers className="h-3.5 w-3.5" />
                    <span>{layer.name}</span>
                  </div>
                  <h3 className="mt-2 font-display text-base font-bold text-[#1F2421]">
                    {layer.role}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#4A524C] sm:text-sm">
                    {layer.details}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <GlowDivider />

          <section aria-labelledby="decisions-heading" className="space-y-5">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#C65D3B]">
                03 / Technical Decisions
              </p>
              <h2
                id="decisions-heading"
                className="mt-1 font-display text-2xl font-bold text-[#1F2421]"
              >
                Trade-Offs &amp; Design Rationale
              </h2>
            </div>

            <div className="space-y-4">
              {project.caseStudy.technicalDecisions.map((item) => (
                <div
                  key={item.decision}
                  className="campus-sheet border-l-2 border-l-[#2E4F3E] p-5"
                >
                  <h3 className="font-display text-base font-bold text-[#1F2421]">
                    {item.decision}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#4A524C] sm:text-sm">
                    {item.rationale}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <div className="grid gap-6 md:grid-cols-2">
            <section
              aria-labelledby="implementation-heading"
              className="campus-sheet architectural-corner p-6"
            >
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#2E4F3E]">
                04 / Implementation
              </p>
              <h2
                id="implementation-heading"
                className="mt-1 font-display text-xl font-bold text-[#1F2421]"
              >
                Verified Build Details
              </h2>
              <ul className="mt-4 space-y-3">
                {project.caseStudy.implementationDetails.map((detail) => (
                  <li
                    key={detail}
                    className="flex items-start gap-2.5 text-xs leading-relaxed text-[#4A524C] sm:text-sm"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#2E4F3E]" />
                    <span>{detail}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section
              aria-labelledby="challenges-heading"
              className="campus-sheet architectural-corner p-6"
            >
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#C65D3B]">
                05 / Engineering Challenges
              </p>
              <h2
                id="challenges-heading"
                className="mt-1 font-display text-xl font-bold text-[#1F2421]"
              >
                Constraints Encountered
              </h2>
              <ul className="mt-4 space-y-3">
                {project.caseStudy.challenges.map((challenge) => (
                  <li
                    key={challenge}
                    className="flex items-start gap-2.5 text-xs leading-relaxed text-[#4A524C] sm:text-sm"
                  >
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rotate-45 bg-[#C65D3B]" />
                    <span>{challenge}</span>
                  </li>
                ))}
              </ul>
            </section>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <section
              aria-labelledby="testing-heading"
              className="campus-sheet architectural-corner p-6"
            >
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#2E4F3E]">
                06 / Testing &amp; Validation
              </p>
              <h2
                id="testing-heading"
                className="mt-1 font-display text-xl font-bold text-[#1F2421]"
              >
                Current Verification Coverage
              </h2>
              <ul className="mt-4 space-y-3">
                {project.caseStudy.testingAndValidation.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-xs leading-relaxed text-[#4A524C] sm:text-sm"
                  >
                    <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#2E4F3E]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section
              aria-labelledby="lessons-heading"
              className="campus-sheet architectural-corner p-6"
            >
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#C65D3B]">
                07 / Lessons Learned
              </p>
              <h2
                id="lessons-heading"
                className="mt-1 font-display text-xl font-bold text-[#1F2421]"
              >
                Engineering Takeaways
              </h2>
              <ul className="mt-4 space-y-3">
                {project.caseStudy.lessonsLearned.map((lesson) => (
                  <li
                    key={lesson}
                    className="flex items-start gap-2.5 text-xs leading-relaxed text-[#4A524C] sm:text-sm"
                  >
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rotate-45 bg-[#2E4F3E]" />
                    <span>{lesson}</span>
                  </li>
                ))}
              </ul>
            </section>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <section
              aria-labelledby="limitations-heading"
              className="campus-stone-card p-6"
            >
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#8B6240]">
                08 / Current Limitations
              </p>
              <h2
                id="limitations-heading"
                className="mt-1 font-display text-xl font-bold text-[#1F2421]"
              >
                What Is Not Finished Yet
              </h2>
              <ul className="mt-4 space-y-2.5">
                {project.caseStudy.currentLimitations.map((limitation) => (
                  <li
                    key={limitation}
                    className="flex items-start gap-2.5 text-xs leading-relaxed text-[#4A524C] sm:text-sm"
                  >
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rotate-45 bg-[#8B6240]" />
                    <span>{limitation}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section
              aria-labelledby="future-heading"
              className="campus-sheet border-l-2 border-l-[#C65D3B] p-6"
            >
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#C65D3B]">
                09 / Future Improvements
              </p>
              <h2
                id="future-heading"
                className="mt-1 font-display text-xl font-bold text-[#1F2421]"
              >
                Next Engineering Roadmap
              </h2>
              <ul className="mt-4 space-y-2.5">
                {project.caseStudy.futureImprovements.map((step) => (
                  <li
                    key={step}
                    className="flex items-start gap-2.5 text-xs leading-relaxed text-[#4A524C] sm:text-sm"
                  >
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rotate-45 bg-[#C65D3B]" />
                    <span>{step}</span>
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </div>

        <GlowDivider className="mt-16 mb-8" />
        <nav
          aria-label="Case study pagination"
          className="flex flex-wrap items-center justify-between gap-4"
        >
          <Link
            href="/?building=tech-projects"
            className="font-mono text-xs uppercase tracking-[0.16em] text-[#4A524C] hover:text-[#C65D3B]"
          >
            Return to Tech &amp; Projects Hall
          </Link>

          <Link
            href={`/projects/${nextProject.slug}`}
            className="inline-flex items-center gap-3 border border-[#1F2421]/20 bg-[#FAF6EE] px-5 py-3 text-sm font-medium text-[#1F2421] transition-colors hover:border-[#C65D3B]"
          >
            <span className="font-mono text-xs text-[#C65D3B]">
              Next ({nextProject.index}):
            </span>
            <span>{nextProject.name}</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </nav>
      </div>
    </article>
  );
}
