"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Briefcase,
  Compass,
  ExternalLink,
  FileDown,
  Github,
  Linkedin,
} from "lucide-react";
import { PROFILE } from "@/data/profile";
import { useExperience } from "@/components/motion/ExperienceContext";
import CinematicUniverseWrapper from "@/components/three/CinematicUniverseWrapper";
import CampusHudOverlay from "@/components/campus/CampusHudOverlay";
import RecruiterPortfolioView from "@/components/recruiter/RecruiterPortfolioView";

export default function PortfolioExperienceShell() {
  const { appMode, startFreeExploration, enterRecruiterMode } = useExperience();

  // 1. EXPLORE MODE (Lazy-loaded interactive 3D campus + HUD)
  if (appMode === "explore") {
    return (
      <div className="relative h-screen w-full overflow-hidden bg-[#F5EFE4]">
        <CinematicUniverseWrapper />
        <CampusHudOverlay />
      </div>
    );
  }

  // 2. RECRUITER MODE (Fast-loading clean editorial portfolio, zero 3D WebGL overhead)
  if (appMode === "recruiter") {
    return <RecruiterPortfolioView />;
  }

  // 3. MAIN ENTRY EXPERIENCE (Clean architectural choice screen)
  return (
    <div className="relative flex min-h-screen items-center justify-center bg-[#F5EFE4] px-5 pt-24 pb-16 sm:px-8">
      <div className="mx-auto w-full max-w-5xl border border-[#8B6240]/30 bg-[#FAF6EE] p-7 shadow-xl sm:p-11">
        <div className="grid items-center gap-8 border-b border-[#8B6240]/20 pb-8 lg:grid-cols-[1.5fr_0.75fr]">
          <div className="space-y-4">
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#C65D3B]">
              {PROFILE.conceptName} · Dual-Experience Portfolio
            </p>
            <div>
              <h1 className="font-display text-3xl font-bold tracking-tight text-[#1F2421] sm:text-5xl">
                {PROFILE.name}
              </h1>
              <p className="mt-2 font-sans text-base font-semibold text-[#2E4F3E] sm:text-lg">
                Computer Science Engineering Student · {PROFILE.education.institution}
              </p>
            </div>
            <p className="max-w-2xl text-sm leading-relaxed text-[#4A524C] sm:text-base">
              {PROFILE.heroStatement} Choose how you would like to navigate my work: walk inside an interactive 3D technology campus or browse the fast, editorial Recruiter Mode.
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-1 text-xs">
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
              <Link
                href="/resume"
                className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-[#C65D3B] hover:underline"
              >
                <FileDown className="h-3.5 w-3.5" />
                <span>Direct Résumé</span>
              </Link>
            </div>
          </div>

          <div className="flex justify-center lg:justify-end">
            <div className="border border-[#8B6240]/30 bg-[#EFE7D8] p-2">
              <Image
                src={PROFILE.avatar.src}
                alt={PROFILE.avatar.alt}
                width={220}
                height={254}
                unoptimized
                priority
                className="h-52 w-44 object-cover object-top"
              />
            </div>
          </div>
        </div>

        {/* TWO PROMINENT MODE SELECTION CARDS */}
        <div className="mt-8 grid gap-5 md:grid-cols-2">
          <button
            type="button"
            onClick={startFreeExploration}
            className="group flex flex-col justify-between border border-[#2E4F3E]/35 bg-[#F5EFE4] p-6 text-left transition-colors hover:border-[#2E4F3E] hover:bg-[#2E4F3E] hover:text-[#FAF6EE]"
          >
            <div>
              <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-[#C65D3B] group-hover:text-[#F4D5A6]">
                <Compass className="h-3.5 w-3.5" />
                <span>Option A · Interactive 3D Campus</span>
              </span>
              <h2 className="mt-2 font-display text-2xl font-bold text-[#1F2421] group-hover:text-[#FAF6EE]">
                EXPLORE MY WORLD
              </h2>
              <p className="mt-2 text-xs leading-relaxed text-[#4A524C] group-hover:text-[#E6E0D3] sm:text-sm">
                Walk around an inhabited 3D technology &amp; research campus using Mouse-Look and WASD. Enter 5 multi-room buildings, inspect workstations (including Behind the Experience), and explore exhibits interactively.
              </p>
            </div>

            <div className="mt-6 inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.15em] text-[#2E4F3E] group-hover:text-[#FAF6EE]">
              <span>Enter 3D Campus</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </div>
          </button>

          <button
            type="button"
            onClick={enterRecruiterMode}
            className="group flex flex-col justify-between border border-[#C65D3B]/40 bg-[#F5EFE4] p-6 text-left transition-colors hover:border-[#C65D3B] hover:bg-[#C65D3B] hover:text-[#FAF6EE]"
          >
            <div>
              <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-[#2E4F3E] group-hover:text-[#FAF6EE]">
                <Briefcase className="h-3.5 w-3.5" />
                <span>Option B · Fast Editorial Portfolio</span>
              </span>
              <h2 className="mt-2 font-display text-2xl font-bold text-[#1F2421] group-hover:text-[#FAF6EE]">
                RECRUITER MODE
              </h2>
              <p className="mt-2 text-xs leading-relaxed text-[#4A524C] group-hover:text-[#FAF6EE]/90 sm:text-sm">
                Open a structured, zero-WebGL portfolio engineered for hiring teams &amp; interviewers: projects with live case studies, ICSCNA 2026 research, technical skills, Behind the Experience, experience, and résumé.
              </p>
            </div>

            <div className="mt-6 inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.15em] text-[#C65D3B] group-hover:text-[#FAF6EE]">
              <span>Open Recruiter Mode</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </div>
          </button>
        </div>
      </div>
    </div>
  );
}
