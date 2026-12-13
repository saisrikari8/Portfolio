"use client";

import { motion } from "framer-motion";
import { CHAPTERS, useExperience } from "@/components/motion/ExperienceContext";

export default function ChapterRail() {
  const { activeChapter, navigateToChapter } = useExperience();

  return (
    <nav
      aria-label="Campus Landmarks"
      className="no-print fixed top-1/2 right-5 z-40 hidden -translate-y-1/2 flex-col items-end gap-2.5 xl:flex"
    >
      {CHAPTERS.map((chapter) => {
        const isActive = activeChapter === chapter.index;
        return (
          <a
            key={chapter.id}
            href={chapter.anchor}
            onClick={(e) => {
              e.preventDefault();
              navigateToChapter(chapter.index);
            }}
            aria-label={`${chapter.subtitle} ${chapter.landmark}`}
            aria-current={isActive ? "location" : undefined}
            className="group flex items-center gap-2.5 py-0.5"
          >
            <span
              className={`font-mono text-[10px] uppercase tracking-[0.16em] transition-all duration-200 ${
                isActive
                  ? "translate-x-0 font-semibold text-[#C65D3B] opacity-100"
                  : "translate-x-1 text-[#6B655B] opacity-0 group-hover:translate-x-0 group-hover:text-[#1F2421] group-hover:opacity-100"
              }`}
            >
              {chapter.subtitle} · {chapter.landmark}
            </span>

            <span className="relative flex h-3 w-3 items-center justify-center">
              {isActive && (
                <motion.span
                  layoutId="chapter-rail-halo"
                  className="absolute inset-0 rounded-full border border-[#C65D3B] bg-[#C65D3B]/15"
                  transition={{ type: "spring", stiffness: 360, damping: 28 }}
                />
              )}
              <span
                className={`h-1.5 w-1.5 rounded-full transition-colors ${
                  isActive
                    ? "bg-[#C65D3B]"
                    : "bg-[#1F2421]/25 group-hover:bg-[#2E4F3E]"
                }`}
              />
            </span>
          </a>
        );
      })}
    </nav>
  );
}
