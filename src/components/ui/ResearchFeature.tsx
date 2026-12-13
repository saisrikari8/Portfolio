import Link from "next/link";
import { ArrowUpRight, BookOpen, Calendar, ExternalLink, Users } from "lucide-react";
import { FEATURED_PAPER } from "@/data/research";
import MagneticButton from "@/components/ui/MagneticButton";

export default function ResearchFeature() {
  return (
    <article
      data-cinematic-reveal
      className="campus-sheet architectural-corner relative overflow-hidden p-7 sm:p-10"
    >
      <div className="relative z-10 grid gap-10 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-8">
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-1.5 border border-[#C65D3B]/45 bg-[#C65D3B]/10 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#C65D3B]">
              <BookOpen className="h-3.5 w-3.5" />
              <span>{FEATURED_PAPER.paperId}</span>
            </span>
            <span className="border border-[#2E4F3E]/35 bg-[#2E4F3E]/10 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.14em] text-[#2E4F3E]">
              {FEATURED_PAPER.status}
            </span>
          </div>

          <h3 className="font-display text-2xl font-bold leading-snug text-[#1F2421] sm:text-4xl">
            {FEATURED_PAPER.title}
          </h3>

          <p className="text-sm font-semibold text-[#2E4F3E]">
            {FEATURED_PAPER.conference}
          </p>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-xs text-[#4A524C]">
            <span className="inline-flex items-center gap-2">
              <Calendar className="h-4 w-4 text-[#C65D3B]" />
              <span>
                {FEATURED_PAPER.presentationDate} · {FEATURED_PAPER.presentationTime}
              </span>
            </span>
            <span className="font-semibold text-[#2E4F3E]">
              {FEATURED_PAPER.session}
            </span>
          </div>

          {/* Scientific Pipeline Diagram in Warm Architectural Style */}
          <div className="border border-[#8B6240]/25 bg-[#EFE7D8]/75 p-4">
            <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.18em] text-[#6B655B]">
              Conceptual ML &amp; XAI Pipeline (Manuscript Details Editable on Research Page)
            </p>
            <div className="grid gap-2 sm:grid-cols-4">
              {[
                ["01. Learner Signals", "Attention-state inputs"],
                ["02. ML Detection", "Attention-state classification"],
                ["03. XAI Attribution", "Interpretable explanation"],
                ["04. Adaptive Prompt", "Targeted study guidance"],
              ].map(([step, desc], idx) => (
                <div
                  key={step}
                  className={`border p-3 ${
                    idx % 2 === 0
                      ? "border-[#2E4F3E]/30 bg-[#FAF6EE]"
                      : "border-[#C65D3B]/35 bg-[#FAF6EE]"
                  }`}
                >
                  <p className="font-mono text-[11px] font-semibold text-[#1F2421]">
                    {step}
                  </p>
                  <p className="mt-1 font-mono text-[10px] text-[#4A524C]">
                    {desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Co-authors */}
          <div className="border-t border-[#1F2421]/10 pt-4">
            <div className="mb-2.5 flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-[#6B655B]">
              <Users className="h-3.5 w-3.5 text-[#2E4F3E]" />
              <span>Co-Authors (Conference Schedule Order)</span>
            </div>
            <ol className="flex flex-wrap gap-2">
              {FEATURED_PAPER.coAuthors.map((author, idx) => {
                const isSelf = author === FEATURED_PAPER.highlightAuthor;
                return (
                  <li
                    key={author}
                    className={`border px-3 py-1 font-mono text-[11px] ${
                      isSelf
                        ? "border-[#C65D3B] bg-[#C65D3B]/10 font-semibold text-[#1F2421]"
                        : "border-[#8B6240]/25 bg-[#EFE7D8] text-[#4A524C]"
                    }`}
                  >
                    {idx + 1}. {author}
                  </li>
                );
              })}
            </ol>
          </div>
        </div>

        {/* Right Column: Scientific Schematic SVG + Actions */}
        <div className="flex flex-col justify-between gap-6 border-t border-[#1F2421]/10 pt-6 lg:col-span-4 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
          <div className="space-y-4">
            <figure className="border border-[#8B6240]/25 bg-[#EFE7D8] p-3">
              <svg
                viewBox="0 0 320 180"
                className="h-40 w-full"
                role="img"
                aria-label="Conceptual explainable machine learning attention-state schematic"
              >
                <rect width="320" height="180" fill="#FAF6EE" />
                <g stroke="rgba(139,98,64,0.22)" strokeWidth="0.8">
                  <line x1="60" y1="45" x2="160" y2="55" />
                  <line x1="60" y1="90" x2="160" y2="55" />
                  <line x1="60" y1="90" x2="160" y2="125" />
                  <line x1="60" y1="135" x2="160" y2="125" />
                  <line x1="160" y1="55" x2="260" y2="90" />
                  <line x1="160" y1="125" x2="260" y2="90" />
                </g>
                <circle cx="60" cy="45" r="7" fill="#2E4F3E" />
                <circle cx="60" cy="90" r="7" fill="#2E4F3E" />
                <circle cx="60" cy="135" r="7" fill="#2E4F3E" />
                <circle cx="160" cy="55" r="9" fill="#D97736" />
                <circle cx="160" cy="125" r="9" fill="#D97736" />
                <circle cx="260" cy="90" r="11" fill="#C65D3B" />
                <text x="60" y="164" textAnchor="middle" fill="#4A524C" fontSize="9" fontFamily="monospace">INPUTS</text>
                <text x="160" y="164" textAnchor="middle" fill="#4A524C" fontSize="9" fontFamily="monospace">XAI LAYER</text>
                <text x="260" y="164" textAnchor="middle" fill="#4A524C" fontSize="9" fontFamily="monospace">PROMPT</text>
              </svg>
              <figcaption className="mt-2 font-mono text-[9px] uppercase tracking-[0.14em] text-[#6B655B]">
                Conceptual Attention-State &amp; XAI Schematic
              </figcaption>
            </figure>

            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#C65D3B]">
              Verification &amp; Scope
            </p>
            <p className="text-xs leading-relaxed text-[#4A524C]">
              {FEATURED_PAPER.verificationNote}
            </p>
            <p className="border-l-2 border-[#8B6240]/40 pl-3 text-xs leading-relaxed text-[#6B655B]">
              Abstract, experimental setup, quantitative metrics, and author PDF
              remain marked as editable placeholders until published.
            </p>
          </div>

          <div className="flex flex-col gap-3">
            <MagneticButton className="block w-full">
              <Link
                href="/research"
                className="flex w-full items-center justify-center gap-2 bg-[#C65D3B] px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#FAF6EE] transition-colors hover:bg-[#2E4F3E]"
              >
                <span>Open Research Presentation</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </MagneticButton>
            <a
              href={FEATURED_PAPER.scheduleUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 border border-[#1F2421]/20 bg-[#FAF6EE] px-5 py-2.5 font-mono text-xs uppercase tracking-[0.12em] text-[#1F2421] transition-colors hover:border-[#2E4F3E] hover:text-[#2E4F3E]"
            >
              <span>Official ICSCNA Schedule</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </div>
    </article>
  );
}
