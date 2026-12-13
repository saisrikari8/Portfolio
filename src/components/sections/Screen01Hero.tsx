"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ArrowDownRight, Compass, FileText, Sparkles } from "lucide-react";
import { PROFILE } from "@/data/profile";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { useExperience } from "@/components/motion/ExperienceContext";
import MagneticButton from "@/components/ui/MagneticButton";

export default function Screen01Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = usePrefersReducedMotion();
  const { setCampusOverview } = useExperience();

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from("[data-hero-reveal]", {
        y: 22,
        opacity: 0,
        duration: 0.85,
        stagger: 0.08,
        ease: "power3.out",
        clearProps: "transform",
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      id="arrival"
      data-chapter="0"
      ref={sectionRef}
      aria-label="Chapter 01 — The Arrival: Welcome Pavilion"
      className="relative z-10 flex min-h-[100svh] flex-col justify-between border-b border-[#1F2421]/10 pt-20 pb-8"
    >
      {/* Top landmark header */}
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-5 pt-4 sm:px-8">
        <div
          data-hero-reveal
          className="inline-flex items-center gap-2 border border-[#C65D3B]/35 bg-[#FAF6EE]/90 px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.2em] text-[#C65D3B] backdrop-blur-md"
        >
          <Sparkles className="h-3 w-3 text-[#2E4F3E]" />
          <span>{PROFILE.conceptName}</span>
        </div>

        <div
          data-hero-reveal
          className="hidden items-center gap-3 border border-[#1F2421]/10 bg-[#FAF6EE]/85 px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-[#4A524C] backdrop-blur-md sm:flex"
        >
          <span className="font-semibold text-[#2E4F3E]">01 / WELCOME PAVILION</span>
          <span className="text-[#1F2421]/25">·</span>
          <span>CLICK ANY 3D BUILDING TO EXPLORE</span>
        </div>
      </div>

      {/* Asymmetric left editorial sheet leaving the 3D Welcome Pavilion open on the right */}
      <div className="mx-auto my-auto w-full max-w-7xl px-5 py-8 sm:px-8">
        <div className="campus-sheet architectural-corner max-w-2xl p-6 sm:p-10">
          <p
            data-hero-reveal
            className="mb-3 font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#2E4F3E] sm:text-xs"
          >
            {PROFILE.name} — {PROFILE.positioning}
          </p>

          <h1
            data-hero-reveal
            className="font-display text-[clamp(1.95rem,4vw,3.35rem)] font-bold uppercase leading-[1.03] tracking-[-0.02em] text-[#1F2421]"
          >
            I BUILD DIGITAL EXPERIENCES.
            <span className="mt-1 block text-[#C65D3B]">
              I ENGINEER SOLUTIONS.
            </span>
            <span className="mt-1 block text-[#2E4F3E]">
              I EXPLORE WHAT&apos;S NEXT.
            </span>
          </h1>

          <p
            data-hero-reveal
            className="mt-5 text-sm leading-relaxed text-[#4A524C] sm:text-base"
          >
            {PROFILE.heroStatement}
          </p>

          <div
            data-hero-reveal
            className="mt-7 flex flex-wrap items-center gap-3"
          >
            <MagneticButton>
              <a
                href="#work"
                className="inline-flex items-center gap-2 border border-[#C65D3B] bg-[#C65D3B] px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#FAF6EE] transition-colors hover:bg-[#2E4F3E] hover:border-[#2E4F3E]"
              >
                <span>Explore My Work</span>
                <ArrowDownRight className="h-4 w-4" />
              </a>
            </MagneticButton>

            <MagneticButton>
              <button
                type="button"
                onClick={() => setCampusOverview(true)}
                className="inline-flex items-center gap-2 border border-[#2E4F3E]/40 bg-[#FAF6EE] px-5 py-3 font-mono text-xs uppercase tracking-[0.12em] text-[#2E4F3E] transition-colors hover:bg-[#2E4F3E] hover:text-[#FAF6EE]"
              >
                <Compass className="h-4 w-4" />
                <span>Explore 3D Campus</span>
              </button>
            </MagneticButton>

            <Link
              href="/resume"
              className="inline-flex items-center gap-2 border border-[#1F2421]/20 bg-[#EFE7D8] px-4 py-3 font-mono text-xs uppercase tracking-[0.12em] text-[#1F2421] transition-colors hover:border-[#C65D3B] hover:text-[#C65D3B]"
            >
              <FileText className="h-4 w-4 text-[#C65D3B]" />
              <span>Download Résumé</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Bottom campus guide strip */}
      <div className="mx-auto flex w-full max-w-7xl flex-wrap items-center justify-between gap-4 px-5 sm:px-8">
        <div className="flex flex-wrap items-center gap-4 border border-[#1F2421]/10 bg-[#FAF6EE]/88 px-4 py-2 font-mono text-xs text-[#4A524C] backdrop-blur-md">
          <a href="#about" className="hover:text-[#C65D3B]">
            <span className="text-[#C65D3B]">02</span> Studio
          </a>
          <a href="#journey" className="hover:text-[#2E4F3E]">
            <span className="text-[#2E4F3E]">03</span> Campus
          </a>
          <a href="#work" className="hover:text-[#C65D3B]">
            <span className="text-[#C65D3B]">04</span> Innovation Centre
          </a>
          <Link href="/research" className="hover:text-[#2E4F3E]">
            <span className="text-[#2E4F3E]">06</span> Research Library
          </Link>
        </div>
      </div>
    </section>
  );
}
