"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowUpRight,
  Award,
  BookOpen,
  Briefcase,
  Building2,
  Calendar,
  Cpu,
  ExternalLink,
  FileDown,
  Github,
  GraduationCap,
  Info,
  Layers,
  Linkedin,
  Mail,
  MapPin,
  Sparkles,
  Users,
} from "lucide-react";
import { PROFILE } from "@/data/profile";
import { PROJECTS, ProjectSlug } from "@/data/projects";
import {
  ADDITIONAL_ACADEMIC_SLOTS,
  FEATURED_PAPER,
  VERIFIED_CERTIFICATIONS,
} from "@/data/research";
import { EXPERIENCE_ENTRIES } from "@/data/experience";
import { TECHNICAL_UNIVERSE } from "@/data/universe";
import { CampusSpaceId } from "@/data/campusSpaces";
import {
  BEHIND_TECH_ITEMS,
  BEHIND_THE_EXPERIENCE_META,
  PORTFOLIO_ARCHITECTURE_TREE,
} from "@/data/behindExperience";
import TechBrandLogo from "@/components/ui/TechBrandLogo";
import { useExperience } from "@/components/motion/ExperienceContext";
import ContactForm from "@/components/contact/ContactForm";

const PROJECT_TO_EXHIBIT: Record<ProjectSlug, number> = {
  veltrix: 0,
  "rent-and-share": 1,
  "smart-laptop-finder": 2,
  "focus-cannon": 3,
};

