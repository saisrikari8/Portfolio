"use client";

import { ReactNode } from "react";
import { ArrowLeft, Compass } from "lucide-react";
import { CHAPTERS, useExperience } from "@/components/motion/ExperienceContext";

/**
 * Coordinates visibility of the editorial chapter layers when the visitor switches into
 * full-screen 3D "Explore 3D Campus" aerial overview mode.
 */
export default function CampusStageShell({ children }: { children: ReactNode }) {
  const { isCampusOverview, setCampusOverview, hoveredLandmark, activeChapter } =
    useExperience();

  const displayChapter =
    hoveredLandmark !== null
      ? CHAPTERS[hoveredLandmark]
      : CHAPTERS[activeChapter] ?? CHAPTERS[0];

  return (
    <div className="relative">
      {isCampusOverview && (
        <div className="no-print fixed top-20 left-1/2 z-40 flex w-[92%] max-w-2xl -translate-x-1/2 flex-wrap items-center justify-between gap-3 border border-[#8B6240]/35 bg-[#FAF6EE]/95 px-4 py-3 shadow-xl backdrop-blur-md">
          <div className="flex items-center gap-2.5">
            <Compass className="h-4 w-4 text-[#C65D3B]" />
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#C65D3B]">
                3D Campus Overview · {displayChapter.landmark}
              </p>
              <p className="text-xs text-[#4A524C]">
                Hover or click any building in 3D (or on the minimap) to enter that chapter.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setCampusOverview(false)}
            className="inline-flex items-center gap-1.5 bg-[#2E4F3E] px-3.5 py-2 font-mono text-[10px] uppercase tracking-[0.14em] text-[#FAF6EE] transition-colors hover:bg-[#C65D3B]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Return to Chapter</span>
          </button>
        </div>
      )}

      <div
        className={`transition-opacity duration-300 ${
          isCampusOverview ? "pointer-events-none opacity-0" : "opacity-100"
        }`}
      >
        {children}
      </div>
    </div>
  );
}
