"use client";

import { useState } from "react";
import { Compass, Map as MapIcon, Minimize2, ArrowLeft } from "lucide-react";
import { CHAPTERS, useExperience } from "@/components/motion/ExperienceContext";

/**
 * Interactive architectural campus minimap & aerial-overview switcher.
 * Lets visitors see their position in THE INTERCONNECTED WORLD and jump to any landmark.
 */
export default function CampusMinimap() {
  const {
    activeChapter,
    isCampusOverview,
    setCampusOverview,
    navigateToChapter,
    hoveredLandmark,
  } = useExperience();
  const [collapsed, setCollapsed] = useState(false);

  const activeMeta = CHAPTERS[activeChapter] ?? CHAPTERS[0];
  const displayMeta =
    hoveredLandmark !== null ? CHAPTERS[hoveredLandmark] : activeMeta;

  return (
    <aside
      aria-label="Campus Navigation Map"
      className="no-print fixed right-4 bottom-4 z-50 sm:right-6 sm:bottom-6"
    >
      {collapsed ? (
        <button
          type="button"
          onClick={() => setCollapsed(false)}
          className="campus-sheet architectural-corner flex items-center gap-2 px-4 py-2.5 font-mono text-xs uppercase tracking-[0.16em] text-[#1F2421] transition-colors hover:border-[#C65D3B]"
        >
          <MapIcon className="h-4 w-4 text-[#C65D3B]" />
          <span>Campus Map ({activeMeta.subtitle})</span>
        </button>
      ) : (
        <div className="campus-sheet architectural-corner w-64 p-3.5 sm:w-72">
          <div className="mb-2.5 flex items-center justify-between border-b border-[#1F2421]/10 pb-2">
            <div className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-[#2E4F3E]">
              <Compass className="h-3.5 w-3.5 text-[#C65D3B]" />
              <span>Campus Minimap</span>
            </div>
            <button
              type="button"
              onClick={() => setCollapsed(true)}
              aria-label="Minimize campus minimap"
              className="p-1 text-[#6B655B] hover:text-[#1F2421]"
            >
              <Minimize2 className="h-3.5 w-3.5" />
            </button>
          </div>

          {/* Interactive Blueprint Map */}
          <div className="relative border border-[#8B6240]/20 bg-[#EFE7D8]/90 p-1.5">
            <svg
              viewBox="0 0 100 100"
              className="h-36 w-full"
              role="img"
              aria-label="Top-down map of the 8 campus buildings"
            >
              {/* Campus lawn & outer ring path */}
              <circle
                cx="50"
                cy="52"
                r="38"
                fill="rgba(90,125,101,0.12)"
                stroke="rgba(46,79,62,0.22)"
                strokeWidth="0.7"
                strokeDasharray="2 2"
              />
              {/* Radiating walkways from Open Courtyard (42,58) */}
              {CHAPTERS.slice(0, 7).map((ch) => (
                <line
                  key={ch.id}
                  x1={CHAPTERS[7].mapCoords.x}
                  y1={CHAPTERS[7].mapCoords.y}
                  x2={ch.mapCoords.x}
                  y2={ch.mapCoords.y}
                  stroke="rgba(139,98,64,0.3)"
                  strokeWidth="0.75"
                />
              ))}

              {/* Landmark Nodes */}
              {CHAPTERS.map((ch) => {
                const isActive = activeChapter === ch.index;
                const isHovered = hoveredLandmark === ch.index;
                return (
                  <g
                    key={ch.id}
                    onClick={() => navigateToChapter(ch.index)}
                    className="cursor-pointer"
                  >
                    {(isActive || isHovered) && (
                      <circle
                        cx={ch.mapCoords.x}
                        cy={ch.mapCoords.y}
                        r="6.2"
                        fill="rgba(198,93,59,0.2)"
                        stroke="#C65D3B"
                        strokeWidth="0.6"
                      />
                    )}
                    <circle
                      cx={ch.mapCoords.x}
                      cy={ch.mapCoords.y}
                      r={isActive ? "3.8" : "3.1"}
                      fill={
                        isActive
                          ? "#C65D3B"
                          : isHovered
                          ? "#D97736"
                          : "#2E4F3E"
                      }
                      stroke="#FAF6EE"
                      strokeWidth="0.7"
                    />
                    <text
                      x={ch.mapCoords.x}
                      y={ch.mapCoords.y + 1.1}
                      textAnchor="middle"
                      fill="#FAF6EE"
                      fontSize="3"
                      fontWeight="bold"
                      fontFamily="monospace"
                    >
                      {ch.index + 1}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          {/* Current / Hovered Landmark Readout */}
          <div className="mt-2.5 flex items-baseline justify-between gap-2">
            <div className="min-w-0">
              <p className="truncate font-mono text-[10px] uppercase tracking-[0.14em] text-[#C65D3B]">
                {displayMeta.subtitle} · {displayMeta.label}
              </p>
              <p className="truncate font-display text-sm font-bold text-[#1F2421]">
                {displayMeta.landmark}
              </p>
            </div>
          </div>

          {/* Aerial Campus Overview Toggle */}
          <button
            type="button"
            onClick={() => setCampusOverview(!isCampusOverview)}
            className={`mt-2.5 flex w-full items-center justify-center gap-2 border px-3 py-2 font-mono text-[10px] uppercase tracking-[0.16em] transition-colors ${
              isCampusOverview
                ? "border-[#2E4F3E] bg-[#2E4F3E] text-[#FAF6EE]"
                : "border-[#C65D3B]/45 bg-[#C65D3B]/10 text-[#C65D3B] hover:bg-[#C65D3B] hover:text-[#FAF6EE]"
            }`}
          >
            {isCampusOverview ? (
              <>
                <ArrowLeft className="h-3.5 w-3.5" />
                <span>Return to Chapter View</span>
              </>
            ) : (
              <>
                <MapIcon className="h-3.5 w-3.5" />
                <span>Explore 3D Campus Map</span>
              </>
            )}
          </button>
        </div>
      )}
    </aside>
  );
}
