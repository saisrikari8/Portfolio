"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { BookOpen, Briefcase, GraduationCap, Users } from "lucide-react";
import { PROFILE } from "@/data/profile";
import SectionHeading from "@/components/ui/SectionHeading";
import OrbitalBackground from "@/components/visuals/OrbitalBackground";
import TimelineMilestone from "@/components/ui/TimelineMilestone";
import PlaceholderNotice from "@/components/ui/PlaceholderNotice";

type JourneyDivision = "education" | "experience" | "beyond";

const DIVISIONS: {
  id: JourneyDivision;
  code: string;
  label: string;
  icon: typeof GraduationCap;
}[] = [
  { id: "education", code: "A", label: "Education", icon: GraduationCap },
  { id: "experience", code: "B", label: "Experience", icon: Briefcase },
  { id: "beyond", code: "C", label: "Beyond the Classroom", icon: Users },
];

export default function Screen03Journey() {
  const [activeDivision, setActiveDivision] =
    useState<JourneyDivision>("education");

  return (
    <section
      id="journey"
      data-chapter="2"
      aria-labelledby="journey-heading"
      className="relative z-10 overflow-hidden border-b border-[#1F2421]/10 bg-[#EFE7D8]/82 py-24 backdrop-blur-[2px] sm:py-32"
    >
      <OrbitalBackground variant="journey" />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          id="journey-heading"
          index="03"
          chapter="THE JOURNEY"
          sublabel="UNIVERSITY CAMPUS"
          title="Academic & Engineering Progression"
          aside="Three structured tracks documenting verified university education, industry internship exposure, and technical community leadership."
        />

        {/* Division Switcher */}
        <div
          role="tablist"
          aria-label="Journey Divisions"
          className="mb-10 grid gap-3 sm:grid-cols-3"
        >
          {DIVISIONS.map((div) => {
            const Icon = div.icon;
            const active = activeDivision === div.id;
            return (
              <button
                key={div.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveDivision(div.id)}
                className={`relative flex items-center justify-between border px-5 py-4 text-left transition-colors ${
                  active
                    ? "border-[#C65D3B] bg-[#FAF6EE] text-[#1F2421]"
                    : "border-[#8B6240]/25 bg-[#FAF6EE]/70 text-[#4A524C] hover:border-[#C65D3B]/50 hover:text-[#1F2421]"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="journey-division-indicator"
                    className="absolute right-0 bottom-0 left-0 h-[2px] bg-gradient-to-r from-[#C65D3B] to-[#2E4F3E]"
                    transition={{ type: "spring", stiffness: 360, damping: 30 }}
                  />
                )}
                <span className="flex items-center gap-3">
                  <span className="border border-[#C65D3B]/40 bg-[#C65D3B]/10 px-2 py-0.5 font-mono text-[11px] font-semibold text-[#C65D3B]">
                    {div.code}
                  </span>
                  <span className="font-display text-base font-bold">
                    {div.label}
                  </span>
                </span>
                <Icon
                  className={`h-4 w-4 ${
                    active ? "text-[#C65D3B]" : "text-[#6B655B]"
                  }`}
                />
              </button>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          {/* A. EDUCATION */}
          {activeDivision === "education" && (
            <motion.div
              key="education"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.22 }}
              className="grid gap-8 lg:grid-cols-12"
            >
              <div className="lg:col-span-7">
                <ol className="relative space-y-6 border-l border-[#C65D3B]/40">
                  <TimelineMilestone
                    period={PROFILE.education.duration}
                    title={PROFILE.education.degree}
                    subtitle={PROFILE.education.institution}
                    description="CSE Sophomore pursuing core computer science foundations, data structures and algorithms, database architecture, and applied machine learning."
                    trackLabel="A · Education"
                    accent="terracotta"
                  />
                  <TimelineMilestone
                    period="Nov 2026 (Scheduled)"
                    title="Undergraduate Research Milestone — ICSCNA 2026"
                    subtitle="Paper ID: ICSCNA_654 · Explainable ML"
                    description="Co-authored research on Explainable Machine Learning for Student Attention-State Detection and Adaptive Study Prompting, scheduled for parallel session presentation."
                    trackLabel="Academic Research"
                    accent="green"
                  />
                </ol>
              </div>

              <div className="space-y-4 lg:col-span-5">
                <div className="campus-sheet architectural-corner p-6">
                  <div className="flex items-center justify-between border-b border-[#1F2421]/10 pb-3">
                    <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#2E4F3E]">
                      <BookOpen className="h-4 w-4 text-[#C65D3B]" />
                      <span>Coursework &amp; Academic Details</span>
                    </span>
                    <PlaceholderNotice label="Editable Slot" compact />
                  </div>
                  <p className="mt-4 text-xs leading-relaxed text-[#4A524C] sm:text-sm">
                    Verified focus areas from your profile include{" "}
                    <strong className="text-[#1F2421]">
                      Data Structures &amp; Algorithms (DSA)
                    </strong>
                    ,{" "}
                    <strong className="text-[#1F2421]">
                      Software Development
                    </strong>
                    , and{" "}
                    <strong className="text-[#1F2421]">AI/ML</strong>.
                  </p>
                  <p className="mt-3 border border-dashed border-[#8B6240]/40 bg-[#EFE7D8] p-3 font-mono text-[11px] leading-relaxed text-[#4A524C]">
                    [EDITABLE PLACEHOLDER — Add specific university course codes,
                    current CGPA (optional), or dean&apos;s/academic honors in
                    src/components/sections/Screen03Journey.tsx]
                  </p>
                </div>
              </div>
            </motion.div>
          )}

          {/* B. EXPERIENCE */}
          {activeDivision === "experience" && (
            <motion.div
              key="experience"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.22 }}
              className="grid gap-8 lg:grid-cols-12"
            >
              <div className="lg:col-span-8">
                <ol className="relative space-y-6 border-l border-[#2E4F3E]/40">
                  <TimelineMilestone
                    period="February 2026 – April 2026 (3 months)"
                    title="Data Science Intern"
                    subtitle="Krutanic · India"
                    description="Completed a 3-month Data Science Internship verified on LinkedIn, building practical grounding in data-science workflows and analytical problem-solving."
                    trackLabel="B · Internship"
                    accent="green"
                  />
                </ol>
              </div>

              <div className="campus-sheet architectural-corner flex flex-col justify-between p-6 lg:col-span-4">
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#2E4F3E]">
                      Internship Details
                    </span>
                    <PlaceholderNotice label="Editable Fields" compact />
                  </div>
                  <p className="text-xs leading-relaxed text-[#4A524C]">
                    Verified facts shown: Organization (Krutanic), Role (Data
                    Science Intern), and Dates (Feb–Apr 2026).
                  </p>
                  <p className="border border-dashed border-[#8B6240]/40 bg-[#EFE7D8] p-3 font-mono text-[11px] leading-relaxed text-[#4A524C]">
                    [EDITABLE PLACEHOLDER — Add specific project deliverables,
                    tools/libraries used, and measurable outcomes from Krutanic
                    once ready.]
                  </p>
                </div>
              </div>
            </motion.div>
          )}

          {/* C. BEYOND THE CLASSROOM */}
          {activeDivision === "beyond" && (
            <motion.div
              key="beyond"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.22 }}
            >
              <ol className="relative space-y-5 border-l border-[#C65D3B]/40">
                <TimelineMilestone
                  period="December 2026 – Present"
                  title="CampusCrew Ambassador"
                  subtitle="CampusCrew (Organization & Achievements Editable)"
                  description="Serving as CampusCrew Ambassador. [EDITABLE PLACEHOLDER — Add specific campus outreach responsibilities, events hosted, and measurable impact when available.]"
                  trackLabel="Beyond Classroom · Ambassador"
                  accent="terracotta"
                  action={<PlaceholderNotice label="Details Editable" compact />}
                />
                <TimelineMilestone
                  period="May 2026 – September 2026 (5 months)"
                  title="Contributor — GirlScript Summer of Code (GSSoC)"
                  subtitle="Open Source"
                  description="Selected contributor learning and contributing to open-source projects, practicing GitHub workflows (issues, commits, pull requests), problem-solving, and developer community collaboration."
                  trackLabel="Open Source"
                  accent="green"
                />
                <TimelineMilestone
                  period="October 2026 – Present"
                  title="Web Development Member"
                  subtitle="Machine Learning Club VIT-AP · India"
                  description="Building and supporting web development initiatives inside the Machine Learning Club VIT-AP."
                  trackLabel="Technical Community"
                  accent="terracotta"
                />
                <TimelineMilestone
                  period="July 2026 – December 2026 (6 months)"
                  title="Member Technical"
                  subtitle="VIT ACM Student Chapter"
                  description="Participated as a technical member within the VIT ACM Student Chapter."
                  trackLabel="Technical Chapter"
                  accent="green"
                />
                <TimelineMilestone
                  period="October 2025 – Present"
                  title="Team Member"
                  subtitle="CSI Chapter VIT · India"
                  description="Actively participating in organizing and attending technical workshops, coding events, and knowledge-sharing sessions while strengthening programming and AI/ML skills."
                  trackLabel="Technical Community"
                  accent="terracotta"
                />
              </ol>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
