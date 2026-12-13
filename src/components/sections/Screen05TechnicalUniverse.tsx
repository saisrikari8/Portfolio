"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Orbit } from "lucide-react";
import { TECHNICAL_UNIVERSE } from "@/data/universe";
import SectionHeading from "@/components/ui/SectionHeading";
import OrbitalBackground from "@/components/visuals/OrbitalBackground";
import TechnologyNode from "@/components/ui/TechnologyNode";

const CONSTELLATION_COORDS: { x: number; y: number }[] = [
  { x: 200, y: 52 },
  { x: 315, y: 108 },
  { x: 344, y: 233 },
  { x: 264, y: 334 },
  { x: 136, y: 334 },
  { x: 56, y: 233 },
  { x: 85, y: 108 },
];

export default function Screen05TechnicalUniverse() {
  const [selectedId, setSelectedId] = useState<string>(TECHNICAL_UNIVERSE[0].id);
  const [selectedNodeName, setSelectedNodeName] = useState<string>(
    TECHNICAL_UNIVERSE[0].nodes[0].name
  );

  const activeCategory =
    TECHNICAL_UNIVERSE.find((c) => c.id === selectedId) ?? TECHNICAL_UNIVERSE[0];

  const handleSelectCategory = (id: string) => {
    setSelectedId(id);
    const cat = TECHNICAL_UNIVERSE.find((c) => c.id === id);
    if (cat?.nodes[0]) {
      setSelectedNodeName(cat.nodes[0].name);
    }
  };

  const handleSelectConnected = (targetName: string) => {
    for (const cat of TECHNICAL_UNIVERSE) {
      const match = cat.nodes.find((n) => n.name === targetName);
      if (match) {
        setSelectedId(cat.id);
        setSelectedNodeName(match.name);
        return;
      }
    }
  };

  return (
    <section
      id="universe"
      data-chapter="4"
      aria-labelledby="universe-heading"
      className="relative z-10 overflow-hidden border-b border-[#1F2421]/10 bg-[#EFE7D8]/82 py-24 backdrop-blur-[2px] sm:py-32"
    >
      <OrbitalBackground variant="universe" />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          id="universe-heading"
          index="05"
          chapter="THE ENGINEERING UNIVERSE"
          sublabel="ENGINEERING WORKSHOP"
          title="Connected Technical Systems"
          aside="Hover or select any technology node to inspect its practical engineering usage, linked projects, and connected systems."
        />

        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          {/* Interactive Architectural Constellation Map */}
          <div className="campus-sheet architectural-corner p-5 sm:p-6 lg:col-span-5">
            <div className="mb-4 flex items-center justify-between border-b border-[#1F2421]/10 pb-3">
              <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#2E4F3E]">
                <Orbit className="h-4 w-4 text-[#C65D3B]" />
                <span>Workshop Constellation</span>
              </span>
              <span className="font-mono text-[11px] text-[#6B655B]">
                7 Domains
              </span>
            </div>

            <div className="mb-5 border border-[#8B6240]/20 bg-[#EFE7D8]/90 p-3">
              <svg
                viewBox="0 0 400 400"
                className="mx-auto h-64 w-full max-w-[300px]"
                role="img"
                aria-label="Interactive constellation of 7 engineering domains"
              >
                <circle
                  cx="200"
                  cy="200"
                  r="148"
                  fill="none"
                  stroke="rgba(46,79,62,0.25)"
                  strokeWidth="1"
                  strokeDasharray="3 5"
                />
                <circle
                  cx="200"
                  cy="200"
                  r="94"
                  fill="none"
                  stroke="rgba(198,93,59,0.22)"
                  strokeWidth="1"
                />

                {CONSTELLATION_COORDS.map((pt, idx) => {
                  const nextPt =
                    CONSTELLATION_COORDS[(idx + 1) % CONSTELLATION_COORDS.length];
                  const isActive = TECHNICAL_UNIVERSE[idx]?.id === selectedId;
                  return (
                    <g key={idx}>
                      <line
                        x1="200"
                        y1="200"
                        x2={pt.x}
                        y2={pt.y}
                        stroke={isActive ? "#C65D3B" : "rgba(139,98,64,0.28)"}
                        strokeWidth={isActive ? "1.8" : "0.9"}
                      />
                      <line
                        x1={pt.x}
                        y1={pt.y}
                        x2={nextPt.x}
                        y2={nextPt.y}
                        stroke="rgba(46,79,62,0.22)"
                        strokeWidth="0.8"
                      />
                    </g>
                  );
                })}

                <circle
                  cx="200"
                  cy="200"
                  r="24"
                  fill="#FAF6EE"
                  stroke="#2E4F3E"
                  strokeWidth="1.4"
                />
                <text
                  x="200"
                  y="204"
                  textAnchor="middle"
                  fill="#1F2421"
                  fontSize="9"
                  fontWeight="bold"
                  fontFamily="monospace"
                >
                  SSS
                </text>

                {TECHNICAL_UNIVERSE.map((cat, idx) => {
                  const pt = CONSTELLATION_COORDS[idx];
                  if (!pt) return null;
                  const active = cat.id === selectedId;
                  return (
                    <g
                      key={cat.id}
                      onClick={() => handleSelectCategory(cat.id)}
                      className="cursor-pointer"
                    >
                      {active && (
                        <circle
                          cx={pt.x}
                          cy={pt.y}
                          r="18"
                          fill="rgba(198,93,59,0.16)"
                          stroke="#C65D3B"
                          strokeWidth="1"
                        />
                      )}
                      <circle
                        cx={pt.x}
                        cy={pt.y}
                        r={active ? "10" : "8"}
                        fill={active ? "#C65D3B" : "#FAF6EE"}
                        stroke={active ? "#1F2421" : "#2E4F3E"}
                        strokeWidth="1.2"
                      />
                      <text
                        x={pt.x}
                        y={pt.y + 3}
                        textAnchor="middle"
                        fill={active ? "#FAF6EE" : "#1F2421"}
                        fontSize="8"
                        fontWeight="bold"
                        fontFamily="monospace"
                      >
                        {idx + 1}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            <div
              role="tablist"
              aria-label="Engineering Universe Categories"
              className="grid gap-1.5 sm:grid-cols-2 lg:grid-cols-1"
            >
              {TECHNICAL_UNIVERSE.map((cat, idx) => {
                const active = cat.id === selectedId;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => handleSelectCategory(cat.id)}
                    className={`relative flex items-center justify-between border px-3.5 py-2.5 text-left transition-colors ${
                      active
                        ? "border-[#C65D3B] text-[#1F2421]"
                        : "border-[#8B6240]/20 bg-[#EFE7D8]/70 text-[#4A524C] hover:border-[#C65D3B]/45 hover:text-[#1F2421]"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="universe-active-bg"
                        className="absolute inset-0 bg-[#C65D3B]/12"
                        transition={{ type: "spring", stiffness: 360, damping: 32 }}
                      />
                    )}
                    <span className="relative z-10 flex items-center gap-3">
                      <span className="font-mono text-[11px] font-semibold text-[#C65D3B]">
                        0{idx + 1}
                      </span>
                      <span className="text-xs font-semibold sm:text-sm">
                        {cat.title}
                      </span>
                    </span>
                    <span className="relative z-10 font-mono text-[11px] text-[#6B655B]">
                      {cat.nodes.length}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Active Domain Nodes */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeCategory.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.22 }}
                className="campus-sheet architectural-corner p-6 sm:p-8"
              >
                <div className="border-b border-[#1F2421]/10 pb-5">
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#C65D3B]">
                    Active Domain Node
                  </p>
                  <h3 className="mt-1 font-display text-2xl font-bold text-[#1F2421] sm:text-3xl">
                    {activeCategory.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#4A524C]">
                    {activeCategory.tagline}
                  </p>
                </div>

                <div className="mt-6 space-y-4">
                  {activeCategory.nodes.map((node, index) => (
                    <TechnologyNode
                      key={node.name}
                      node={node}
                      index={index}
                      isSelected={selectedNodeName === node.name}
                      onSelect={() => setSelectedNodeName(node.name)}
                      onSelectConnected={handleSelectConnected}
                    />
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
