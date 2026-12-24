"use client";

import Link from "next/link";
import Image from "next/image";
import {
  ArrowLeft,
  ArrowRight,
  Briefcase,
  Compass,
  DoorOpen,
  FileDown,
  Footprints,
  Github,
  HelpCircle,
  Linkedin,
  LogOut,
  Map as MapIcon,
  MousePointerClick,
  Navigation,
  Route,
  SlidersHorizontal,
  Sparkles,
  Volume2,
  VolumeX,
  X,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { PROFILE } from "@/data/profile";
import {
  BUILDING_ORDER,
  CAMPUS_BUILDING_LIST,
  CAMPUS_SPACES,
  GUIDED_SEQUENCE,
} from "@/data/campusSpaces";
import {
  ProjectedLandmarkMarker,
  useExperience,
} from "@/components/motion/ExperienceContext";
import { CampusAmbientAudio } from "@/lib/ambientAudio";
import ExhibitInspectorContent from "@/components/campus/ExhibitInspectorContent";
import TouchJoystick from "@/components/campus/TouchJoystick";

/** Map world [-44..+44, -40..+36] cleanly into 0..100 minimap coordinates */
function worldToMinimap(wx: number, wz: number): { mx: number; my: number } {
  const mx = ((wx + 44) / 88) * 100;
  const my = ((wz + 40) / 76) * 100;
  return {
    mx: Math.max(6, Math.min(94, mx)),
    my: Math.max(6, Math.min(94, my)),
  };
}

export default function CampusHudOverlay() {
  const {
    mouseSensitivity,
    setMouseSensitivity,
    isPointerLocked,
    tutorialOpen,
    setTutorialOpen,
    explorationMode,
    viewState,
    activeSpace,
    currentZoneLabel,
    activeExhibitIndex,
    hoveredSpace,
    hoveredExhibit,
    isFloorPlanOpen,
    setFloorPlanOpen,
    isDirectoryOpen,
    setDirectoryOpen,
    webglReady,
    webglFailed,
    hudTelemetryRef,
    projectedMarkersRef,
    touchWalkRef,
    enterBuilding,
    enterRecruiterMode,
    teleportToLocalArea,
    startFreeExploration,
    startGuidedJourney,
    stepGuided,
    selectExhibit,
    exitToCampus,
    openEntranceHub,
  } = useExperience();

  const [showSettings, setShowSettings] = useState(false);
  const [ambienceOn, setAmbienceOn] = useState(false);
  const ambientAudioRef = useRef<CampusAmbientAudio | null>(null);

  const [telemetry, setTelemetry] = useState({ x: 0, z: 21, yaw: 0 });
  const [projectedMarkers, setProjectedMarkers] = useState<
    ProjectedLandmarkMarker[]
  >([]);

  useEffect(() => {
    const id = window.setInterval(() => {
      const t = hudTelemetryRef.current;
      setTelemetry({ x: t.x, z: t.z, yaw: t.yaw });
      setProjectedMarkers([...projectedMarkersRef.current]);
    }, 90);
    return () => window.clearInterval(id);
  }, [hudTelemetryRef, projectedMarkersRef]);

  useEffect(() => {
    return () => {
      ambientAudioRef.current?.dispose();
    };
  }, []);

  const toggleAmbience = () => {
    if (!ambientAudioRef.current) {
      ambientAudioRef.current = new CampusAmbientAudio();
    }
    setAmbienceOn(ambientAudioRef.current.toggle());
  };

  const space = CAMPUS_SPACES[activeSpace];
  const hoveredMeta = hoveredSpace ? CAMPUS_SPACES[hoveredSpace] : null;
  const guidedIdx = GUIDED_SEQUENCE.indexOf(activeSpace);
  const selectedExhibit =
    activeExhibitIndex !== null ? space.exhibits[activeExhibitIndex] : null;

  const isInsideAnyBuilding =
    (viewState === "interior" && activeSpace !== "entrance") ||
    currentZoneLabel.startsWith("Building");

  const playerMini = worldToMinimap(telemetry.x, telemetry.z);
  const yawDeg = (-telemetry.yaw * 180) / Math.PI;

  return (
    <div className="pointer-events-none fixed inset-0 z-30 flex flex-col justify-between pt-16 sm:pt-20">
      {/* ===================================================================== */}
      {/* SCREEN-PROJECTED ENTRANCE INDICATORS (Outdoors only)                  */}
      {/* ===================================================================== */}
      {viewState === "campus" && activeExhibitIndex === null && !isInsideAnyBuilding && (
        <div className="pointer-events-none fixed inset-0 z-20 overflow-hidden">
          {projectedMarkers
            .filter((m) => m.visible)
            .map((m) => {
              const isHov = hoveredSpace === m.spaceId;
              return (
                <button
                  key={m.spaceId}
                  type="button"
                  onClick={() => enterBuilding(m.spaceId, null)}
                  style={{ left: `${m.x}%`, top: `${m.y}%` }}
                  className={`pointer-events-auto absolute -translate-x-1/2 -translate-y-1/2 border px-2.5 py-1 shadow-md backdrop-blur-sm transition-transform ${
                    isHov
                      ? "scale-105 border-[#C65D3B] bg-[#C65D3B] text-[#FAF6EE]"
                      : "border-[#8B6240]/45 bg-[#FAF6EE]/90 text-[#1F2421] hover:border-[#C65D3B]"
                  }`}
                >
                  <span className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.12em]">
                    <DoorOpen className="h-3 w-3 shrink-0" />
                    <span className="font-semibold">
                      {m.numberLabel} {m.label}
                    </span>
                    <span className="opacity-75">{m.distance}m</span>
                  </span>
                </button>
              );
            })}
        </div>
      )}

      {/* ===================================================================== */}
      {/* CENTER RETICLE & RICH DESTINATION DISCOVERY TOOLTIP                   */}
      {/* ===================================================================== */}
      {viewState !== "welcome" && activeExhibitIndex === null && (
        <div className="pointer-events-none fixed inset-0 z-40 flex flex-col items-center justify-center">
          {isPointerLocked && (
            <div className="h-2.5 w-2.5 rounded-full border border-[#FAF6EE] bg-[#C65D3B] shadow" />
          )}

          {(hoveredExhibit || hoveredMeta) && (
            <div className="mt-4 max-w-xs border border-[#C65D3B]/60 bg-[#FAF6EE]/95 px-4 py-2.5 text-center shadow-xl backdrop-blur-md">
              {hoveredExhibit ? (
                <>
                  <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-[#C65D3B]">
                    {hoveredExhibit.sublabel}
                  </p>
                  <p className="mt-0.5 font-display text-sm font-bold text-[#1F2421]">
                    {hoveredExhibit.label}
                  </p>
                  <p className="mt-1 inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[#2E4F3E]">
                    <MousePointerClick className="h-3 w-3" />
                    <span>Click to Explore</span>
                  </p>
                </>
              ) : (
                hoveredMeta && (
                  <>
                    <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-[#C65D3B]">
                      {hoveredMeta.architecturalStyle}
                    </p>
                    <p className="mt-0.5 font-display text-sm font-bold text-[#1F2421]">
                      {hoveredMeta.title}
                    </p>
                    <p className="mt-0.5 text-[11px] text-[#4A524C]">
                      {hoveredMeta.subtitle}
                    </p>
                    <p className="mt-1 inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[#2E4F3E]">
                      <DoorOpen className="h-3 w-3" />
                      <span>Click to Enter</span>
                    </p>
                  </>
                )
              )}
            </div>
          )}
        </div>
      )}

      {/* ===================================================================== */}
      {/* TOP BAR (Current Location, Exit Button, Mouse-Look Hint, Controls)    */}
      {/* ===================================================================== */}
      <div className="flex flex-wrap items-start justify-between gap-3 px-4 sm:px-6">
        <div className="pointer-events-auto campus-sheet architectural-corner flex flex-wrap items-center gap-2.5 px-3 py-2">
          {isInsideAnyBuilding ? (
            <button
              type="button"
              onClick={exitToCampus}
              className="inline-flex items-center gap-1.5 bg-[#C65D3B] px-3 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#FAF6EE] transition-colors hover:bg-[#1F2421]"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span>EXIT BUILDING</span>
            </button>
          ) : (
            <Compass className="h-4 w-4 text-[#C65D3B]" />
          )}

          <div
            className={
              isInsideAnyBuilding ? "border-l border-[#8B6240]/25 pl-2.5" : ""
            }
          >
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#2E4F3E]">
              {viewState === "welcome"
                ? "Location: Main Courtyard Arrival"
                : viewState === "approaching"
                ? `Entering ${space.shortLabel}...`
                : `Location: ${currentZoneLabel}`}
            </p>
            <p className="text-[11px] text-[#4A524C]">
              {isPointerLocked
                ? "Mouse-Look Active · WASD moves along view · ESC unlocks mouse"
                : selectedExhibit
                ? `Inspecting: ${selectedExhibit.label} · Click "Resume Exploring" to walk`
                : "Click 3D view to activate Mouse-Look (or drag) · WASD to walk"}
            </p>
          </div>
        </div>

        {/* Directional Building Compass Strip (Outdoors quick orientation) */}
        {viewState === "campus" && !isInsideAnyBuilding && (
          <div className="pointer-events-auto campus-sheet hidden items-center gap-2 px-3 py-1.5 xl:flex">
            <Navigation className="h-3.5 w-3.5 text-[#2E4F3E]" />
            {projectedMarkers.map((m) => (
              <button
                key={m.spaceId}
                type="button"
                onClick={() => enterBuilding(m.spaceId, null)}
                className="inline-flex items-center gap-1 border border-[#8B6240]/20 bg-[#FAF6EE] px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.1em] text-[#1F2421] hover:border-[#C65D3B]"
              >
                <span
                  style={{
                    transform: `rotate(${(m.angleRad * 180) / Math.PI}deg)`,
                  }}
                  className="inline-block text-[#C65D3B]"
                >
                  ↑
                </span>
                <span>{m.label}</span>
              </button>
            ))}
          </div>
        )}

        {/* Right Controls: Tutorial, Sensitivity, Ambience, Guided Stepper */}
        <div className="pointer-events-auto ml-auto flex flex-wrap items-center gap-2">
          {viewState !== "welcome" && (
            <>
              <button
                type="button"
                onClick={() => setTutorialOpen(!tutorialOpen)}
                aria-label="Toggle controls tutorial"
                className={`campus-sheet inline-flex items-center gap-1.5 px-2.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.12em] transition-colors ${
                  tutorialOpen
                    ? "border-[#2E4F3E] text-[#2E4F3E]"
                    : "text-[#4A524C] hover:border-[#C65D3B]"
                }`}
              >
                <HelpCircle className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Guide</span>
              </button>

              <div className="relative">
                <button
                  type="button"
                  onClick={() => setShowSettings((s) => !s)}
                  aria-expanded={showSettings}
                  className={`campus-sheet inline-flex items-center gap-1.5 px-2.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.12em] transition-colors ${
                    showSettings
                      ? "border-[#C65D3B] text-[#C65D3B]"
                      : "text-[#1F2421] hover:border-[#C65D3B]"
                  }`}
                >
                  <SlidersHorizontal className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">Sensitivity</span>
                </button>

                {showSettings && (
                  <div className="campus-sheet architectural-corner absolute top-11 right-0 z-50 w-64 space-y-2.5 p-3.5 shadow-2xl">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#2E4F3E]">
                        Mouse Sensitivity
                      </span>
                      <span className="font-mono text-[10px] text-[#C65D3B]">
                        {mouseSensitivity.toFixed(1)}x
                      </span>
                    </div>
                    <input
                      type="range"
                      min="0.2"
                      max="2.5"
                      step="0.1"
                      value={mouseSensitivity}
                      onChange={(e) =>
                        setMouseSensitivity(parseFloat(e.target.value))
                      }
                      aria-label="Mouse look sensitivity"
                      className="w-full accent-[#C65D3B]"
                    />
                  </div>
                )}
              </div>
            </>
          )}

          <button
            type="button"
            onClick={enterRecruiterMode}
            className="inline-flex items-center gap-1.5 border border-[#C65D3B]/45 bg-[#FAF6EE] px-2.5 py-1.5 font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-[#C65D3B] transition-colors hover:bg-[#C65D3B] hover:text-[#FAF6EE]"
          >
            <Briefcase className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Recruiter Mode</span>
          </button>

          <button
            type="button"
            onClick={toggleAmbience}
            aria-label={ambienceOn ? "Mute nature ambience" : "Enable nature ambience"}
            className={`campus-sheet inline-flex items-center gap-1.5 px-2.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.12em] transition-colors ${
              ambienceOn
                ? "border-[#2E4F3E] text-[#2E4F3E]"
                : "text-[#4A524C] hover:border-[#C65D3B]"
            }`}
          >
            {ambienceOn ? (
              <Volume2 className="h-3.5 w-3.5" />
            ) : (
              <VolumeX className="h-3.5 w-3.5" />
            )}
            <span className="hidden sm:inline">
              {ambienceOn ? "Ambience On" : "Ambience"}
            </span>
          </button>

          {viewState === "interior" && (
            <div className="campus-sheet flex items-center gap-1 px-2 py-1">
              <button
                type="button"
                onClick={() => stepGuided(-1)}
                title="Previous building"
                className="inline-flex items-center gap-1 px-2 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-[#1F2421] hover:text-[#C65D3B]"
              >
                <ArrowLeft className="h-3 w-3" />
                <span className="hidden sm:inline">Prev</span>
              </button>
              <span className="font-mono text-[10px] text-[#6B655B]">
                {guidedIdx + 1}/{GUIDED_SEQUENCE.length}
              </span>
              <button
                type="button"
                onClick={() => stepGuided(1)}
                title="Next building"
                className="inline-flex items-center gap-1 px-2 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-[#1F2421] hover:text-[#C65D3B]"
              >
                <span className="hidden sm:inline">Next</span>
                <ArrowRight className="h-3 w-3" />
              </button>
            </div>
          )}
        </div>
      </div>

      {/* ===================================================================== */}
      {/* CENTER / BOTTOM OVERLAY                                               */}
      {/* ===================================================================== */}
      <div className="relative flex flex-1 items-end justify-between gap-4 overflow-hidden px-4 pb-4 sm:px-6 sm:pb-6">
        {/* WELCOME ARRIVAL CARD */}
        {viewState === "welcome" && (
          <div className="pointer-events-auto campus-sheet architectural-corner w-full max-w-xl p-5 sm:p-7">
            <div className="flex flex-wrap items-center gap-4">
              <Image
                src={PROFILE.avatar.src}
                alt={PROFILE.avatar.alt}
                width={56}
                height={64}
                unoptimized
                className="h-16 w-14 shrink-0 border border-[#8B6240]/35 object-cover"
              />
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#C65D3B]">
                  {PROFILE.conceptName} · Interactive 3D Campus
                </p>
                <h1 className="mt-1 font-display text-2xl font-bold tracking-tight text-[#1F2421] sm:text-3xl">
                  {PROFILE.name}
                </h1>
                <p className="text-xs font-semibold text-[#2E4F3E]">
                  Computer Science Engineering Student · {PROFILE.education.institution}
                </p>
              </div>
            </div>

            <p className="mt-4 text-xs leading-relaxed text-[#4A524C] sm:text-sm">
              {PROFILE.heroStatement} Explore the campus freely with{" "}
              <strong className="text-[#1F2421]">Mouse-Look + WASD</strong>, click any building entrance to walk inside, or start the Guided Journey.
            </p>

            <div className="mt-5 flex flex-wrap gap-2.5">
              <button
                type="button"
                onClick={startFreeExploration}
                className="inline-flex items-center gap-2 bg-[#2E4F3E] px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.15em] text-[#FAF6EE] transition-colors hover:bg-[#C65D3B]"
              >
                <Footprints className="h-4 w-4" />
                <span>Explore Campus</span>
              </button>

              <button
                type="button"
                onClick={startGuidedJourney}
                className="inline-flex items-center gap-2 border border-[#C65D3B] bg-[#C65D3B] px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.15em] text-[#FAF6EE] transition-colors hover:border-[#1F2421] hover:bg-[#1F2421]"
              >
                <Route className="h-4 w-4" />
                <span>Guided Journey</span>
              </button>

              <Link
                href="/resume"
                className="inline-flex items-center gap-1.5 border border-[#8B6240]/35 bg-[#FAF6EE] px-3.5 py-2.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[#1F2421] hover:border-[#C65D3B]"
              >
                <FileDown className="h-3.5 w-3.5 text-[#C65D3B]" />
                <span>Résumé</span>
              </Link>
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-1.5 border-t border-[#8B6240]/15 pt-3.5">
              <span className="mr-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[#6B655B]">
                Direct Entry:
              </span>
              {CAMPUS_BUILDING_LIST.map((b) => (
                <button
                  key={b.id}
                  type="button"
                  onClick={() => enterBuilding(b.id, null)}
                  className="border border-[#8B6240]/25 bg-[#FAF6EE]/90 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.1em] text-[#1F2421] transition-colors hover:border-[#C65D3B] hover:text-[#C65D3B]"
                >
                  {b.numberLabel} {b.shortLabel}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* CORNER MINIMAP + CONTROLS TUTORIAL + ROOM EXHIBITS (When exploring) */}
        {viewState !== "welcome" && activeExhibitIndex === null && (
          <div className="flex w-full flex-wrap items-end justify-between gap-3">
            {/* Left Stack: Compact SVG Minimap & Optional 4-Line Controls Tutorial */}
            <div className="pointer-events-auto flex flex-wrap items-end gap-3">
              {/* Interactive Campus Minimap (Tablet/Laptop; mobile uses Floor Plan button) */}
              <div className="campus-sheet architectural-corner hidden p-2.5 sm:block">
                <div className="mb-1.5 flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.14em] text-[#2E4F3E]">
                  <span>Minimap</span>
                  <span className="text-[#C65D3B]">
                    {isInsideAnyBuilding ? space.numberLabel : "COURTYARD"}
                  </span>
                </div>
                <svg
                  viewBox="0 0 100 100"
                  className="h-24 w-24 border border-[#8B6240]/25 bg-[#EFE7D8] sm:h-32 sm:w-32"
                  role="img"
                  aria-label="Live Campus Minimap"
                >
                  {/* Courtyard walkways & canal */}
                  <line
                    x1="50"
                    y1="14"
                    x2="50"
                    y2="86"
                    stroke="#C5BEB0"
                    strokeWidth="6"
                  />
                  <line
                    x1="18"
                    y1="47"
                    x2="82"
                    y2="47"
                    stroke="#C5BEB0"
                    strokeWidth="4"
                  />
                  <line
                    x1="18"
                    y1="76"
                    x2="82"
                    y2="76"
                    stroke="#C5BEB0"
                    strokeWidth="4"
                  />
                  <rect x="48" y="30" width="4" height="28" fill="#45736E" opacity="0.6" />

                  {/* Clickable Building Nodes */}
                  {GUIDED_SEQUENCE.map((id) => {
                    const s = CAMPUS_SPACES[id];
                    const pos = worldToMinimap(s.position[0], s.position[2]);
                    const isCurr = activeSpace === id && isInsideAnyBuilding;
                    return (
                      <g
                        key={id}
                        className="cursor-pointer"
                        onClick={() =>
                          enterBuilding(id, id === "entrance" ? 0 : null)
                        }
                      >
                        <rect
                          x={pos.mx - 8}
                          y={pos.my - 5}
                          width="16"
                          height="10"
                          rx="1.5"
                          fill={isCurr ? "#C65D3B" : "#FAF6EE"}
                          stroke={s.accentHex}
                          strokeWidth="1.2"
                        />
                        <text
                          x={pos.mx}
                          y={pos.my + 2}
                          textAnchor="middle"
                          fontSize="5"
                          fontFamily="monospace"
                          fill={isCurr ? "#FAF6EE" : "#1F2421"}
                        >
                          {s.numberLabel}
                        </text>
                      </g>
                    );
                  })}

                  {/* Player Position Dot & Look Direction Cone */}
                  <g
                    transform={`translate(${playerMini.mx}, ${playerMini.my}) rotate(${yawDeg})`}
                  >
                    <path
                      d="M0,0 L-6,-12 L6,-12 Z"
                      fill="rgba(198,93,59,0.34)"
                    />
                    <circle
                      cx="0"
                      cy="0"
                      r="3"
                      fill="#C65D3B"
                      stroke="#FAF6EE"
                      strokeWidth="1"
                    />
                  </g>
                </svg>
              </div>

              {/* Analog Touch Movement Joystick (Mobile & Tablet Viewports) */}
              <TouchJoystick touchWalkRef={touchWalkRef} />

              {/* Initial Dismissible & Reopenable 4-Rule Tutorial Card */}
              {tutorialOpen && (
                <div className="campus-sheet architectural-corner hidden max-w-xs p-3.5 sm:block">
                  <div className="mb-2 flex items-center justify-between border-b border-[#8B6240]/20 pb-1.5">
                    <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#2E4F3E]">
                      Controls Guide
                    </span>
                    <button
                      type="button"
                      onClick={() => setTutorialOpen(false)}
                      aria-label="Close tutorial"
                      className="text-[#4A524C] hover:text-[#1F2421]"
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>
                  </div>
                  <ul className="space-y-1 font-mono text-[10px] text-[#1F2421]">
                    <li>
                      <strong className="text-[#C65D3B]">MOUSE</strong> — Look around (click 3D view)
                    </li>
                    <li>
                      <strong className="text-[#C65D3B]">WASD</strong> — Move along view direction
                    </li>
                    <li>
                      <strong className="text-[#C65D3B]">LEFT CLICK</strong> — Interact / Enter doors
                    </li>
                    <li>
                      <strong className="text-[#C65D3B]">ESC</strong> — Release mouse cursor
                    </li>
                  </ul>
                </div>
              )}
            </div>

            {/* Right Inside Building: Room Areas & Interactive Exhibit List */}
            {(viewState === "interior" || isInsideAnyBuilding) && (
              <div className="pointer-events-auto campus-sheet architectural-corner ml-auto max-w-2xl space-y-2 p-3">
                {space.areas.length > 0 && (
                  <div className="flex flex-wrap items-center gap-1.5 border-b border-[#8B6240]/15 pb-2">
                    <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-[#6B655B]">
                      Room Areas:
                    </span>
                    {space.areas.map((area) => (
                      <button
                        key={area.name}
                        type="button"
                        onClick={() =>
                          teleportToLocalArea(
                            space.id,
                            area.localSpawn,
                            space.interiorLocalTarget
                          )
                        }
                        className="border border-[#8B6240]/25 bg-[#EFE7D8]/70 px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.1em] text-[#2E4F3E] hover:border-[#C65D3B]"
                      >
                        {area.name}
                      </button>
                    ))}
                  </div>
                )}

                <div>
                  <div className="mb-1.5 flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#C65D3B]">
                    <MousePointerClick className="h-3.5 w-3.5" />
                    <span>Click Any 3D Exhibit in Room (or Select Station):</span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {space.exhibits.map((ex, idx) => (
                      <button
                        key={ex.id}
                        type="button"
                        onClick={() => selectExhibit(idx)}
                        className="border border-[#8B6240]/35 bg-[#FAF6EE] px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.1em] text-[#1F2421] transition-colors hover:border-[#2E4F3E] hover:bg-[#2E4F3E] hover:text-[#FAF6EE]"
                      >
                        {ex.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* INTERACTIVE EXHIBIT OVERLAY */}
        {activeExhibitIndex !== null && (
          <div className="pointer-events-auto ml-auto flex max-h-[60vh] w-full flex-col border border-[#8B6240]/35 bg-[#FAF6EE]/96 shadow-2xl backdrop-blur-md md:max-h-[calc(100vh-11rem)] md:w-[440px] lg:w-[490px]">
            <div className="border-b border-[#8B6240]/20 bg-[#EFE7D8]/90 px-4 py-3">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#2E4F3E]">
                  {space.shortLabel} · Exhibit {activeExhibitIndex + 1}/{space.exhibits.length}
                </span>
                <div className="flex items-center gap-2">
                  {explorationMode === "guided" && (
                    <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-[#C65D3B]">
                      Guided Mode
                    </span>
                  )}
                  <button
                    type="button"
                    onClick={() => selectExhibit(null)}
                    className="inline-flex items-center gap-1 border border-[#8B6240]/35 bg-[#FAF6EE] px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-[#1F2421] hover:border-[#C65D3B] hover:text-[#C65D3B]"
                  >
                    <X className="h-3 w-3" />
                    <span>Resume Exploring</span>
                  </button>
                </div>
              </div>

              <div className="mt-2 flex flex-wrap gap-1.5">
                {space.exhibits.map((ex, idx) => {
                  const isActive = idx === activeExhibitIndex;
                  return (
                    <button
                      key={ex.id}
                      type="button"
                      onClick={() => selectExhibit(idx)}
                      className={`border px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.1em] transition-colors ${
                        isActive
                          ? "border-[#2E4F3E] bg-[#2E4F3E] text-[#FAF6EE]"
                          : "border-[#8B6240]/25 bg-[#FAF6EE] text-[#4A524C] hover:border-[#C65D3B]"
                      }`}
                    >
                      {ex.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="overflow-y-auto p-4 sm:p-5">
              <ExhibitInspectorContent
                spaceId={activeSpace}
                exhibitIndex={activeExhibitIndex}
              />
            </div>
          </div>
        )}

        {/* 3D LOADING INDICATOR & ESCAPE HATCH */}
        {!webglReady && !webglFailed && (
          <div className="pointer-events-auto campus-sheet architectural-corner mx-auto my-auto flex flex-col items-center gap-3 p-6 text-center">
            <div className="h-7 w-7 animate-spin rounded-full border-2 border-[#C65D3B] border-t-transparent" />
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#2E4F3E]">
              Preparing 3D Innovation Campus...
            </p>
            <button
              type="button"
              onClick={enterRecruiterMode}
              className="border border-[#C65D3B]/45 bg-[#FAF6EE] px-3.5 py-2 font-mono text-[11px] uppercase tracking-[0.12em] text-[#C65D3B] hover:bg-[#C65D3B] hover:text-[#FAF6EE]"
            >
              Open Fast Recruiter Mode Instead
            </button>
          </div>
        )}

        {/* WEBGL-FALLBACK ACCESSIBLE CAMPUS DIRECTORY */}
        {viewState === "campus" && webglFailed && (
          <div className="pointer-events-auto campus-sheet architectural-corner mx-auto my-auto max-w-3xl p-6">
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#C65D3B]">
              Accessible Campus Directory (WebGL Unavailable Fallback)
            </p>
            <h2 className="mt-1 font-display text-2xl font-bold text-[#1F2421]">
              Explore {PROFILE.name}&apos;s Engineering Campus
            </h2>
            <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {GUIDED_SEQUENCE.map((id) => {
                const s = CAMPUS_SPACES[id];
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => enterBuilding(id, 0)}
                    className="border border-[#8B6240]/25 bg-[#FAF6EE] p-3.5 text-left hover:border-[#C65D3B]"
                  >
                    <span className="font-mono text-[10px] text-[#C65D3B]">
                      {s.numberLabel} · {s.shortLabel}
                    </span>
                    <p className="mt-1 font-display text-sm font-semibold text-[#1F2421]">
                      {s.title}
                    </p>
                    <p className="mt-1 text-[11px] text-[#4A524C]">
                      {s.subtitle}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* ===================================================================== */}
      {/* BOTTOM COMPACT DESTINATION DIRECTORY & CONTROLS BAR                   */}
      {/* ===================================================================== */}
      {viewState !== "welcome" && (
        <div className="pointer-events-auto flex flex-wrap items-center justify-between gap-2 border-t border-[#8B6240]/20 bg-[#FAF6EE]/92 px-3 py-2 backdrop-blur-md sm:px-6 sm:py-2.5">
          <div className="flex max-w-full items-center gap-1.5 overflow-x-auto pb-0.5 sm:flex-wrap sm:overflow-visible sm:pb-0">
            <button
              type="button"
              onClick={() => openEntranceHub(0)}
              className={`shrink-0 border px-2.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.12em] transition-colors sm:text-[10px] ${
                activeSpace === "entrance" && viewState === "interior"
                  ? "border-[#C65D3B] bg-[#C65D3B] text-[#FAF6EE]"
                  : "border-[#8B6240]/25 bg-[#FAF6EE] text-[#1F2421] hover:border-[#C65D3B]"
              }`}
            >
              00 Plaza
            </button>
            {CAMPUS_BUILDING_LIST.map((b) => {
              const isCurr = activeSpace === b.id;
              return (
                <button
                  key={b.id}
                  type="button"
                  onClick={() => enterBuilding(b.id, null)}
                  className={`shrink-0 border px-2.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.12em] transition-colors sm:text-[10px] ${
                    isCurr && viewState !== "campus"
                      ? "border-[#2E4F3E] bg-[#2E4F3E] text-[#FAF6EE]"
                      : "border-[#8B6240]/25 bg-[#FAF6EE] text-[#1F2421] hover:border-[#C65D3B]"
                  }`}
                >
                  {b.numberLabel} {b.shortLabel}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2">
            {isInsideAnyBuilding && (
              <button
                type="button"
                onClick={exitToCampus}
                className="inline-flex items-center gap-1.5 border border-[#C65D3B]/45 bg-[#C65D3B]/10 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-[#C65D3B] hover:bg-[#C65D3B] hover:text-[#FAF6EE]"
              >
                <LogOut className="h-3.5 w-3.5" />
                <span>Exit to Campus</span>
              </button>
            )}

            <button
              type="button"
              onClick={startGuidedJourney}
              className={`inline-flex items-center gap-1.5 border px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.12em] ${
                explorationMode === "guided"
                  ? "border-[#C65D3B] bg-[#C65D3B]/15 text-[#C65D3B]"
                  : "border-[#8B6240]/30 bg-[#FAF6EE] text-[#1F2421] hover:border-[#C65D3B]"
              }`}
            >
              <Route className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Guided Tour</span>
            </button>

            <button
              type="button"
              onClick={() => setFloorPlanOpen(true)}
              className="inline-flex items-center gap-1.5 border border-[#8B6240]/30 bg-[#FAF6EE] px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-[#1F2421] hover:border-[#C65D3B]"
            >
              <MapIcon className="h-3.5 w-3.5 text-[#2E4F3E]" />
              <span>Floor Plan</span>
            </button>
          </div>
        </div>
      )}

      {/* FLOOR PLAN MODAL OVERLAY */}
      {isFloorPlanOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Campus Floor Plan Overview"
          className="pointer-events-auto fixed inset-0 z-50 flex items-center justify-center bg-[#1F2421]/55 p-4 backdrop-blur-sm"
        >
          <div className="campus-sheet architectural-corner w-full max-w-2xl p-6">
            <div className="flex items-center justify-between border-b border-[#8B6240]/20 pb-3">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#C65D3B]">
                  Architectural Site Masterplan
                </p>
                <h2 className="font-display text-2xl font-bold text-[#1F2421]">
                  Campus Floor Plan &amp; Destinations
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setFloorPlanOpen(false)}
                aria-label="Close floor plan"
                className="border border-[#8B6240]/30 p-2 text-[#1F2421] hover:border-[#C65D3B]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div className="border border-[#8B6240]/25 bg-[#EFE7D8] p-3">
                <svg viewBox="0 0 100 100" className="h-60 w-full">
                  <rect
                    x="44"
                    y="22"
                    width="12"
                    height="52"
                    fill="rgba(69,115,110,0.22)"
                    stroke="#2E4F3E"
                    strokeWidth="0.6"
                  />
                  <line
                    x1="22"
                    y1="42"
                    x2="78"
                    y2="42"
                    stroke="#8B6240"
                    strokeWidth="1"
                    strokeOpacity="0.4"
                  />
                  <line
                    x1="22"
                    y1="68"
                    x2="78"
                    y2="68"
                    stroke="#8B6240"
                    strokeWidth="1"
                    strokeOpacity="0.4"
                  />
                  {GUIDED_SEQUENCE.map((id) => {
                    const s = CAMPUS_SPACES[id];
                    const active = activeSpace === id;
                    return (
                      <g
                        key={id}
                        className="cursor-pointer"
                        onClick={() =>
                          enterBuilding(id, id === "entrance" ? 0 : null)
                        }
                      >
                        <rect
                          x={s.mapCoords.x - 9}
                          y={s.mapCoords.y - 5}
                          width="18"
                          height="10"
                          rx="1.5"
                          fill={active ? "#C65D3B" : "#FAF6EE"}
                          stroke={s.accentHex}
                          strokeWidth="0.9"
                        />
                        <text
                          x={s.mapCoords.x}
                          y={s.mapCoords.y + 1.5}
                          textAnchor="middle"
                          fontSize="4.2"
                          fontFamily="monospace"
                          fill={active ? "#FAF6EE" : "#1F2421"}
                        >
                          {s.numberLabel}
                        </text>
                      </g>
                    );
                  })}
                </svg>
                <p className="mt-2 text-center font-mono text-[10px] text-[#4A524C]">
                  Click any destination node to glide to its entrance.
                </p>
              </div>

              <div className="space-y-2">
                {GUIDED_SEQUENCE.map((id) => {
                  const s = CAMPUS_SPACES[id];
                  const active = activeSpace === id;
                  return (
                    <button
                      key={id}
                      type="button"
                      onClick={() =>
                        enterBuilding(id, id === "entrance" ? 0 : null)
                      }
                      className={`flex w-full items-center justify-between border px-3 py-2 text-left transition-colors ${
                        active
                          ? "border-[#2E4F3E] bg-[#2E4F3E] text-[#FAF6EE]"
                          : "border-[#8B6240]/25 bg-[#FAF6EE] text-[#1F2421] hover:border-[#C65D3B]"
                      }`}
                    >
                      <div>
                        <span
                          className={`block font-mono text-[9px] uppercase tracking-[0.14em] ${
                            active ? "text-[#FAF6EE]/80" : "text-[#C65D3B]"
                          }`}
                        >
                          {s.numberLabel} · {s.shortLabel}
                        </span>
                        <span className="text-xs font-semibold">{s.title}</span>
                      </div>
                      <ArrowRight className="h-3.5 w-3.5 shrink-0" />
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* RECRUITER FAST-TRACK DIRECTORY OVERLAY */}
      {isDirectoryOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Destination Directory"
          className="pointer-events-auto fixed inset-0 z-50 flex items-center justify-center bg-[#1F2421]/55 p-4 backdrop-blur-sm"
        >
          <div className="campus-sheet architectural-corner max-h-[88vh] w-full max-w-2xl overflow-y-auto p-6">
            <div className="flex items-center justify-between border-b border-[#8B6240]/20 pb-3">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#2E4F3E]">
                  Campus Destination Directory
                </p>
                <h2 className="font-display text-2xl font-bold text-[#1F2421]">
                  All Portfolio Buildings &amp; Direct Links
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setDirectoryOpen(false)}
                aria-label="Close directory"
                className="border border-[#8B6240]/30 p-2 text-[#1F2421] hover:border-[#C65D3B]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {BUILDING_ORDER.map((id) => {
                const s = CAMPUS_SPACES[id];
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => enterBuilding(id, null)}
                    className="border border-[#8B6240]/25 bg-[#FAF6EE] p-3.5 text-left transition-colors hover:border-[#C65D3B]"
                  >
                    <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#C65D3B]">
                      Building {s.numberLabel}
                    </span>
                    <h3 className="mt-0.5 font-display text-base font-bold text-[#1F2421]">
                      {s.shortLabel}
                    </h3>
                    <p className="mt-1 text-xs text-[#4A524C]">{s.subtitle}</p>
                  </button>
                );
              })}
              <button
                type="button"
                onClick={() => openEntranceHub(0)}
                className="border border-[#8B6240]/25 bg-[#FAF6EE] p-3.5 text-left transition-colors hover:border-[#C65D3B]"
              >
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#2E4F3E]">
                  Plaza 00
                </span>
                <h3 className="mt-0.5 font-display text-base font-bold text-[#1F2421]">
                  About, Skills &amp; Contact
                </h3>
                <p className="mt-1 text-xs text-[#4A524C]">
                  Portrait, engineering stack, and message composer
                </p>
              </button>
            </div>

            <div className="mt-5 flex flex-wrap gap-2.5 border-t border-[#8B6240]/20 pt-4">
              <Link
                href="/research"
                onClick={() => setDirectoryOpen(false)}
                className="inline-flex items-center gap-1.5 border border-[#8B6240]/30 bg-[#FAF6EE] px-3 py-2 font-mono text-[10px] uppercase tracking-[0.12em] text-[#1F2421] hover:border-[#C65D3B]"
              >
                <Sparkles className="h-3.5 w-3.5 text-[#2E4F3E]" />
                <span>Research Paper Page</span>
              </Link>
              <Link
                href="/resume"
                onClick={() => setDirectoryOpen(false)}
                className="inline-flex items-center gap-1.5 bg-[#2E4F3E] px-3 py-2 font-mono text-[10px] uppercase tracking-[0.12em] text-[#FAF6EE] hover:bg-[#C65D3B]"
              >
                <FileDown className="h-3.5 w-3.5" />
                <span>Open Résumé</span>
              </Link>
              <a
                href={PROFILE.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 border border-[#8B6240]/30 bg-[#FAF6EE] px-3 py-2 font-mono text-[10px] uppercase tracking-[0.12em] text-[#1F2421] hover:border-[#C65D3B]"
              >
                <Linkedin className="h-3.5 w-3.5 text-[#2E4F3E]" />
                <span>LinkedIn</span>
              </a>
              <a
                href={PROFILE.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 border border-[#8B6240]/30 bg-[#FAF6EE] px-3 py-2 font-mono text-[10px] uppercase tracking-[0.12em] text-[#1F2421] hover:border-[#C65D3B]"
              >
                <Github className="h-3.5 w-3.5 text-[#2E4F3E]" />
                <span>GitHub</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
