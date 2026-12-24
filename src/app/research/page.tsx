import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowLeft,
  BookOpen,
  Calendar,
  ExternalLink,
  FileText,
  Info,
  Users,
} from "lucide-react";
import { FEATURED_PAPER } from "@/data/research";
import { PROFILE } from "@/data/profile";
import PlaceholderNotice from "@/components/ui/PlaceholderNotice";
import JsonLd from "@/components/ui/JsonLd";
import { getResearchJsonLd } from "@/lib/seo";
import OrbitalBackground from "@/components/visuals/OrbitalBackground";
import ParticleField from "@/components/visuals/ParticleField";
import ChapterLabel from "@/components/ui/ChapterLabel";
import GlowDivider from "@/components/ui/GlowDivider";

export const metadata: Metadata = {
  title: `Research — ${FEATURED_PAPER.paperId}`,
  description: `${FEATURED_PAPER.title} (${FEATURED_PAPER.conference}, ${FEATURED_PAPER.presentationDate}, ${FEATURED_PAPER.session}).`,
  alternates: {
    canonical: "/research",
  },
  openGraph: {
    title: `${FEATURED_PAPER.title} | ${PROFILE.name}`,
    description: `Scheduled presentation at ${FEATURED_PAPER.conference} (${FEATURED_PAPER.paperId}).`,
    url: "/research",
  },
};

