"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { EXPERIENCE_ENTRIES, ExperienceEntry } from "@/data/experience";
import SectionHeading from "@/components/ui/SectionHeading";
import OrbitalBackground from "@/components/visuals/OrbitalBackground";
import AchievementItem from "@/components/ui/AchievementItem";
import PlaceholderNotice from "@/components/ui/PlaceholderNotice";

const FILTERS = [
  "All",
  "Certifications",
  "Research",
  "Engineering",
  "Leadership",
  "Internships",
  "Education",
] as const;

export default function Screen07Experience() {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("All");

  const visibleEntries =
    filter === "All"
      ? EXPERIENCE_ENTRIES
      : EXPERIENCE_ENTRIES.filter((entry) => entry.category === filter);

  return (
    <section
      id="experience"
      data-chapter="6"
      aria-labelledby="experience-heading"
      className="relative z-10 overflow-hidden border-b border-[#1F2421]/10 bg-[#EFE7D8]/82 py-24 backdrop-blur-[2px] sm:py-32"
    >
      <OrbitalBackground variant="recognition" />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          id="experience-heading"
          index="07"
          chapter="RECOGNITION"
          sublabel="ACHIEVEMENT GALLERY"
          title="Verified Credentials & Recognition"
          aside={
            <div
              role="tablist"
              aria-label="Filter recognition categories"
              className="flex flex-wrap gap-1.5"
            >
              {FILTERS.map((item) => {
                const active = filter === item;
                return (
                  <button
                    key={item}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setFilter(item)}
                    className={`border px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] transition-colors ${
                      active
                        ? "border-[#C65D3B] bg-[#C65D3B] text-[#FAF6EE]"
                        : "border-[#8B6240]/25 bg-[#FAF6EE] text-[#4A524C] hover:text-[#1F2421]"
                    }`}
                  >
                    {item}
                  </button>
                );
              })}
            </div>
          }
        />

        <AnimatePresence mode="popLayout">
          <div className="space-y-4">
            {visibleEntries.map((entry: ExperienceEntry) => (
              <motion.div
                key={entry.id}
                layout
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
              >
                <AchievementItem
                  category={entry.category}
                  title={entry.title}
                  organization={entry.organization}
                  period={entry.period}
                  status={entry.status}
                  description={entry.description}
                  link={entry.link}
                />
              </motion.div>
            ))}
          </div>
        </AnimatePresence>

        <div className="mt-6 border border-dashed border-[#8B6240]/40 bg-[#FAF6EE]/85 p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#2E4F3E]">
              HackerRank, Competitive Programming &amp; Future Awards
            </span>
            <PlaceholderNotice label="Editable Credential Slot" compact />
          </div>
          <p className="mt-2 text-xs leading-relaxed text-[#4A524C]">
            [EDITABLE PLACEHOLDER — Add verified HackerRank badges, star ratings,
            profile URL, or hackathon awards in src/data/experience.ts once you
            supply your profile link or certificates.]
          </p>
        </div>
      </div>
    </section>
  );
}
