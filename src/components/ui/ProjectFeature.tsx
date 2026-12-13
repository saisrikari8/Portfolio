import { ReactNode } from "react";
import Link from "next/link";
import { ArrowUpRight, ExternalLink, Github } from "lucide-react";
import MagneticButton from "@/components/ui/MagneticButton";

interface ProjectFeatureProps {
  index: string;
  name: string;
  tagline: string;
  category: string;
  status: string;
  summary: string;
  problemSummary: string;
  honestyNote: string;
  technologies: string[];
  slug: string;
  highlights: string[];
  challengeNote: string;
  futureNote: string;
  repoUrl?: string;
  liveUrl?: string;
  visualModule: ReactNode;
  reverse?: boolean;
}

export default function ProjectFeature({
  index,
  name,
  tagline,
  category,
  status,
  summary,
  problemSummary,
  honestyNote,
  technologies,
  slug,
  highlights,
  challengeNote,
  futureNote,
  repoUrl,
  liveUrl,
  visualModule,
  reverse = false,
}: ProjectFeatureProps) {
  return (
    <article
      data-cinematic-reveal
      className="campus-sheet architectural-corner relative overflow-hidden p-6 sm:p-10"
    >
      <div className="relative z-10 grid gap-10 lg:grid-cols-12 lg:items-start">
        <div
          className={`space-y-5 lg:col-span-6 ${
            reverse ? "lg:order-2" : "lg:order-1"
          }`}
        >
          <div className="flex flex-wrap items-center gap-3">
            <span className="border border-[#C65D3B]/45 bg-[#C65D3B]/10 px-2.5 py-0.5 font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#C65D3B]">
              {index}
            </span>
            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#4A524C]">
              {category}
            </span>
            <span className="border border-[#2E4F3E]/35 bg-[#2E4F3E]/10 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#2E4F3E]">
              {status}
            </span>
          </div>

          <div>
            <h3 className="font-display text-3xl font-bold tracking-[-0.02em] text-[#1F2421] sm:text-5xl">
              {name}
            </h3>
            <p className="mt-1.5 font-mono text-xs uppercase tracking-[0.18em] text-[#2E4F3E]">
              {tagline}
            </p>
          </div>

          <p className="text-sm leading-relaxed text-[#4A524C] sm:text-base">
            {summary}
          </p>

          <div className="border-l-2 border-[#C65D3B] pl-4 text-xs leading-relaxed text-[#4A524C]">
            <span className="font-mono font-semibold uppercase tracking-[0.14em] text-[#1F2421]">
              Problem &amp; Reasoning:
            </span>{" "}
            {problemSummary}
          </div>

          <ul className="space-y-1.5 border-l-2 border-[#2E4F3E]/50 pl-4 text-xs text-[#4A524C]">
            {highlights.map((h) => (
              <li key={h}>{h}</li>
            ))}
          </ul>

          <div className="grid gap-3 sm:grid-cols-2">
            <div className="campus-stone-card p-3 text-xs leading-relaxed text-[#4A524C]">
              <span className="block font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#C65D3B]">
                Key Challenge
              </span>
              <span className="mt-1 block">{challengeNote}</span>
            </div>
            <div className="campus-stone-card p-3 text-xs leading-relaxed text-[#4A524C]">
              <span className="block font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#2E4F3E]">
                Future Direction
              </span>
              <span className="mt-1 block">{futureNote}</span>
            </div>
          </div>

          <div className="border border-[#8B6240]/30 bg-[#EFE7D8]/80 p-3.5 font-mono text-[11px] leading-relaxed text-[#4A524C]">
            <span className="font-semibold uppercase tracking-[0.12em] text-[#8B4D1E]">
              Honesty &amp; Scope:
            </span>{" "}
            {honestyNote}
          </div>

          <ul className="flex flex-wrap gap-2">
            {technologies.map((tech) => (
              <li
                key={tech}
                className="border border-[#8B6240]/25 bg-[#FAF6EE] px-3 py-1 font-mono text-[11px] text-[#4A524C]"
              >
                {tech}
              </li>
            ))}
          </ul>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <MagneticButton>
              <Link
                href={`/projects/${slug}`}
                className="inline-flex items-center gap-2 border border-[#C65D3B] bg-[#C65D3B] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#FAF6EE] transition-colors hover:bg-[#2E4F3E] hover:border-[#2E4F3E]"
              >
                <span>Open Case Study</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </MagneticButton>

            {repoUrl && (
              <a
                href={repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-[#1F2421]/20 bg-[#FAF6EE] px-4 py-2.5 font-mono text-xs uppercase tracking-[0.12em] text-[#1F2421] transition-colors hover:border-[#2E4F3E] hover:text-[#2E4F3E]"
              >
                <Github className="h-3.5 w-3.5" />
                <span>Repository</span>
              </a>
            )}

            {liveUrl && (
              <a
                href={liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-[#1F2421]/20 bg-[#FAF6EE] px-4 py-2.5 font-mono text-xs uppercase tracking-[0.12em] text-[#1F2421] transition-colors hover:border-[#C65D3B] hover:text-[#C65D3B]"
              >
                <span>Live Prototype</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            )}
          </div>
        </div>

        <div
          className={`space-y-5 lg:col-span-6 ${
            reverse ? "lg:order-1" : "lg:order-2"
          }`}
        >
          {visualModule}
        </div>
      </div>
    </article>
  );
}
