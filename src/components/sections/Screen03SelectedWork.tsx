"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Database,
  Layers,
  ShieldAlert,
  SlidersHorizontal,
  Timer,
  Wrench,
} from "lucide-react";
import { PROJECTS } from "@/data/projects";
import SectionHeading from "@/components/ui/SectionHeading";
import OrbitalBackground from "@/components/visuals/OrbitalBackground";
import ProjectFeature from "@/components/ui/ProjectFeature";

const VELTRIX_SCHEMAS = [
  {
    id: "core",
    title: "core",
    role: "Normalized Ledger & Entity Store",
    items: ["Vendors & counterparties", "Invoices & tax identifiers", "Payment trails"],
  },
  {
    id: "analytics",
    title: "analytics",
    role: "Risk Indicators & Anomaly Features",
    items: [
      "GST compliance discrepancies",
      "Input Tax Credit (ITC) mismatches",
      "Expense, revenue & network anomalies",
    ],
  },
  {
    id: "ground_truth",
    title: "ground_truth",
    role: "Benchmark & Synthetic Datasets",
    items: [
      "Synthetic compliance test cases",
      "Publicly available reference data",
      "Isolated indicator validation",
    ],
  },
  {
    id: "audit",
    title: "audit",
    role: "Provenance & Human Review Log",
    items: [
      "Explainable rule triggers",
      "Human reviewer dispositions",
      "Non-accusatory trace history",
    ],
  },
] as const;

const LAPTOP_SAMPLE_MODES = {
  coding: {
    label: "Coding · ₹75,000",
    topMatch: "HP Pavilion Plus 14",
    lowestStore: "Reliance Digital",
    price: "₹71,490",
    scoreBreakdown: ["+35 Within Budget", "+30 Coding Match", "+35 Priority Weight"],
  },
  gaming: {
    label: "Gaming · ₹75,000",
    topMatch: "HP Victus 16",
    lowestStore: "Flipkart",
    price: "₹67,990",
    scoreBreakdown: ["+35 Within Budget", "+30 Gaming Match", "+35 GPU/Perf Weight"],
  },
  creator: {
    label: "Creator · ₹1,50,000",
    topMatch: "ASUS ROG Zephyrus G14",
    lowestStore: "Flipkart",
    price: "₹1,45,990",
    scoreBreakdown: ["+35 Within Budget", "+30 Creator Match", "+49 Display Weight"],
  },
} as const;

const FOCUS_MODES = {
  pomodoro: { label: "Pomodoro", minutes: 25, baseXp: 75, focusNote: "Configurable timer interval" },
  deep_work: { label: "Deep Work", minutes: 45, baseXp: 135, focusNote: "Extended uninterrupted block" },
  sprint: { label: "Sprint", minutes: 15, baseXp: 45, focusNote: "SAVE ME emergency cram drill" },
} as const;