export default function ResearchPresentationPage() {
  const { sections } = FEATURED_PAPER;

  return (
    <article className="relative min-h-screen overflow-hidden bg-[#F5EFE4] pt-24 pb-24">
      <JsonLd data={getResearchJsonLd()} />
      <OrbitalBackground variant="research" />
      <ParticleField density="balanced" />

      <div className="relative z-10 mx-auto max-w-5xl px-5 sm:px-8">
        <div className="mb-8">
          <Link
            href="/?building=research-lab"
            className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-[#4A524C] transition-colors hover:text-[#C65D3B]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Return to Research Lab</span>
          </Link>
        </div>

        {/* Paper Header */}
        <header className="campus-sheet architectural-corner p-7 sm:p-11">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <ChapterLabel
              index="06"
              chapter="RESEARCH LIBRARY"
              sublabel={FEATURED_PAPER.paperId}
            />
            <span className="inline-flex items-center gap-1.5 border border-[#2E4F3E]/35 bg-[#2E4F3E]/10 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[#2E4F3E]">
              <BookOpen className="h-3.5 w-3.5" />
              <span>{FEATURED_PAPER.status}</span>
            </span>
          </div>

          <h1 className="mt-5 font-display text-3xl font-bold leading-tight tracking-[-0.02em] text-[#1F2421] sm:text-5xl">
            {FEATURED_PAPER.title}
          </h1>

          <p className="mt-4 text-base font-semibold text-[#2E4F3E]">
            {FEATURED_PAPER.conference}
          </p>

          <div className="mt-6 grid gap-4 border border-[#8B6240]/25 bg-[#EFE7D8]/75 p-5 sm:grid-cols-3">
            <div>
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#6B655B]">
                Date &amp; Time
              </span>
              <p className="mt-1 flex items-center gap-2 text-sm text-[#1F2421]">
                <Calendar className="h-4 w-4 text-[#C65D3B]" />
                <span>
                  {FEATURED_PAPER.presentationDate}, {FEATURED_PAPER.presentationTime}
                </span>
              </p>
            </div>
            <div>
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#6B655B]">
                Session Slot
              </span>
              <p className="mt-1 text-sm text-[#1F2421]">{FEATURED_PAPER.session}</p>
            </div>
            <div>
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#6B655B]">
                Conference Schedule
              </span>
              <a
                href={FEATURED_PAPER.scheduleUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1 inline-flex items-center gap-1.5 text-sm font-medium text-[#C65D3B] hover:underline"
              >
                <span>icoscn.com Schedule</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          <div className="mt-6 border-t border-[#1F2421]/10 pt-5">
            <div className="mb-2.5 flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-[#6B655B]">
              <Users className="h-3.5 w-3.5 text-[#2E4F3E]" />
              <span>Authors (Schedule Order)</span>
            </div>
            <ol className="flex flex-wrap gap-2">
              {FEATURED_PAPER.coAuthors.map((author, idx) => (
                <li
                  key={author}
                  className={`border px-3.5 py-1 font-mono text-xs ${
                    author === FEATURED_PAPER.highlightAuthor
                      ? "border-[#C65D3B] bg-[#C65D3B]/10 font-semibold text-[#1F2421]"
                      : "border-[#8B6240]/25 bg-[#EFE7D8] text-[#4A524C]"
                  }`}
                >
                  {idx + 1}. {author}
                </li>
              ))}
            </ol>
          </div>
        </header>

        {/* Verification Disclaimer */}
        <aside className="mt-8 border border-[#8B6240]/30 bg-[#EFE7D8] p-5">
          <div className="flex items-start gap-3">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#2E4F3E]" />
            <div className="text-xs leading-relaxed text-[#4A524C] sm:text-sm">
              <strong className="font-mono text-xs uppercase tracking-[0.14em] text-[#2E4F3E]">
                Publication Accuracy Notice:
              </strong>{" "}
              {FEATURED_PAPER.verificationNote}
            </div>
          </div>
        </aside>

        {/* Detailed Research Sections */}
        <div className="mt-12 space-y-8">
          <section className="campus-sheet border-dashed border-[#8B6240]/45 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-display text-xl font-bold text-[#1F2421]">
                Abstract
              </h2>
              <PlaceholderNotice label="Manuscript Placeholder" compact />
            </div>
            <p className="mt-3 text-sm leading-relaxed text-[#4A524C]">
              {sections.abstract.content}
            </p>
          </section>

          <div className="grid gap-6 md:grid-cols-2">
            <section className="campus-sheet architectural-corner p-6">
              <div className="flex items-center justify-between gap-2">
                <h2 className="font-display text-xl font-bold text-[#1F2421]">
                  Research Problem
                </h2>
                <PlaceholderNotice label="Expand from Paper" compact />
              </div>
              <p className="mt-3 text-sm leading-relaxed text-[#4A524C]">
                {sections.researchProblem.summary}
              </p>
              <p className="mt-3 border border-dashed border-[#D97736]/40 bg-[#EFE7D8] p-3 text-xs text-[#8B4D1E]">
                {sections.researchProblem.placeholderPrompt}
              </p>
            </section>

            <section className="campus-sheet architectural-corner p-6">
              <div className="flex items-center justify-between gap-2">
                <h2 className="font-display text-xl font-bold text-[#1F2421]">
                  Methodology
                </h2>
                <PlaceholderNotice label="Manuscript Placeholder" compact />
              </div>
              <p className="mt-3 border border-dashed border-[#D97736]/40 bg-[#EFE7D8] p-3.5 text-xs leading-relaxed text-[#8B4D1E] sm:text-sm">
                {sections.methodology.placeholderPrompt}
              </p>
            </section>
          </div>

          <GlowDivider />

          <section className="space-y-4">
            <h2 className="font-display text-2xl font-bold text-[#1F2421]">
              Core Research Pillars
            </h2>
            <div className="grid gap-5 md:grid-cols-3">
              {[
                sections.xaiApproach,
                sections.attentionStateDetection,
                sections.adaptiveStudyPrompting,
              ].map((pillar) => (
                <div
                  key={pillar.pillarTitle}
                  className="campus-sheet architectural-corner flex flex-col justify-between p-5"
                >
                  <div>
                    <h3 className="font-display text-base font-bold text-[#2E4F3E]">
                      {pillar.pillarTitle}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-[#4A524C]">
                      {pillar.description}
                    </p>
                  </div>
                  <p className="mt-4 border border-dashed border-[#D97736]/40 bg-[#EFE7D8] p-3 text-[11px] leading-relaxed text-[#8B4D1E]">
                    {pillar.placeholderPrompt}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <div className="grid gap-6 md:grid-cols-2">
            <section className="campus-sheet border-dashed border-[#8B6240]/40 p-6">
              <div className="flex items-center justify-between gap-2">
                <h2 className="font-display text-xl font-bold text-[#1F2421]">
                  Experimental Setup
                </h2>
                <PlaceholderNotice label="Manuscript Placeholder" compact />
              </div>
              <p className="mt-3 text-xs leading-relaxed text-[#4A524C] sm:text-sm">
                {sections.experimentalSetup.content}
              </p>
            </section>

            <section className="campus-sheet border-dashed border-[#8B6240]/40 p-6">
              <div className="flex items-center justify-between gap-2">
                <h2 className="font-display text-xl font-bold text-[#1F2421]">
                  Findings
                </h2>
                <PlaceholderNotice label="Manuscript Placeholder" compact />
              </div>
              <p className="mt-3 text-xs leading-relaxed text-[#4A524C] sm:text-sm">
                {sections.findings.content}
              </p>
            </section>
          </div>

          <section className="campus-sheet border-dashed border-[#8B6240]/45 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-display text-xl font-bold text-[#1F2421]">
                My Contribution
              </h2>
              <PlaceholderNotice label="Author Contribution Placeholder" compact />
            </div>
            <p className="mt-3 text-sm leading-relaxed text-[#4A524C]">
              {sections.myContribution.content}
            </p>
          </section>

          <section className="campus-sheet architectural-corner flex flex-wrap items-center justify-between gap-4 p-6">
            <div className="flex items-center gap-3">
              <FileText className="h-5 w-5 text-[#C65D3B]" />
              <div>
                <h2 className="text-sm font-semibold text-[#1F2421]">
                  Paper Document &amp; Preprint Link
                </h2>
                <p className="text-xs text-[#4A524C]">
                  {sections.paperDocumentLink.label}
                </p>
              </div>
            </div>
            <PlaceholderNotice label="PDF / DOI Pending" />
          </section>
        </div>
      </div>
    </article>
  );
}
