"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  BookOpen,
  Briefcase,
  Calendar,
  Compass,
  ExternalLink,
  FileDown,
  Github,
  GraduationCap,
  Info,
  Layers,
  Linkedin,
  Mail,
  MapPin,
  ShieldAlert,
  Users,
} from "lucide-react";
import { PROFILE } from "@/data/profile";
import { PROJECTS, ProjectSlug } from "@/data/projects";
import { FEATURED_PAPER, VERIFIED_CERTIFICATIONS } from "@/data/research";
import { EXPERIENCE_ENTRIES } from "@/data/experience";
import { TECHNICAL_UNIVERSE } from "@/data/universe";
import {
  BEHIND_CATEGORIES,
  BEHIND_TECH_ITEMS,
  BEHIND_THE_EXPERIENCE_META,
  BehindTechCategory,
  PORTFOLIO_ARCHITECTURE_TREE,
} from "@/data/behindExperience";
import { useExperience } from "@/components/motion/ExperienceContext";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import TechBrandLogo from "@/components/ui/TechBrandLogo";
import MagneticButton from "@/components/ui/MagneticButton";
import ContactForm from "@/components/contact/ContactForm";

export default function RecruiterPortfolioView() {
  const { enterExploreMode } = useExperience();
  const reducedMotion = usePrefersReducedMotion();

  // Showcase ONE project at a time (starting with VELTRIX)
  const [selectedProjectSlug, setSelectedProjectSlug] =
    useState<ProjectSlug>("veltrix");
  const activeProject =
    PROJECTS.find((p) => p.slug === selectedProjectSlug) ?? PROJECTS[0];

  // Behind the Experience category filter
  const [activeTechCat, setActiveTechCat] = useState<BehindTechCategory | "All">(
    "All"
  );
  const filteredBehindItems =
    activeTechCat === "All"
      ? BEHIND_TECH_ITEMS
      : BEHIND_TECH_ITEMS.filter((item) => item.category === activeTechCat);

  const experienceRecords = EXPERIENCE_ENTRIES.filter((e) =>
    ["Internships", "Leadership"].includes(e.category) ||
    e.id === "exp-gssoc"
  );

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#F5EFE4] pt-20 pb-20 text-[#1F2421]">
      {/* ===================================================================== */}
      {/* SECTION 1 — HERO                                                      */}
      {/* ===================================================================== */}
      <section className="mx-auto max-w-6xl px-5 pt-10 pb-16 sm:px-8 lg:pt-14">
        <div className="grid items-center gap-10 border border-[#8B6240]/25 bg-[#FAF6EE] p-7 sm:p-11 lg:grid-cols-[1.55fr_0.85fr]">
          <div className="space-y-5">
            <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-[#C65D3B]">
              <span>Recruiter Mode</span>
              <span className="text-[#8B6240]/45">·</span>
              <span className="text-[#2E4F3E]">{PROFILE.conceptName}</span>
            </div>

            <div>
              <h1 className="font-display text-4xl font-bold tracking-tight text-[#1F2421] sm:text-5xl">
                {PROFILE.name}
              </h1>
              <p className="mt-2 font-sans text-lg font-medium text-[#2E4F3E]">
                Computer Science Engineering Student ·{" "}
                {PROFILE.education.institution}
              </p>
            </div>

            <p className="max-w-2xl text-base leading-relaxed text-[#4A524C]">
              {PROFILE.heroStatement} Focused on software development, data
              structures &amp; algorithms, structured data systems, and applied
              machine learning research.
            </p>

            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <MagneticButton>
                <a
                  href="#recruiter-projects"
                  className="inline-flex items-center gap-2 bg-[#2E4F3E] px-5 py-3 font-mono text-xs uppercase tracking-[0.15em] text-[#FAF6EE] transition-colors hover:bg-[#C65D3B]"
                >
                  <span>View Projects</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </a>
              </MagneticButton>

              <a
                href="#recruiter-research"
                className="inline-flex items-center gap-2 border border-[#8B6240]/40 bg-[#F5EFE4] px-4 py-3 font-mono text-xs uppercase tracking-[0.14em] text-[#1F2421] hover:border-[#C65D3B]"
              >
                <BookOpen className="h-3.5 w-3.5 text-[#2E4F3E]" />
                <span>View Research</span>
              </a>

              <Link
                href="/resume"
                className="inline-flex items-center gap-2 border border-[#C65D3B]/45 bg-[#C65D3B]/10 px-4 py-3 font-mono text-xs uppercase tracking-[0.14em] text-[#C65D3B] hover:bg-[#C65D3B] hover:text-[#FAF6EE]"
              >
                <FileDown className="h-3.5 w-3.5" />
                <span>Download Résumé</span>
              </Link>
            </div>

            <div className="flex flex-wrap items-center gap-4 border-t border-[#8B6240]/15 pt-4 text-xs">
              <a
                href="https://linkedin.com/in/sai-srikari-s-577a41398/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-medium text-[#1F2421] hover:text-[#C65D3B]"
              >
                <Linkedin className="h-4 w-4 text-[#2E4F3E]" />
                <span>LinkedIn</span>
                <ExternalLink className="h-3 w-3 opacity-60" />
              </a>

              <a
                href="https://github.com/saisrikari8"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-medium text-[#1F2421] hover:text-[#C65D3B]"
              >
                <Github className="h-4 w-4 text-[#2E4F3E]" />
                <span>GitHub (@saisrikari8)</span>
                <ExternalLink className="h-3 w-3 opacity-60" />
              </a>

              <button
                type="button"
                onClick={() => enterExploreMode(null)}
                className="ml-auto inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[#C65D3B] hover:underline"
              >
                <Compass className="h-3.5 w-3.5" />
                <span>Explore 3D Campus</span>
              </button>
            </div>
          </div>

          <div className="flex flex-col items-center lg:items-end">
            <div className="relative overflow-hidden border border-[#8B6240]/35 bg-[#EFE7D8] p-2">
              <Image
                src={PROFILE.avatar.src}
                alt={PROFILE.avatar.alt}
                width={320}
                height={368}
                unoptimized
                priority
                className="h-72 w-60 object-cover object-top sm:h-80 sm:w-64"
              />
              <div className="mt-2 flex items-center justify-between px-1 font-mono text-[10px] text-[#4A524C]">
                <span className="inline-flex items-center gap-1">
                  <MapPin className="h-3 w-3 text-[#C65D3B]" />
                  {PROFILE.location}
                </span>
                <span>{PROFILE.education.duration}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* SECTION 2 — ABOUT ME                                                  */}
      {/* ===================================================================== */}
      <section
        id="recruiter-about"
        className="mx-auto max-w-6xl scroll-mt-24 px-5 py-12 sm:px-8"
      >
        <div className="mb-7 border-b border-[#8B6240]/20 pb-3">
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#C65D3B]">
            01 · Identity &amp; Direction
          </p>
          <h2 className="mt-1 font-display text-3xl font-bold text-[#1F2421]">
            About Me
          </h2>
        </div>

        <div className="grid gap-8 lg:grid-cols-[1.2fr_1fr]">
          <div className="space-y-4 text-sm leading-relaxed text-[#4A524C] sm:text-base">
            {PROFILE.aboutNarrative.map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
            {PROFILE.interests.map((interest) => (
              <div
                key={interest.title}
                className="border border-[#8B6240]/20 bg-[#FAF6EE] p-4"
              >
                <h3 className="font-display text-sm font-semibold text-[#1F2421]">
                  {interest.title}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#4A524C]">
                  {interest.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* SECTION 3 — TECHNICAL SKILLS                                          */}
      {/* ===================================================================== */}
      <section
        id="recruiter-skills"
        className="mx-auto max-w-6xl scroll-mt-24 px-5 py-12 sm:px-8"
      >
        <div className="mb-7 border-b border-[#8B6240]/20 pb-3">
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#2E4F3E]">
            02 · Engineering Capabilities
          </p>
          <h2 className="mt-1 font-display text-3xl font-bold text-[#1F2421]">
            Technical Skills
          </h2>
          <p className="mt-1 text-sm text-[#4A524C]">
            Verified languages, frameworks, databases, and tools demonstrated
            across repositories, coursework, and research. No invented proficiency
            bars.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {TECHNICAL_UNIVERSE.map((cat) => (
            <div
              key={cat.id}
              className="border border-[#8B6240]/20 bg-[#FAF6EE] p-5"
            >
              <h3 className="font-display text-base font-semibold text-[#1F2421]">
                {cat.title}
              </h3>
              <p className="mt-0.5 text-xs text-[#6B655B]">{cat.tagline}</p>

              <div className="mt-4 space-y-2.5">
                {cat.nodes.map((node) => (
                  <div
                    key={node.name}
                    className="border-l-2 border-[#C65D3B]/60 pl-3"
                  >
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-sm font-semibold text-[#1F2421]">
                        {node.name}
                      </span>
                      {node.projects.map((p) => (
                        <Link
                          key={p.slug}
                          href={`/projects/${p.slug}`}
                          className="border border-[#8B6240]/25 bg-[#F5EFE4] px-1.5 py-0.5 font-mono text-[9px] uppercase text-[#2E4F3E] hover:border-[#C65D3B]"
                        >
                          {p.label}
                        </Link>
                      ))}
                    </div>
                    <p className="mt-0.5 text-xs text-[#4A524C]">
                      {node.practicalUsage}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ===================================================================== */}
      {/* SECTION 4 — SELECTED PROJECTS (One Focused Project at a Time)         */}
      {/* ===================================================================== */}
      <section
        id="recruiter-projects"
        className="mx-auto max-w-6xl scroll-mt-24 px-5 py-12 sm:px-8"
      >
        <div className="mb-7 flex flex-wrap items-end justify-between gap-4 border-b border-[#8B6240]/20 pb-3">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#C65D3B]">
              03 · Selected Builds
            </p>
            <h2 className="mt-1 font-display text-3xl font-bold text-[#1F2421]">
              Projects
            </h2>
          </div>

          {/* Interactive Single-Project Selector */}
          <div className="flex flex-wrap gap-1.5">
            {PROJECTS.map((proj) => {
              const active = proj.slug === activeProject.slug;
              return (
                <button
                  key={proj.slug}
                  type="button"
                  onClick={() => setSelectedProjectSlug(proj.slug)}
                  className={`border px-3 py-1.5 font-mono text-xs uppercase tracking-[0.12em] transition-colors ${
                    active
                      ? "border-[#2E4F3E] bg-[#2E4F3E] text-[#FAF6EE]"
                      : "border-[#8B6240]/30 bg-[#FAF6EE] text-[#1F2421] hover:border-[#C65D3B]"
                  }`}
                >
                  {proj.index} {proj.name}
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Selected Project Showcase */}
        <motion.article
          key={activeProject.slug}
          initial={reducedMotion ? undefined : { opacity: 0, y: 8 }}
          animate={reducedMotion ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 0.28, ease: "easeOut" }}
          className="border border-[#8B6240]/25 bg-[#FAF6EE] p-6 sm:p-8"
        >
          <div className="grid gap-8 lg:grid-cols-[0.95fr_1.25fr]">
            <div className="space-y-4">
              <div className="overflow-hidden border border-[#8B6240]/25 bg-[#1F2421]">
                <Image
                  src={activeProject.visualPlate.src}
                  alt={activeProject.visualPlate.alt}
                  width={720}
                  height={460}
                  unoptimized
                  className="h-56 w-full object-cover sm:h-64"
                />
                <div className="flex items-center justify-between border-t border-white/10 px-3.5 py-2 font-mono text-[10px] text-[#EFE7D8]">
                  <span>{activeProject.visualPlate.caption}</span>
                  <span className="text-[#D97736]">{activeProject.status}</span>
                </div>
              </div>

              <div className="border border-dashed border-[#8B6240]/45 bg-[#EFE7D8]/75 p-4 text-xs leading-relaxed text-[#4A524C]">
                <span className="mb-1 flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#C65D3B]">
                  <ShieldAlert className="h-3.5 w-3.5" />
                  Status &amp; Scope Disclosure
                </span>
                {activeProject.honestyNote}
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#2E4F3E]">
                  Project {activeProject.index} · {activeProject.category}
                </p>
                <h3 className="mt-1 font-display text-3xl font-bold text-[#1F2421]">
                  {activeProject.name}
                </h3>
                <p className="text-sm font-medium italic text-[#C65D3B]">
                  {activeProject.tagline}
                </p>
              </div>

              <p className="text-sm leading-relaxed text-[#4A524C]">
                {activeProject.summary}
              </p>

              <div className="grid gap-3 sm:grid-cols-2">
                <div className="border-l-2 border-[#C65D3B] bg-[#F5EFE4] p-3.5 text-xs">
                  <span className="block font-mono text-[10px] uppercase tracking-[0.14em] text-[#C65D3B]">
                    Problem Statement
                  </span>
                  <p className="mt-1 leading-relaxed text-[#1F2421]">
                    {activeProject.problemSummary}
                  </p>
                </div>

                <div className="border-l-2 border-[#2E4F3E] bg-[#F5EFE4] p-3.5 text-xs">
                  <span className="block font-mono text-[10px] uppercase tracking-[0.14em] text-[#2E4F3E]">
                    Architecture &amp; Approach
                  </span>
                  <p className="mt-1 leading-relaxed text-[#1F2421]">
                    {activeProject.caseStudy.architecture.overview}
                  </p>
                </div>
              </div>

              <div>
                <p className="mb-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#2E4F3E]">
                  Verified Highlights &amp; Contribution
                </p>
                <ul className="space-y-1 text-xs text-[#4A524C]">
                  {activeProject.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-[#C65D3B]" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {activeProject.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="border border-[#8B6240]/30 bg-[#F5EFE4] px-2.5 py-1 font-mono text-[10px] text-[#1F2421]"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap gap-2.5 pt-2">
                <Link
                  href={`/projects/${activeProject.slug}`}
                  className="inline-flex items-center gap-2 bg-[#2E4F3E] px-4 py-2.5 font-mono text-xs uppercase tracking-[0.14em] text-[#FAF6EE] hover:bg-[#C65D3B]"
                >
                  <Layers className="h-3.5 w-3.5" />
                  <span>Full Case Study</span>
                </Link>

                {activeProject.repoUrl && (
                  <a
                    href={activeProject.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 border border-[#8B6240]/35 bg-[#F5EFE4] px-4 py-2.5 font-mono text-xs uppercase tracking-[0.12em] text-[#1F2421] hover:border-[#C65D3B]"
                  >
                    <Github className="h-3.5 w-3.5" />
                    <span>GitHub</span>
                  </a>
                )}

                {activeProject.liveUrl && (
                  <a
                    href={activeProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 border border-[#C65D3B]/45 bg-[#C65D3B]/10 px-4 py-2.5 font-mono text-xs uppercase tracking-[0.12em] text-[#C65D3B] hover:bg-[#C65D3B] hover:text-[#FAF6EE]"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    <span>Live Prototype</span>
                  </a>
                )}
              </div>
            </div>
          </div>
        </motion.article>
      </section>

      {/* ===================================================================== */}
      {/* SECTION 5 — RESEARCH (ICSCNA 2026)                                    */}
      {/* ===================================================================== */}
      <section
        id="recruiter-research"
        className="mx-auto max-w-6xl scroll-mt-24 px-5 py-12 sm:px-8"
      >
        <div className="mb-7 border-b border-[#8B6240]/20 pb-3">
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#2E4F3E]">
            04 · Academic Research
          </p>
          <h2 className="mt-1 font-display text-3xl font-bold text-[#1F2421]">
            Research &amp; Publications
          </h2>
        </div>

        <div className="border border-[#8B6240]/25 bg-[#FAF6EE] p-6 sm:p-8 space-y-6">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="max-w-3xl space-y-2">
              <span className="inline-flex items-center gap-1.5 border border-[#2E4F3E]/35 bg-[#2E4F3E]/10 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[#2E4F3E]">
                <BookOpen className="h-3 w-3" />
                {FEATURED_PAPER.conference} · Paper ID: {FEATURED_PAPER.paperId}
              </span>
              <h3 className="font-display text-2xl font-bold leading-snug text-[#1F2421] sm:text-3xl">
                {FEATURED_PAPER.title}
              </h3>
            </div>

            <div className="border border-[#8B6240]/25 bg-[#F5EFE4] px-4 py-3 text-xs">
              <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#C65D3B]">
                Scheduled Presentation
              </p>
              <p className="mt-0.5 font-semibold text-[#1F2421]">
                {FEATURED_PAPER.presentationDate} ·{" "}
                {FEATURED_PAPER.presentationTime}
              </p>
              <p className="text-[#4A524C]">{FEATURED_PAPER.session}</p>
            </div>
          </div>

          <p className="text-sm leading-relaxed text-[#4A524C]">
            {FEATURED_PAPER.sections.researchProblem.summary}
          </p>

          <div className="grid gap-4 md:grid-cols-3">
            {[
              FEATURED_PAPER.sections.xaiApproach,
              FEATURED_PAPER.sections.attentionStateDetection,
              FEATURED_PAPER.sections.adaptiveStudyPrompting,
            ].map((pillar) => (
              <div
                key={pillar.pillarTitle}
                className="border border-[#8B6240]/20 bg-[#F5EFE4] p-4"
              >
                <h4 className="font-display text-sm font-semibold text-[#1F2421]">
                  {pillar.pillarTitle}
                </h4>
                <p className="mt-1.5 text-xs leading-relaxed text-[#4A524C]">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>

          <div>
            <p className="mb-2 flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#2E4F3E]">
              <Users className="h-3.5 w-3.5 text-[#C65D3B]" />
              Co-Authors
            </p>
            <div className="flex flex-wrap gap-2">
              {FEATURED_PAPER.coAuthors.map((author) => {
                const isSelf = author === FEATURED_PAPER.highlightAuthor;
                return (
                  <span
                    key={author}
                    className={`border px-3 py-1 text-xs ${
                      isSelf
                        ? "border-[#C65D3B] bg-[#C65D3B]/15 font-semibold text-[#1F2421]"
                        : "border-[#8B6240]/25 bg-[#F5EFE4] text-[#4A524C]"
                    }`}
                  >
                    {author}
                  </span>
                );
              })}
            </div>
          </div>

          <div className="border border-dashed border-[#8B6240]/40 bg-[#EFE7D8]/70 p-3.5 text-xs text-[#4A524C]">
            <Info className="mr-1.5 inline h-3.5 w-3.5 text-[#C65D3B]" />
            {FEATURED_PAPER.verificationNote}{" "}
            <span className="font-mono text-[11px] text-[#8B6240]">
              {FEATURED_PAPER.sections.findings.content}
            </span>
          </div>

          <div className="flex flex-wrap gap-3">
            <Link
              href="/research"
              className="inline-flex items-center gap-2 bg-[#2E4F3E] px-4 py-2.5 font-mono text-xs uppercase tracking-[0.14em] text-[#FAF6EE] hover:bg-[#C65D3B]"
            >
              <span>Open Research Presentation</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>

            <a
              href={FEATURED_PAPER.scheduleUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border border-[#8B6240]/35 bg-[#F5EFE4] px-4 py-2.5 font-mono text-xs uppercase tracking-[0.12em] text-[#1F2421] hover:border-[#C65D3B]"
            >
              <Calendar className="h-3.5 w-3.5" />
              <span>Conference Schedule</span>
            </a>
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* SECTION 6 — BEHIND THE EXPERIENCE (Verified Portfolio Engineering)    */}
      {/* ===================================================================== */}
      <section
        id="recruiter-behind"
        className="mx-auto max-w-6xl scroll-mt-24 px-5 py-12 sm:px-8"
      >
        <div className="mb-7 flex flex-wrap items-end justify-between gap-4 border-b border-[#8B6240]/20 pb-3">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#C65D3B]">
              05 · Portfolio Engineering Architecture
            </p>
            <h2 className="mt-1 font-display text-3xl font-bold text-[#1F2421]">
              {BEHIND_THE_EXPERIENCE_META.title}
            </h2>
            <p className="mt-1 text-sm text-[#4A524C]">
              {BEHIND_THE_EXPERIENCE_META.subtitle}
            </p>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {(["All", ...BEHIND_CATEGORIES] as const).map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveTechCat(cat)}
                className={`border px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.12em] transition-colors ${
                  activeTechCat === cat
                    ? "border-[#2E4F3E] bg-[#2E4F3E] text-[#FAF6EE]"
                    : "border-[#8B6240]/30 bg-[#FAF6EE] text-[#4A524C] hover:border-[#C65D3B]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Verified Portfolio Architecture Diagram */}
        <div className="mb-6 border border-[#8B6240]/25 bg-[#FAF6EE] p-5 sm:p-6">
          <p className="mb-3 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#2E4F3E]">
            Actual Portfolio Architecture
          </p>
          <div className="space-y-2 font-mono text-xs">
            <div className="inline-block border border-[#1F2421]/25 bg-[#F5EFE4] px-3 py-1.5 font-semibold text-[#1F2421]">
              {PORTFOLIO_ARCHITECTURE_TREE.label}
              <span className="ml-2 font-normal text-[#4A524C]">
                — {PORTFOLIO_ARCHITECTURE_TREE.role}
              </span>
            </div>

            {PORTFOLIO_ARCHITECTURE_TREE.children?.map((reactBranch) => (
              <div
                key={reactBranch.label}
                className="ml-4 border-l-2 border-[#8B6240]/35 pl-4 pt-2 sm:ml-6"
              >
                <div className="inline-block border border-[#2E4F3E]/30 bg-[#F5EFE4] px-3 py-1.5 font-semibold text-[#2E4F3E]">
                  {reactBranch.label}
                  <span className="ml-2 font-normal text-[#4A524C]">
                    — {reactBranch.role}
                  </span>
                </div>

                <div className="mt-3 grid gap-3 md:grid-cols-2">
                  {reactBranch.children?.map((modeBranch) => (
                    <div
                      key={modeBranch.label}
                      className="border border-[#8B6240]/25 bg-[#F5EFE4] p-3.5"
                    >
                      <p className="font-semibold text-[#1F2421]">
                        {modeBranch.label}
                      </p>
                      <p className="mt-0.5 text-[11px] text-[#4A524C]">
                        {modeBranch.role}
                      </p>
                      {modeBranch.children && (
                        <div className="mt-2.5 space-y-1.5 border-l border-[#C65D3B]/45 pl-3">
                          {modeBranch.children.map((leaf) => (
                            <div key={leaf.label} className="text-[11px]">
                              <span className="font-semibold text-[#C65D3B]">
                                {leaf.label}
                              </span>{" "}
                              <span className="text-[#4A524C]">
                                — {leaf.role}
                              </span>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <p className="mt-4 text-[11px] text-[#6B655B]">
            <Info className="mr-1 inline h-3 w-3 text-[#C65D3B]" />
            {BEHIND_THE_EXPERIENCE_META.verificationNote}
          </p>
        </div>

        {/* Verified Technology Cards */}
        <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
          {filteredBehindItems.map((item) => (
            <div
              key={item.id}
              className="flex flex-col justify-between border border-[#8B6240]/20 bg-[#FAF6EE] p-4 transition-colors hover:border-[#C65D3B]/60"
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <TechBrandLogo
                      logo={item.logo}
                      className="h-6 w-6 shrink-0"
                    />
                    <div>
                      <h3 className="font-display text-base font-semibold text-[#1F2421]">
                        {item.name}
                      </h3>
                      <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#C65D3B]">
                        {item.category}
                      </span>
                    </div>
                  </div>
                  {item.packageRef && (
                    <span className="border border-[#8B6240]/25 bg-[#F5EFE4] px-1.5 py-0.5 font-mono text-[9px] text-[#4A524C]">
                      {item.packageRef}
                    </span>
                  )}
                </div>

                <p className="mt-3 text-xs font-medium leading-relaxed text-[#1F2421]">
                  {item.oneLineRole}
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-[#4A524C]">
                  {item.contributionDetail}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ===================================================================== */}
      {/* SECTION 7 — EXPERIENCE, EDUCATION, CERTIFICATIONS & CAMPUSCREW        */}
      {/* ===================================================================== */}
      <section
        id="recruiter-experience"
        className="mx-auto max-w-6xl scroll-mt-24 px-5 py-12 sm:px-8"
      >
        <div className="mb-7 border-b border-[#8B6240]/20 pb-3">
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#2E4F3E]">
            06 · Background &amp; Credentials
          </p>
          <h2 className="mt-1 font-display text-3xl font-bold text-[#1F2421]">
            Experience, Education &amp; Certifications
          </h2>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          {/* Experience & Campus Involvement */}
          <div className="space-y-3">
            <h3 className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#C65D3B]">
              <Briefcase className="h-3.5 w-3.5" />
              <span>Experience &amp; Campus Involvement</span>
            </h3>

            {experienceRecords.map((exp) => (
              <div
                key={exp.id}
                className="border border-[#8B6240]/20 bg-[#FAF6EE] p-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#2E4F3E]">
                    {exp.status}
                  </span>
                  <span className="font-mono text-[10px] text-[#6B655B]">
                    {exp.period}
                  </span>
                </div>
                <h4 className="mt-1 font-display text-base font-semibold text-[#1F2421]">
                  {exp.title}
                </h4>
                <p className="text-xs font-medium text-[#C65D3B]">
                  {exp.organization}
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-[#4A524C]">
                  {exp.description}
                </p>
                {exp.id === "exp-campuscrew" && (
                  <p className="mt-2 font-mono text-[10px] text-[#8B6240]">
                    [EDITABLE PLACEHOLDER — Add verified CampusCrew Ambassador
                    initiatives and measurable outcomes]
                  </p>
                )}
              </div>
            ))}
          </div>

          {/* Education & Verified Certifications */}
          <div className="space-y-4">
            <div className="space-y-3">
              <h3 className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#2E4F3E]">
                <GraduationCap className="h-3.5 w-3.5" />
                <span>Education</span>
              </h3>

              <div className="border border-[#8B6240]/25 bg-[#FAF6EE] p-5">
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#C65D3B]">
                  {PROFILE.education.duration}
                </span>
                <h4 className="mt-1 font-display text-lg font-bold text-[#1F2421]">
                  {PROFILE.education.institution}
                </h4>
                <p className="text-xs font-semibold text-[#2E4F3E]">
                  {PROFILE.education.degree}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-[#4A524C]">
                  Focused on Data Structures &amp; Algorithms, Software
                  Development, Database Systems, and Applied Machine Learning.
                </p>
                <p className="mt-2 font-mono text-[10px] text-[#8B6240]">
                  [EDITABLE PLACEHOLDER — Official CGPA &amp; Core Coursework
                  records]
                </p>
              </div>
            </div>

            <div className="space-y-3">
              <h3 className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#C65D3B]">
                <Award className="h-3.5 w-3.5" />
                <span>Verified Certifications</span>
              </h3>

              {VERIFIED_CERTIFICATIONS.map((cert) => (
                <div
                  key={cert.title}
                  className="border border-[#8B6240]/20 bg-[#FAF6EE] p-4"
                >
                  <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#2E4F3E]">
                    {cert.issuer} · {cert.category}
                  </span>
                  <h4 className="mt-0.5 font-display text-sm font-semibold text-[#1F2421]">
                    {cert.title}
                  </h4>
                  <p className="mt-1 text-xs text-[#4A524C]">
                    {cert.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* SECTION 8 — CONTACT & MODE SWITCHER FOOTER                            */}
      {/* ===================================================================== */}
      <section
        id="recruiter-contact"
        className="mx-auto max-w-6xl scroll-mt-24 px-5 pt-10 pb-8 sm:px-8"
      >
        <div className="grid gap-8 border border-[#8B6240]/25 bg-[#FAF6EE] p-6 sm:p-9 lg:grid-cols-[1fr_1.1fr]">
          <div className="space-y-4">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#C65D3B]">
              07 · Connect
            </p>
            <h2 className="font-display text-3xl font-bold text-[#1F2421]">
              Let&apos;s Connect
            </h2>
            <p className="text-sm leading-relaxed text-[#4A524C]">
              Actively seeking software engineering and product development
              internships and roles. Reach out directly via email or connect on
              LinkedIn and GitHub.
            </p>

            <div className="space-y-2 pt-2 text-xs">
              <a
                href={PROFILE.links.email.href}
                className="flex items-center justify-between border border-[#8B6240]/25 bg-[#F5EFE4] px-4 py-2.5 font-medium text-[#1F2421] hover:border-[#C65D3B]"
              >
                <span className="inline-flex items-center gap-2">
                  <Mail className="h-3.5 w-3.5 text-[#C65D3B]" />
                  {PROFILE.links.email.value}
                </span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <a
                href="https://linkedin.com/in/sai-srikari-s-577a41398/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between border border-[#8B6240]/25 bg-[#F5EFE4] px-4 py-2.5 font-medium text-[#1F2421] hover:border-[#C65D3B]"
              >
                <span className="inline-flex items-center gap-2">
                  <Linkedin className="h-3.5 w-3.5 text-[#2E4F3E]" />
                  LinkedIn Profile
                </span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
              <a
                href="https://github.com/saisrikari8"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between border border-[#8B6240]/25 bg-[#F5EFE4] px-4 py-2.5 font-medium text-[#1F2421] hover:border-[#C65D3B]"
              >
                <span className="inline-flex items-center gap-2">
                  <Github className="h-3.5 w-3.5 text-[#2E4F3E]" />
                  GitHub (@saisrikari8)
                </span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>

            <div className="pt-2">
              <button
                type="button"
                onClick={() => enterExploreMode(null)}
                className="inline-flex items-center gap-2 bg-[#2E4F3E] px-4 py-2.5 font-mono text-xs uppercase tracking-[0.14em] text-[#FAF6EE] hover:bg-[#C65D3B]"
              >
                <Compass className="h-3.5 w-3.5" />
                <span>Launch Interactive 3D Campus</span>
              </button>
            </div>
          </div>

          <ContactForm />
        </div>
      </section>
    </div>
  );
}