function SkillsStackExplorer({
  onOpenProject,
}: {
  onOpenProject: (slug: ProjectSlug) => void;
}) {
  const [catIdx, setCatIdx] = useState(0);
  const [nodeIdx, setNodeIdx] = useState(0);

  const category = TECHNICAL_UNIVERSE[catIdx] ?? TECHNICAL_UNIVERSE[0];
  const node = category.nodes[nodeIdx] ?? category.nodes[0];

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-1.5">
        {TECHNICAL_UNIVERSE.map((cat, i) => (
          <button
            key={cat.id}
            type="button"
            onClick={() => {
              setCatIdx(i);
              setNodeIdx(0);
            }}
            className={`border px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.12em] transition-colors ${
              i === catIdx
                ? "border-[#2E4F3E] bg-[#2E4F3E] text-[#FAF6EE]"
                : "border-[#8B6240]/30 bg-[#FAF6EE] text-[#4A524C] hover:border-[#C65D3B]"
            }`}
          >
            {cat.title}
          </button>
        ))}
      </div>

      <p className="text-xs leading-relaxed text-[#4A524C]">
        {category.tagline}
      </p>

      <div className="flex flex-wrap gap-1.5">
        {category.nodes.map((n, j) => (
          <button
            key={n.name}
            type="button"
            onClick={() => setNodeIdx(j)}
            className={`border px-2.5 py-1 text-xs font-medium transition-colors ${
              j === nodeIdx
                ? "border-[#C65D3B] bg-[#C65D3B]/15 text-[#1F2421]"
                : "border-[#8B6240]/25 bg-[#F5EFE4] text-[#4A524C] hover:border-[#C65D3B]/60"
            }`}
          >
            {n.name}
          </button>
        ))}
      </div>

      {node && (
        <div className="border border-[#8B6240]/25 bg-[#FAF6EE] p-4 space-y-2.5">
          <div className="flex items-center justify-between gap-2">
            <h4 className="font-display text-lg font-semibold text-[#1F2421]">
              {node.name}
            </h4>
            {node.researchLinked && (
              <span className="border border-[#2E4F3E]/35 bg-[#2E4F3E]/10 px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.12em] text-[#2E4F3E]">
                Research Linked
              </span>
            )}
          </div>
          <p className="text-xs leading-relaxed text-[#4A524C]">{node.context}</p>
          <p className="text-xs leading-relaxed text-[#1F2421]">
            <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#C65D3B]">
              Practical Usage:{" "}
            </span>
            {node.practicalUsage}
          </p>

          {node.projects.length > 0 && (
            <div className="flex flex-wrap items-center gap-2 pt-1">
              <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#6B655B]">
                Applied In:
              </span>
              {node.projects.map((p) => (
                <button
                  key={p.slug}
                  type="button"
                  onClick={() => onOpenProject(p.slug)}
                  className="inline-flex items-center gap-1 border border-[#C65D3B]/40 bg-[#C65D3B]/10 px-2 py-0.5 font-mono text-[10px] text-[#C65D3B] hover:bg-[#C65D3B] hover:text-[#FAF6EE]"
                >
                  <span>{p.label}</span>
                  <ArrowUpRight className="h-3 w-3" />
                </button>
              ))}
            </div>
          )}

          {node.connectedTo.length > 0 && (
            <div className="flex flex-wrap items-center gap-1.5 pt-1 text-[11px] text-[#6B655B]">
              <span className="font-mono text-[10px] uppercase tracking-[0.12em]">
                Connected:
              </span>
              {node.connectedTo.map((conn) => (
                <span
                  key={conn}
                  className="border border-[#8B6240]/20 bg-[#EFE7D8] px-2 py-0.5 font-mono text-[10px]"
                >
                  {conn}
                </span>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function BehindTheExperienceWorkstation() {
  const [selectedId, setSelectedId] = useState<string>(BEHIND_TECH_ITEMS[0].id);
  const selected =
    BEHIND_TECH_ITEMS.find((t) => t.id === selectedId) ?? BEHIND_TECH_ITEMS[0];

  return (
    <div className="space-y-4">
      <div>
        <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#2E4F3E]">
          Developer Workstation 06
        </p>
        <h3 className="font-display text-xl font-semibold text-[#1F2421]">
          {BEHIND_THE_EXPERIENCE_META.title}
        </h3>
        <p className="mt-1 text-xs text-[#4A524C]">
          {BEHIND_THE_EXPERIENCE_META.subtitle} Select any individual technology below.
        </p>
      </div>

      {/* Individual Technology Selector Grid */}
      <div className="flex flex-wrap gap-1.5">
        {BEHIND_TECH_ITEMS.map((item) => {
          const active = item.id === selected.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelectedId(item.id)}
              className={`inline-flex items-center gap-1.5 border px-2.5 py-1.5 text-xs font-medium transition-colors ${
                active
                  ? "border-[#2E4F3E] bg-[#2E4F3E] text-[#FAF6EE]"
                  : "border-[#8B6240]/30 bg-[#FAF6EE] text-[#1F2421] hover:border-[#C65D3B]"
              }`}
            >
              <TechBrandLogo logo={item.logo} className="h-4 w-4 shrink-0" />
              <span>{item.name}</span>
            </button>
          );
        })}
      </div>

      {/* Single Selected Technology Detail Card */}
      <div className="border border-[#8B6240]/30 bg-[#FAF6EE] p-4 space-y-2.5">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <TechBrandLogo logo={selected.logo} className="h-6 w-6 shrink-0" />
            <div>
              <h4 className="font-display text-lg font-semibold text-[#1F2421]">
                {selected.name}
              </h4>
              <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#C65D3B]">
                {selected.category}
                {selected.packageRef ? ` · ${selected.packageRef}` : ""}
              </p>
            </div>
          </div>
        </div>

        <p className="text-xs font-medium text-[#1F2421]">
          {selected.oneLineRole}
        </p>
        <p className="text-xs leading-relaxed text-[#4A524C]">
          {selected.contributionDetail}
        </p>

        <div className="flex flex-wrap gap-1.5 pt-1">
          {selected.filesUsedIn.map((f) => (
            <span
              key={f}
              className="border border-[#8B6240]/20 bg-[#EFE7D8] px-2 py-0.5 font-mono text-[10px] text-[#2E4F3E]"
            >
              {f}
            </span>
          ))}
        </div>
      </div>

      {/* Verified Architecture Tree Summary */}
      <div className="border border-dashed border-[#8B6240]/35 bg-[#EFE7D8]/70 p-3 text-[11px]">
        <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#2E4F3E]">
          Verified Architecture
        </p>
        <p className="mt-1 font-mono text-[10px] text-[#1F2421]">
          {PORTFOLIO_ARCHITECTURE_TREE.label} → React 19 + TypeScript → Recruiter Mode / Explore Mode (Three.js + GLTF/Draco + GLSL)
        </p>
      </div>
    </div>
  );
}

export default function ExhibitInspectorContent({
  spaceId,
  exhibitIndex,
}: {
  spaceId: CampusSpaceId;
  exhibitIndex: number;
}) {
  const { enterBuilding } = useExperience();

  const openProjectStation = (slug: ProjectSlug) => {
    enterBuilding("tech-projects", PROJECT_TO_EXHIBIT[slug]);
  };

  // =========================================================================
  // 00. ENTRANCE PLAZA (About Me · Technical Universe · Contact Links)
  // =========================================================================
  if (spaceId === "entrance") {
    if (exhibitIndex === 0) {
      return (
        <div className="space-y-5">
          <div className="flex items-start gap-4 border-b border-[#8B6240]/20 pb-4">
            <Image
              src={PROFILE.avatar.src}
              alt={PROFILE.avatar.alt}
              width={64}
              height={80}
              unoptimized
              className="h-20 w-16 shrink-0 border border-[#8B6240]/35 object-cover"
            />
            <div className="space-y-1">
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#C65D3B]">
                {PROFILE.conceptName} · Identity
              </p>
              <h3 className="font-display text-xl font-semibold text-[#1F2421]">
                {PROFILE.name}
              </h3>
              <p className="text-xs font-medium text-[#2E4F3E]">
                {PROFILE.academicTag}
              </p>
              <p className="inline-flex items-center gap-1 text-[11px] text-[#6B655B]">
                <MapPin className="h-3 w-3 text-[#C65D3B]" />
                {PROFILE.location}
              </p>
            </div>
          </div>

          <div className="space-y-3 text-xs leading-relaxed text-[#4A524C]">
            {PROFILE.aboutNarrative.map((p, idx) => (
              <p key={idx}>{p}</p>
            ))}
          </div>

          <div className="space-y-2.5">
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#2E4F3E]">
              Engineering Focus Areas
            </p>
            <div className="grid gap-2.5 sm:grid-cols-2">
              {PROFILE.interests.map((item) => (
                <div
                  key={item.title}
                  className="border border-[#8B6240]/20 bg-[#FAF6EE] p-3"
                >
                  <h4 className="font-display text-xs font-semibold text-[#1F2421]">
                    {item.title}
                  </h4>
                  <p className="mt-1 text-[11px] leading-relaxed text-[#4A524C]">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      );
    }

    if (exhibitIndex === 1) {
      return (
        <div className="space-y-4">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#2E4F3E]">
              Interactive Engineering Matrix
            </p>
            <h3 className="font-display text-xl font-semibold text-[#1F2421]">
              Technical Universe
            </h3>
            <p className="mt-1 text-xs text-[#4A524C]">
              Select any technology to inspect its real project usage—no fabricated proficiency scores.
            </p>
          </div>
          <SkillsStackExplorer onOpenProject={openProjectStation} />
        </div>
      );
    }

    return (
      <div className="space-y-4">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#C65D3B]">
            Direct Channels · Opportunities
          </p>
          <h3 className="font-display text-xl font-semibold text-[#1F2421]">
            Connect & Recruit
          </h3>
        </div>
        <div className="grid gap-2 sm:grid-cols-2">
          <a
            href={PROFILE.links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between border border-[#8B6240]/30 bg-[#FAF6EE] px-3.5 py-2.5 text-xs font-medium text-[#1F2421] hover:border-[#C65D3B]"
          >
            <span className="inline-flex items-center gap-2">
              <Linkedin className="h-3.5 w-3.5 text-[#2E4F3E]" />
              LinkedIn Profile
            </span>
            <ExternalLink className="h-3 w-3 text-[#6B655B]" />
          </a>
          <a
            href={PROFILE.links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between border border-[#8B6240]/30 bg-[#FAF6EE] px-3.5 py-2.5 text-xs font-medium text-[#1F2421] hover:border-[#C65D3B]"
          >
            <span className="inline-flex items-center gap-2">
              <Github className="h-3.5 w-3.5 text-[#2E4F3E]" />
              GitHub (@saisrikari8)
            </span>
            <ExternalLink className="h-3 w-3 text-[#6B655B]" />
          </a>
          <a
            href={PROFILE.links.email.href}
            className="flex items-center justify-between border border-[#8B6240]/30 bg-[#FAF6EE] px-3.5 py-2.5 text-xs font-medium text-[#1F2421] hover:border-[#C65D3B] sm:col-span-2"
          >
            <span className="inline-flex items-center gap-2">
              <Mail className="h-3.5 w-3.5 text-[#C65D3B]" />
              {PROFILE.links.email.value}
            </span>
            <ArrowUpRight className="h-3 w-3 text-[#6B655B]" />
          </a>
        </div>
        <Link
          href="/resume"
          className="flex items-center justify-center gap-2 bg-[#2E4F3E] px-4 py-2.5 font-mono text-xs uppercase tracking-[0.15em] text-[#FAF6EE] hover:bg-[#C65D3B]"
        >
          <FileDown className="h-3.5 w-3.5" />
          Open Formatted Résumé
        </Link>
        <ContactForm />
      </div>
    );
  }

  // =========================================================================
  // 01. BUILDING 1 — TECHNOLOGY & PROJECTS (4 Workstations + Technical Stack)
  // =========================================================================
  if (spaceId === "tech-projects") {
    if (exhibitIndex === 4) {
      return (
        <div className="space-y-4">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#D97736]">
              Workbench Station 05
            </p>
            <h3 className="font-display text-xl font-semibold text-[#1F2421]">
              Engineering Stack & Systems
            </h3>
            <p className="mt-1 text-xs text-[#4A524C]">
              Verified programming languages, frameworks, and databases directly connected to the studio projects.
            </p>
          </div>
          <SkillsStackExplorer onOpenProject={openProjectStation} />
        </div>
      );
    }

    if (exhibitIndex === 5) {
      return <BehindTheExperienceWorkstation />;
    }

    const project = PROJECTS[exhibitIndex] ?? PROJECTS[0];
    return (
      <div className="space-y-4">
        <div className="overflow-hidden border border-[#8B6240]/30 bg-[#1F2421]">
          <Image
            src={project.visualPlate.src}
            alt={project.visualPlate.alt}
            width={640}
            height={288}
            unoptimized
            className="h-36 w-full object-cover opacity-95"
          />
          <div className="flex items-center justify-between border-t border-white/10 bg-[#1F2421] px-3 py-1.5 font-mono text-[10px] text-[#EFE7D8]">
            <span>{project.visualPlate.caption}</span>
            <span className="text-[#D97736]">{project.status}</span>
          </div>
        </div>

        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#C65D3B]">
            Project {project.index} · {project.category}
          </p>
          <h3 className="font-display text-2xl font-bold text-[#1F2421]">
            {project.name}
          </h3>
          <p className="mt-0.5 text-xs font-medium italic text-[#2E4F3E]">
            {project.tagline}
          </p>
        </div>

        <p className="text-xs leading-relaxed text-[#4A524C]">
          {project.summary}
        </p>

        <div className="border-l-2 border-[#C65D3B] bg-[#FAF6EE] p-3 text-xs leading-relaxed text-[#1F2421]">
          <span className="block font-mono text-[10px] uppercase tracking-[0.14em] text-[#C65D3B]">
            Problem Addressed
          </span>
          {project.problemSummary}
        </div>

        <div>
          <p className="mb-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#2E4F3E]">
            Verified Highlights & Features
          </p>
          <ul className="space-y-1.5 text-xs text-[#4A524C]">
            {project.highlights.map((h) => (
              <li key={h} className="flex items-start gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-[#C65D3B]" />
                <span>{h}</span>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="mb-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#2E4F3E]">
            Technologies Used
          </p>
          <div className="flex flex-wrap gap-1.5">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="border border-[#8B6240]/30 bg-[#FAF6EE] px-2 py-0.5 font-mono text-[10px] text-[#1F2421]"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        <div className="border border-dashed border-[#8B6240]/40 bg-[#EFE7D8]/70 p-2.5 text-[11px] leading-relaxed text-[#4A524C]">
          <strong className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#2E4F3E]">
            Honesty Note:{" "}
          </strong>
          {project.honestyNote}
        </div>

        <div className="flex flex-wrap gap-2 pt-1">
          <Link
            href={`/projects/${project.slug}`}
            className="inline-flex flex-1 items-center justify-center gap-1.5 bg-[#2E4F3E] px-3.5 py-2.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[#FAF6EE] hover:bg-[#C65D3B]"
          >
            <Layers className="h-3.5 w-3.5" />
            <span>Full Case Study</span>
          </Link>

          {project.repoUrl && (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 border border-[#8B6240]/40 bg-[#FAF6EE] px-3 py-2.5 font-mono text-[11px] uppercase tracking-[0.12em] text-[#1F2421] hover:border-[#C65D3B]"
            >
              <Github className="h-3.5 w-3.5" />
              <span>GitHub</span>
            </a>
          )}

          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 border border-[#C65D3B]/45 bg-[#C65D3B]/10 px-3 py-2.5 font-mono text-[11px] uppercase tracking-[0.12em] text-[#C65D3B] hover:bg-[#C65D3B] hover:text-[#FAF6EE]"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              <span>Live App</span>
            </a>
          )}
        </div>
      </div>
    );
  }

  // =========================================================================
  // 02. BUILDING 2 — RESEARCH & INNOVATION LAB (ICSCNA 2026 Paper + Robotics)
  // =========================================================================
  if (spaceId === "research-lab") {
    const { sections } = FEATURED_PAPER;
    if (exhibitIndex === 0) {
      return (
        <div className="space-y-4">
          <div>
            <span className="inline-flex items-center gap-1.5 border border-[#2E4F3E]/35 bg-[#2E4F3E]/10 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#2E4F3E]">
              <BookOpen className="h-3 w-3" />
              Paper ID: {FEATURED_PAPER.paperId}
            </span>
            <h3 className="mt-2 font-display text-xl font-bold leading-snug text-[#1F2421]">
              {FEATURED_PAPER.title}
            </h3>
            <p className="mt-1 text-xs font-medium text-[#C65D3B]">
              {FEATURED_PAPER.conference}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-2 border border-[#8B6240]/25 bg-[#FAF6EE] p-3 text-xs">
            <div>
              <span className="block font-mono text-[9px] uppercase tracking-[0.14em] text-[#6B655B]">
                Presentation Date
              </span>
              <span className="font-medium text-[#1F2421]">
                {FEATURED_PAPER.presentationDate}
              </span>
            </div>
            <div>
              <span className="block font-mono text-[9px] uppercase tracking-[0.14em] text-[#6B655B]">
                Time & Session
              </span>
              <span className="font-medium text-[#1F2421]">
                {FEATURED_PAPER.presentationTime} · {FEATURED_PAPER.session}
              </span>
            </div>
          </div>

          <div>
            <p className="mb-2 flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#2E4F3E]">
              <Users className="h-3.5 w-3.5 text-[#C65D3B]" />
              Co-Authors (6 Verified)
            </p>
            <div className="flex flex-wrap gap-1.5">
              {FEATURED_PAPER.coAuthors.map((author) => {
                const isSelf = author === FEATURED_PAPER.highlightAuthor;
                return (
                  <span
                    key={author}
                    className={`border px-2.5 py-1 text-[11px] ${
                      isSelf
                        ? "border-[#C65D3B] bg-[#C65D3B]/15 font-semibold text-[#1F2421]"
                        : "border-[#8B6240]/25 bg-[#FAF6EE] text-[#4A524C]"
                    }`}
                  >
                    {author}
                  </span>
                );
              })}
            </div>
          </div>

          <div className="border border-dashed border-[#8B6240]/40 bg-[#EFE7D8]/75 p-3 text-[11px] leading-relaxed text-[#4A524C]">
            <Info className="mr-1.5 inline h-3.5 w-3.5 text-[#C65D3B]" />
            {FEATURED_PAPER.verificationNote}
          </div>

          <div className="flex flex-wrap gap-2">
            <Link
              href="/research"
              className="inline-flex flex-1 items-center justify-center gap-1.5 bg-[#2E4F3E] px-3.5 py-2.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[#FAF6EE] hover:bg-[#C65D3B]"
            >
              <span>Full Research Dossier</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
            <a
              href={FEATURED_PAPER.scheduleUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 border border-[#8B6240]/40 bg-[#FAF6EE] px-3 py-2.5 font-mono text-[11px] uppercase tracking-[0.12em] text-[#1F2421] hover:border-[#C65D3B]"
            >
              <Calendar className="h-3.5 w-3.5" />
              <span>Schedule</span>
            </a>
          </div>
        </div>
      );
    }

    if (exhibitIndex === 1) {
      return (
        <div className="space-y-3.5">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#355854]">
              XAI & Prompting Workbench
            </p>
            <h3 className="font-display text-xl font-semibold text-[#1F2421]">
              Research Pillars & Methodology Slots
            </h3>
          </div>

          <p className="text-xs leading-relaxed text-[#4A524C]">
            {sections.researchProblem.summary}
          </p>

          {[
            sections.xaiApproach,
            sections.attentionStateDetection,
            sections.adaptiveStudyPrompting,
          ].map((pillar) => (
            <div
              key={pillar.pillarTitle}
              className="border border-[#8B6240]/25 bg-[#FAF6EE] p-3"
            >
              <h4 className="font-display text-sm font-semibold text-[#1F2421]">
                {pillar.pillarTitle}
              </h4>
              <p className="mt-1 text-xs text-[#4A524C]">{pillar.description}</p>
              <p className="mt-1.5 font-mono text-[10px] text-[#8B6240]">
                {pillar.placeholderPrompt}
              </p>
            </div>
          ))}

          <div className="border border-dashed border-[#C65D3B]/45 bg-[#FAF6EE] p-3 text-[11px] text-[#4A524C]">
            <strong className="font-mono text-[10px] uppercase text-[#C65D3B]">
              Manuscript Metrics & Contribution:{" "}
            </strong>
            {sections.findings.content} · {sections.myContribution.content}
          </div>
        </div>
      );
    }

    return (
      <div className="space-y-4">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#C65D3B]">
            Lab Bench 03 · Experimentation
          </p>
          <h3 className="font-display text-xl font-semibold text-[#1F2421]">
            Robotics & Applied Research Space
          </h3>
          <p className="mt-1 text-xs leading-relaxed text-[#4A524C]">
            Dedicated collaborative research workspace for prototyping sensor inputs, Python analytical pipelines, and upcoming scholarly publications without fabricating unverified results.
          </p>
        </div>

        <div className="space-y-2.5">
          {ADDITIONAL_ACADEMIC_SLOTS.map((slot) => (
            <div
              key={slot.title}
              className="border border-dashed border-[#8B6240]/35 bg-[#FAF6EE] p-3"
            >
              <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#2E4F3E]">
                {slot.category}
              </span>
              <h4 className="mt-0.5 text-xs font-semibold text-[#1F2421]">
                {slot.title}
              </h4>
              <p className="mt-1 text-[11px] text-[#4A524C]">
                {slot.description}
              </p>
            </div>
          ))}
        </div>

        <Link
          href="/research"
          className="inline-flex w-full items-center justify-center gap-1.5 bg-[#2E4F3E] px-3.5 py-2.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[#FAF6EE] hover:bg-[#C65D3B]"
        >
          <Cpu className="h-3.5 w-3.5" />
          <span>Inspect Complete Research Page</span>
        </Link>
      </div>
    );
  }

  // =========================================================================
  // 03. BUILDING 3 — PROFESSIONAL EXPERIENCE & COLLABORATION STUDIO
  // =========================================================================
  if (spaceId === "experience") {
    if (exhibitIndex === 0 || exhibitIndex === 1) {
      const targetId = exhibitIndex === 0 ? "exp-krutanic" : "exp-gssoc";
      const entry =
        EXPERIENCE_ENTRIES.find((e) => e.id === targetId) ??
        EXPERIENCE_ENTRIES[1];
      return (
        <div className="space-y-4">
          <div>
            <span className="inline-flex items-center gap-1.5 border border-[#D97736]/35 bg-[#D97736]/10 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#C65D3B]">
              <Briefcase className="h-3 w-3" />
              {entry.status}
            </span>
            <h3 className="mt-2 font-display text-2xl font-bold text-[#1F2421]">
              {entry.title}
            </h3>
            <p className="text-xs font-semibold text-[#2E4F3E]">
              {entry.organization} · {entry.period}
            </p>
          </div>
          <p className="text-xs leading-relaxed text-[#4A524C]">
            {entry.description}
          </p>
          <div className="border border-dashed border-[#8B6240]/35 bg-[#FAF6EE] p-3 text-[11px] text-[#4A524C]">
            <strong className="font-mono text-[10px] uppercase text-[#2E4F3E]">
              Verified Record:{" "}
            </strong>
            Editable slots are preserved for additional project deliverables or mentor references without inventing unverified metrics.
          </div>
        </div>
      );
    }

    if (exhibitIndex === 2) {
      const clubIds = [
        "exp-campuscrew",
        "exp-ml-club",
        "exp-vit-acm",
        "exp-csi-vit",
      ];
      const records = EXPERIENCE_ENTRIES.filter((e) => clubIds.includes(e.id));
      return (
        <div className="space-y-3">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#C65D3B]">
              Campus Leadership & Chapters
            </p>
            <h3 className="font-display text-xl font-semibold text-[#1F2421]">
              CampusCrew & Technical Societies
            </h3>
          </div>
          {records.map((item) => (
            <div
              key={item.id}
              className="border border-[#8B6240]/25 bg-[#FAF6EE] p-3"
            >
              <div className="flex items-center justify-between gap-2">
                <h4 className="font-display text-sm font-semibold text-[#1F2421]">
                  {item.title}
                </h4>
                <span className="font-mono text-[10px] text-[#C65D3B]">
                  {item.period}
                </span>
              </div>
              <p className="text-[11px] font-medium text-[#2E4F3E]">
                {item.organization}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-[#4A524C]">
                {item.description}
              </p>
              {item.id === "exp-campuscrew" && (
                <p className="mt-1.5 font-mono text-[10px] text-[#8B6240]">
                  [EDITABLE SLOT — Add verified CampusCrew event milestones & responsibilities]
                </p>
              )}
            </div>
          ))}
        </div>
      );
    }

    // Exhibit 3: Collaboration & Contact Lounge
    return (
      <div className="space-y-4">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#355854]">
            Collaboration Suite
          </p>
          <h3 className="font-display text-xl font-semibold text-[#1F2421]">
            Let&apos;s Build What&apos;s Next
          </h3>
          <p className="mt-1 text-xs text-[#4A524C]">
            Interested in software engineering & product development opportunities with high-craft teams.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <a
            href={PROFILE.links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 border border-[#8B6240]/35 bg-[#FAF6EE] px-3 py-2 font-mono text-[10px] uppercase tracking-[0.12em] text-[#1F2421] hover:border-[#C65D3B]"
          >
            <Linkedin className="h-3.5 w-3.5 text-[#2E4F3E]" />
            <span>LinkedIn</span>
          </a>
          <a
            href={PROFILE.links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 border border-[#8B6240]/35 bg-[#FAF6EE] px-3 py-2 font-mono text-[10px] uppercase tracking-[0.12em] text-[#1F2421] hover:border-[#C65D3B]"
          >
            <Github className="h-3.5 w-3.5 text-[#2E4F3E]" />
            <span>GitHub</span>
          </a>
          <Link
            href="/resume"
            className="inline-flex items-center gap-1.5 bg-[#2E4F3E] px-3 py-2 font-mono text-[10px] uppercase tracking-[0.12em] text-[#FAF6EE] hover:bg-[#C65D3B]"
          >
            <FileDown className="h-3.5 w-3.5" />
            <span>Résumé</span>
          </Link>
        </div>
        <ContactForm />
      </div>
    );
  }

  // =========================================================================
  // 04. BUILDING 4 — EDUCATION PAVILION
  // =========================================================================
  if (spaceId === "education") {
    if (exhibitIndex === 0) {
      return (
        <div className="space-y-4">
          <div>
            <span className="inline-flex items-center gap-1.5 border border-[#355854]/35 bg-[#355854]/10 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#355854]">
              <GraduationCap className="h-3.5 w-3.5" />
              {PROFILE.education.duration}
            </span>
            <h3 className="mt-2 font-display text-2xl font-bold text-[#1F2421]">
              {PROFILE.education.institution}
            </h3>
            <p className="text-xs font-semibold text-[#2E4F3E]">
              {PROFILE.education.degree}
            </p>
          </div>
          <p className="text-xs leading-relaxed text-[#4A524C]">
            Undergraduate Computer Science & Engineering sophomore building strong foundations in Data Structures & Algorithms, Software Development, Database Systems, and Applied Machine Learning.
          </p>
          <div className="border border-[#8B6240]/25 bg-[#FAF6EE] p-3.5 text-xs space-y-1.5">
            <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#C65D3B]">
              Academic Context
            </p>
            <p className="text-[#1F2421]">Location: {PROFILE.location}</p>
            <p className="text-[#4A524C]">
              Active University Technical Chapters: CSI Chapter VIT · VIT ACM Student Chapter · ML Club VIT-AP
            </p>
          </div>
        </div>
      );
    }

    if (exhibitIndex === 1) {
      return (
        <div className="space-y-3">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#2E4F3E]">
              LinkedIn-Verified Records
            </p>
            <h3 className="font-display text-xl font-semibold text-[#1F2421]">
              Certifications & Credentials
            </h3>
          </div>
          {VERIFIED_CERTIFICATIONS.map((cert) => (
            <div
              key={cert.title}
              className="border border-[#8B6240]/25 bg-[#FAF6EE] p-3"
            >
              <span className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-[0.12em] text-[#C65D3B]">
                <Award className="h-3 w-3" />
                {cert.category}
              </span>
              <h4 className="mt-1 font-display text-sm font-semibold text-[#1F2421]">
                {cert.title}
              </h4>
              <p className="text-[11px] font-medium text-[#2E4F3E]">
                Issuer: {cert.issuer}
              </p>
              <p className="mt-1 text-xs text-[#4A524C]">{cert.description}</p>
            </div>
          ))}
        </div>
      );
    }

    return (
      <div className="space-y-4">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#B88933]">
            Academic Archives
          </p>
          <h3 className="font-display text-xl font-semibold text-[#1F2421]">
            Coursework & Editable Record
          </h3>
        </div>
        <div className="space-y-2.5 border border-dashed border-[#8B6240]/40 bg-[#FAF6EE] p-4 text-xs text-[#4A524C]">
          <p className="font-semibold text-[#1F2421]">
            [EDITABLE PLACEHOLDER — Verified Transcript Highlights]
          </p>
          <p>
            Reserved for official CGPA, Core CS coursework list, Dean&apos;s List recognitions, or academic competition awards once published.
          </p>
          <p className="font-mono text-[10px] text-[#2E4F3E]">
            Policy: Zero fabricated grades or unverified coursework claims.
          </p>
        </div>
        <Link
          href="/resume"
          className="inline-flex w-full items-center justify-center gap-1.5 bg-[#2E4F3E] px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[#FAF6EE] hover:bg-[#C65D3B]"
        >
          <FileDown className="h-3.5 w-3.5" />
          <span>View Full Academic Summary in Résumé</span>
        </Link>
      </div>
    );
  }

  // =========================================================================
  // 05. BUILDING 5 — MY JOURNEY GALLERY (4 Chronological Plinths)
  // =========================================================================
  const epochs = [
    {
      period: "2025 – 2029 · Foundations",
      title: "Engineering Foundations at VIT & CSI",
      items: PROFILE.aboutMilestones.filter((m) =>
        m.period.startsWith("2025")
      ),
      nextAction: { label: "Inspect Education Pavilion", space: "education" as CampusSpaceId },
    },
    {
      period: "Feb – Sep 2026 · Industry & Open Source",
      title: "Krutanic Internship, GSSoC & VIT ACM",
      items: EXPERIENCE_ENTRIES.filter((e) =>
        ["exp-krutanic", "exp-gssoc", "exp-vit-acm"].includes(e.id)
      ).map((e) => ({
        period: e.period,
        track: e.category,
        title: e.title,
        subtitle: e.organization,
        description: e.description,
      })),
      nextAction: { label: "Enter Experience Studio", space: "experience" as CampusSpaceId },
    },
    {
      period: "Oct – Dec 2026 · Research & Campus Leadership",
      title: "ML Club VIT-AP, ICSCNA 2026 & CampusCrew",
      items: EXPERIENCE_ENTRIES.filter((e) =>
        ["exp-ml-club", "exp-research-icscna", "exp-campuscrew"].includes(e.id)
      ).map((e) => ({
        period: e.period,
        track: e.category,
        title: e.title,
        subtitle: e.organization,
        description: e.description,
      })),
      nextAction: { label: "Visit Research Lab", space: "research-lab" as CampusSpaceId },
    },
    {
      period: "Ongoing · Independent Engineering Horizon",
      title: "VELTRIX, Rent & Share & What's Next",
      items: PROJECTS.map((p) => ({
        period: p.status,
        track: p.category,
        title: p.name,
        subtitle: p.tagline,
        description: p.summary,
      })),
      nextAction: { label: "Explore Tech & Projects Hall", space: "tech-projects" as CampusSpaceId },
    },
  ];

  const activeEpoch = epochs[exhibitIndex] ?? epochs[0];

  return (
    <div className="space-y-4">
      <div>
        <span className="inline-flex items-center gap-1.5 border border-[#B88933]/40 bg-[#B88933]/10 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#8B6240]">
          <Sparkles className="h-3 w-3" />
          {activeEpoch.period}
        </span>
        <h3 className="mt-2 font-display text-xl font-bold text-[#1F2421]">
          {activeEpoch.title}
        </h3>
      </div>

      <div className="space-y-2.5">
        {activeEpoch.items.map((item) => (
          <div
            key={item.title}
            className="border-l-2 border-[#C65D3B] bg-[#FAF6EE] p-3"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#2E4F3E]">
                {item.track}
              </span>
              <span className="font-mono text-[10px] text-[#6B655B]">
                {item.period}
              </span>
            </div>
            <h4 className="mt-0.5 font-display text-sm font-semibold text-[#1F2421]">
              {item.title}
            </h4>
            <p className="text-[11px] font-medium text-[#C65D3B]">
              {item.subtitle}
            </p>
            <p className="mt-1 text-xs leading-relaxed text-[#4A524C]">
              {item.description}
            </p>
          </div>
        ))}
      </div>

      <button
        type="button"
        onClick={() => enterBuilding(activeEpoch.nextAction.space, 0)}
        className="inline-flex w-full items-center justify-center gap-1.5 bg-[#2E4F3E] px-3.5 py-2.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[#FAF6EE] hover:bg-[#C65D3B]"
      >
        <Building2 className="h-3.5 w-3.5" />
        <span>{activeEpoch.nextAction.label}</span>
      </button>
    </div>
  );
}