export default function Screen03SelectedWork() {
  const [activeSchema, setActiveSchema] = useState<(typeof VELTRIX_SCHEMAS)[number]["id"]>("core");
  const [rentSide, setRentSide] = useState<"renter" | "owner">("renter");
  const [laptopMode, setLaptopMode] = useState<keyof typeof LAPTOP_SAMPLE_MODES>("coding");
  const [focusMode, setFocusMode] = useState<keyof typeof FOCUS_MODES>("pomodoro");

  const veltrix = PROJECTS[0];
  const rentShare = PROJECTS[1];
  const laptopFinder = PROJECTS[2];
  const focusCannon = PROJECTS[3];

  const selectedSchemaObj =
    VELTRIX_SCHEMAS.find((s) => s.id === activeSchema) ?? VELTRIX_SCHEMAS[0];

  return (
    <section
      id="work"
      data-chapter="3"
      aria-labelledby="work-heading"
      className="relative z-10 overflow-hidden border-b border-[#1F2421]/10 bg-[#F5EFE4]/82 py-24 backdrop-blur-[2px] sm:py-32"
    >
      <OrbitalBackground variant="creations" />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          id="work-heading"
          index="04"
          chapter="THE CREATIONS"
          sublabel="INNOVATION CENTRE"
          title="Four Engineering Bays"
          aside="Each creation maintains its own architectural identity, interactive system visualization, verified stack, honest status, and dedicated case study."
        />

        <div className="space-y-12">
          {/* 01 / VELTRIX */}
          <ProjectFeature
            index={veltrix.index}
            name={veltrix.name}
            tagline={veltrix.tagline}
            category={veltrix.category}
            status={veltrix.status}
            summary={veltrix.summary}
            problemSummary={veltrix.problemSummary}
            honestyNote={veltrix.honestyNote}
            technologies={veltrix.technologies}
            slug={veltrix.slug}
            highlights={veltrix.highlights}
            challengeNote={veltrix.caseStudy.challenges[0]}
            futureNote={veltrix.caseStudy.futureImprovements[0]}
            repoUrl={veltrix.repoUrl}
            liveUrl={veltrix.liveUrl}
            visualModule={
              <div className="space-y-4">
                {/* Financial Transaction Relationship SVG */}
                <figure className="border border-[#8B6240]/25 bg-[#EFE7D8] p-3">
                  <svg
                    viewBox="0 0 360 150"
                    className="h-36 w-full"
                    role="img"
                    aria-label="VELTRIX transaction relationship and schema flow diagram"
                  >
                    <rect width="360" height="150" fill="#FAF6EE" />
                    <g stroke="rgba(139,98,64,0.35)" strokeWidth="1">
                      <line x1="65" y1="75" x2="145" y2="40" />
                      <line x1="65" y1="75" x2="145" y2="110" />
                      <line x1="145" y1="40" x2="225" y2="75" />
                      <line x1="145" y1="110" x2="225" y2="75" />
                      <line x1="225" y1="75" x2="300" y2="75" />
                    </g>
                    <circle cx="65" cy="75" r="14" fill="#2E4F3E" />
                    <circle cx="145" cy="40" r="12" fill="#D97736" />
                    <circle cx="145" cy="110" r="12" fill="#8B6240" />
                    <circle cx="225" cy="75" r="14" fill="#C65D3B" />
                    <rect x="282" y="59" width="38" height="32" fill="#EFE7D8" stroke="#2E4F3E" />
                    <text x="65" y="79" textAnchor="middle" fill="#FAF6EE" fontSize="8" fontFamily="monospace">CORE</text>
                    <text x="145" y="43" textAnchor="middle" fill="#FAF6EE" fontSize="7" fontFamily="monospace">GST</text>
                    <text x="145" y="113" textAnchor="middle" fill="#FAF6EE" fontSize="7" fontFamily="monospace">ITC</text>
                    <text x="225" y="79" textAnchor="middle" fill="#FAF6EE" fontSize="7" fontFamily="monospace">RISK</text>
                    <text x="301" y="78" textAnchor="middle" fill="#1F2421" fontSize="7" fontFamily="monospace">AUDIT</text>
                  </svg>
                  <figcaption className="mt-2 font-mono text-[10px] uppercase tracking-[0.14em] text-[#6B655B]">
                    Conceptual Schema &amp; Risk Indicator Network (UI In Development)
                  </figcaption>
                </figure>

                {/* Interactive PostgreSQL 4-Schema Explorer */}
                <div className="border border-[#8B6240]/30 bg-[#FAF6EE] p-5">
                  <div className="mb-4 flex items-center justify-between border-b border-[#1F2421]/10 pb-3">
                    <div className="flex items-center gap-2 font-mono text-xs font-semibold text-[#2E4F3E]">
                      <Database className="h-4 w-4 text-[#C65D3B]" />
                      <span>PostgreSQL Initiated Schemas</span>
                    </div>
                    <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#6B655B]">
                      Python + R Hybrid
                    </span>
                  </div>

                  <div
                    role="tablist"
                    aria-label="VELTRIX PostgreSQL Schemas"
                    className="grid grid-cols-2 gap-2 sm:grid-cols-4"
                  >
                    {VELTRIX_SCHEMAS.map((schema) => {
                      const selected = schema.id === activeSchema;
                      return (
                        <button
                          key={schema.id}
                          type="button"
                          role="tab"
                          aria-selected={selected}
                          onClick={() => setActiveSchema(schema.id)}
                          className={`relative border px-3 py-2 text-left font-mono text-xs transition-colors ${
                            selected
                              ? "border-[#C65D3B] text-[#1F2421]"
                              : "border-[#8B6240]/25 bg-[#EFE7D8] text-[#4A524C] hover:text-[#1F2421]"
                          }`}
                        >
                          {selected && (
                            <motion.span
                              layoutId="veltrix-schema-tab"
                              className="absolute inset-0 bg-[#C65D3B]/15"
                              transition={{ type: "spring", stiffness: 360, damping: 30 }}
                            />
                          )}
                          <span className="relative z-10 block font-semibold">
                            {schema.title}
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  <AnimatePresence mode="wait">
                    <motion.div
                      key={selectedSchemaObj.id}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.18 }}
                      className="mt-4 border border-[#8B6240]/20 bg-[#EFE7D8]/75 p-4"
                    >
                      <p className="font-mono text-[11px] uppercase tracking-[0.15em] text-[#C65D3B]">
                        schema.{selectedSchemaObj.title}
                      </p>
                      <h4 className="mt-1 font-display text-base font-bold text-[#1F2421]">
                        {selectedSchemaObj.role}
                      </h4>
                      <ul className="mt-3 space-y-2">
                        {selectedSchemaObj.items.map((item) => (
                          <li
                            key={item}
                            className="flex items-center gap-2 text-xs text-[#4A524C]"
                          >
                            <span className="h-1.5 w-1.5 rotate-45 bg-[#2E4F3E]" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </motion.div>
                  </AnimatePresence>

                  <div className="mt-4 flex items-center gap-2 font-mono text-[11px] text-[#6B655B]">
                    <ShieldAlert className="h-3.5 w-3.5 text-[#C65D3B]" />
                    <span>Outputs risk indicators for human compliance review</span>
                  </div>
                </div>
              </div>
            }
          />

          {/* 02 / RENT AND SHARE */}
          <ProjectFeature
            reverse
            index={rentShare.index}
            name={rentShare.name}
            tagline={rentShare.tagline}
            category={rentShare.category}
            status={rentShare.status}
            summary={rentShare.summary}
            problemSummary={rentShare.problemSummary}
            honestyNote={rentShare.honestyNote}
            technologies={rentShare.technologies}
            slug={rentShare.slug}
            highlights={rentShare.highlights}
            challengeNote={rentShare.caseStudy.challenges[0]}
            futureNote={rentShare.caseStudy.futureImprovements[0]}
            repoUrl={rentShare.repoUrl}
            liveUrl={rentShare.liveUrl}
            visualModule={
              <div className="border border-[#2E4F3E]/30 bg-[#FAF6EE] p-5 sm:p-6">
                <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-[#1F2421]/10 pb-3">
                  <div className="flex items-center gap-2 font-mono text-xs font-semibold text-[#2E4F3E]">
                    <Layers className="h-4 w-4 text-[#C65D3B]" />
                    <span>Dual-Sided Marketplace Flows</span>
                  </div>

                  <div className="flex border border-[#8B6240]/25 bg-[#EFE7D8] p-0.5">
                    {(["renter", "owner"] as const).map((side) => (
                      <button
                        key={side}
                        type="button"
                        onClick={() => setRentSide(side)}
                        className={`px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] transition-colors ${
                          rentSide === side
                            ? "bg-[#2E4F3E] text-[#FAF6EE]"
                            : "text-[#4A524C] hover:text-[#1F2421]"
                        }`}
                      >
                        {side === "renter" ? "Renter Journey" : "Owner & Admin"}
                      </button>
                    ))}
                  </div>
                </div>

                <AnimatePresence mode="wait">
                  {rentSide === "renter" ? (
                    <motion.div
                      key="renter"
                      initial={{ opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 8 }}
                      transition={{ duration: 0.2 }}
                      className="space-y-3"
                    >
                      <p className="text-xs text-[#4A524C]">
                        Exploratory flow for discovering cameras, power tools,
                        projectors, farm machinery, and event gear by day or week:
                      </p>
                      <div className="grid gap-2.5 sm:grid-cols-2">
                        {[
                          ["01. Search & Filters", "Category & availability discovery"],
                          ["02. Listing Inspection", "Daily/weekly rental terms & spec view"],
                          ["03. Booking Workflow", "Request, confirmation & scheduling states"],
                          ["04. Messaging", "Direct coordination with equipment owners"],
                        ].map(([title, desc]) => (
                          <div
                            key={title}
                            className="border border-[#2E4F3E]/25 bg-[#EFE7D8]/70 p-3"
                          >
                            <p className="font-mono text-[11px] font-semibold text-[#2E4F3E]">
                              {title}
                            </p>
                            <p className="mt-1 text-xs text-[#4A524C]">{desc}</p>
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="owner"
                      initial={{ opacity: 0, x: 8 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -8 }}
                      transition={{ duration: 0.2 }}
                      className="space-y-3"
                    >
                      <p className="text-xs text-[#4A524C]">
                        Supply-side and operational workflows designed around asset
                        monetization, governance, and equipment readiness:
                      </p>
                      <div className="grid gap-2.5 sm:grid-cols-2">
                        {[
                          ["Owner Dashboard", "Inventory listing & availability control"],
                          ["Authentication", "Role-aware access for owners & renters"],
                          ["Admin Workflows", "Marketplace moderation & conflict handling"],
                          ["Repair & Maintenance", "Servicing & asset lifecycle support"],
                        ].map(([title, desc]) => (
                          <div
                            key={title}
                            className="border border-[#C65D3B]/30 bg-[#EFE7D8]/70 p-3"
                          >
                            <p className="font-mono text-[11px] font-semibold text-[#C65D3B]">
                              {title}
                            </p>
                            <p className="mt-1 text-xs text-[#4A524C]">{desc}</p>
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                <div className="mt-4 flex items-center gap-2 font-mono text-[11px] text-[#6B655B]">
                  <Wrench className="h-3.5 w-3.5 text-[#2E4F3E]" />
                  <span>Base44 prototype · Screenshots not claimed; open live URL to inspect</span>
                </div>
              </div>
            }
          />

          {/* 03 / SMART LAPTOP FINDER */}
          <ProjectFeature
            index={laptopFinder.index}
            name={laptopFinder.name}
            tagline={laptopFinder.tagline}
            category={laptopFinder.category}
            status={laptopFinder.status}
            summary={laptopFinder.summary}
            problemSummary={laptopFinder.problemSummary}
            honestyNote={laptopFinder.honestyNote}
            technologies={laptopFinder.technologies}
            slug={laptopFinder.slug}
            highlights={laptopFinder.highlights}
            challengeNote={laptopFinder.caseStudy.challenges[0]}
            futureNote={laptopFinder.caseStudy.futureImprovements[0]}
            repoUrl={laptopFinder.repoUrl}
            liveUrl={laptopFinder.liveUrl}
            visualModule={
              <div className="border border-[#8B6240]/30 bg-[#FAF6EE] p-5 sm:p-6">
                <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-[#1F2421]/10 pb-3">
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[#C65D3B]">
                    <SlidersHorizontal className="h-3.5 w-3.5" />
                    <span>ES6 Weighted Scoring Snapshot</span>
                  </span>
                  <div className="flex gap-1.5">
                    {(Object.keys(LAPTOP_SAMPLE_MODES) as Array<keyof typeof LAPTOP_SAMPLE_MODES>).map(
                      (key) => (
                        <button
                          key={key}
                          type="button"
                          onClick={() => setLaptopMode(key)}
                          className={`border px-2.5 py-1 font-mono text-[10px] uppercase transition-colors ${
                            laptopMode === key
                              ? "border-[#C65D3B] bg-[#C65D3B] font-semibold text-[#FAF6EE]"
                              : "border-[#8B6240]/25 bg-[#EFE7D8] text-[#4A524C] hover:text-[#1F2421]"
                          }`}
                        >
                          {key}
                        </button>
                      )
                    )}
                  </div>
                </div>

                <div className="border border-[#8B6240]/25 bg-[#EFE7D8]/75 p-4">
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="font-mono text-[11px] text-[#4A524C]">
                      {LAPTOP_SAMPLE_MODES[laptopMode].label}
                    </span>
                    <span className="font-mono text-sm font-bold text-[#2E4F3E]">
                      {LAPTOP_SAMPLE_MODES[laptopMode].price}
                    </span>
                  </div>
                  <p className="mt-1.5 font-display text-lg font-bold text-[#1F2421]">
                    {LAPTOP_SAMPLE_MODES[laptopMode].topMatch}
                  </p>
                  <p className="font-mono text-[11px] text-[#C65D3B]">
                    Lowest catalog store: {LAPTOP_SAMPLE_MODES[laptopMode].lowestStore}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {LAPTOP_SAMPLE_MODES[laptopMode].scoreBreakdown.map((item) => (
                      <span
                        key={item}
                        className="border border-[#8B6240]/25 bg-[#FAF6EE] px-2.5 py-0.5 font-mono text-[10px] text-[#4A524C]"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>

                <p className="mt-4 font-mono text-[11px] text-[#6B655B]">
                  24-laptop Indian catalog · 6 store tiers · Simulated ±0.5% price sync
                </p>
              </div>
            }
          />

          {/* 04 / FOCUS CANNON */}
          <ProjectFeature
            reverse
            index={focusCannon.index}
            name={focusCannon.name}
            tagline={focusCannon.tagline}
            category={focusCannon.category}
            status={focusCannon.status}
            summary={focusCannon.summary}
            problemSummary={focusCannon.problemSummary}
            honestyNote={focusCannon.honestyNote}
            technologies={focusCannon.technologies}
            slug={focusCannon.slug}
            highlights={focusCannon.highlights}
            challengeNote={focusCannon.caseStudy.challenges[0]}
            futureNote={focusCannon.caseStudy.futureImprovements[0]}
            repoUrl={focusCannon.repoUrl}
            liveUrl={focusCannon.liveUrl}
            visualModule={
              <div className="border border-[#8B6240]/30 bg-[#FAF6EE] p-5 sm:p-6">
                <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-[#1F2421]/10 pb-3">
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[#2E4F3E]">
                    <Timer className="h-3.5 w-3.5 text-[#C65D3B]" />
                    <span>FocusEngine Telemetry</span>
                  </span>
                  <div className="flex gap-1.5">
                    {(Object.keys(FOCUS_MODES) as Array<keyof typeof FOCUS_MODES>).map(
                      (modeKey) => (
                        <button
                          key={modeKey}
                          type="button"
                          onClick={() => setFocusMode(modeKey)}
                          className={`border px-2.5 py-1 font-mono text-[10px] uppercase transition-colors ${
                            focusMode === modeKey
                              ? "border-[#2E4F3E] bg-[#2E4F3E] font-semibold text-[#FAF6EE]"
                              : "border-[#8B6240]/25 bg-[#EFE7D8] text-[#4A524C] hover:text-[#1F2421]"
                          }`}
                        >
                          {FOCUS_MODES[modeKey].label}
                        </button>
                      )
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-3 border border-[#8B6240]/25 bg-[#EFE7D8]/75 p-4 font-mono">
                  <div>
                    <span className="text-[10px] uppercase text-[#6B655B]">
                      Duration
                    </span>
                    <p className="mt-0.5 text-xl font-bold text-[#1F2421]">
                      {FOCUS_MODES[focusMode].minutes}m
                    </p>
                  </div>
                  <div>
                    <span className="text-[10px] uppercase text-[#6B655B]">
                      Base XP
                    </span>
                    <p className="mt-0.5 text-xl font-bold text-[#C65D3B]">
                      +{FOCUS_MODES[focusMode].baseXp}
                    </p>
                  </div>
                  <div>
                    <span className="text-[10px] uppercase text-[#6B655B]">
                      Routes
                    </span>
                    <p className="mt-0.5 text-xl font-bold text-[#2E4F3E]">
                      8 Pages
                    </p>
                  </div>
                  <p className="col-span-3 border-t border-[#1F2421]/10 pt-3 text-[11px] text-[#4A524C]">
                    {FOCUS_MODES[focusMode].focusNote} · Local fallback when Groq/Supabase keys are unset
                  </p>
                </div>
              </div>
            }
          />
        </div>
      </div>
    </section>
  );
}
