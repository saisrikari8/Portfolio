"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import {
  CAMPUS_SPACES,
  CampusSpaceId,
  GUIDED_SEQUENCE,
} from "@/data/campusSpaces";

export type AppMode = "entry" | "explore" | "recruiter";
export type ExplorationMode = "free" | "guided";
export type CampusViewState = "welcome" | "campus" | "approaching" | "interior";

export interface HoveredExhibitInfo {
  spaceId: CampusSpaceId;
  exhibitIndex: number;
  label: string;
  sublabel: string;
}

export interface PlayerTeleportRequest {
  position: [number, number, number];
  yaw: number;
  pitch: number;
  nonce: number;
}

export interface ProjectedLandmarkMarker {
  spaceId: CampusSpaceId;
  label: string;
  numberLabel: string;
  x: number;
  y: number;
  visible: boolean;
  angleRad: number;
  distance: number;
}

export interface PlayerHudTelemetry {
  x: number;
  z: number;
  yaw: number;
}

export interface TouchWalkInput {
  forward: number;
  right: number;
}

interface ExperienceContextValue {
  appMode: AppMode;
  setAppMode: (mode: AppMode) => void;
  enterRecruiterMode: () => void;
  enterExploreMode: (spaceId?: CampusSpaceId | null) => void;
  mouseSensitivity: number;
  setMouseSensitivity: (sens: number) => void;
  isPointerLocked: boolean;
  setPointerLocked: (locked: boolean) => void;
  tutorialOpen: boolean;
  setTutorialOpen: (open: boolean) => void;
  explorationMode: ExplorationMode;
  setExplorationMode: (mode: ExplorationMode) => void;
  viewState: CampusViewState;
  activeSpace: CampusSpaceId;
  currentZoneLabel: string;
  setCurrentZoneLabel: (label: string) => void;
  setWalkedSpace: (spaceId: CampusSpaceId | null) => void;
  lastVisitedSpace: CampusSpaceId | null;
  activeExhibitIndex: number | null;
  hoveredSpace: CampusSpaceId | null;
  setHoveredSpace: (id: CampusSpaceId | null) => void;
  hoveredExhibit: HoveredExhibitInfo | null;
  setHoveredExhibit: (info: HoveredExhibitInfo | null) => void;
  isFloorPlanOpen: boolean;
  setFloorPlanOpen: (open: boolean) => void;
  isDirectoryOpen: boolean;
  setDirectoryOpen: (open: boolean) => void;
  webglReady: boolean;
  setWebglReady: (ready: boolean) => void;
  webglFailed: boolean;
  setWebglFailed: (failed: boolean) => void;
  /** Latest player XZ + camera yaw for Minimap (updated throttled from RAF) */
  hudTelemetryRef: React.MutableRefObject<PlayerHudTelemetry>;
  /** Projected 3D entrance labels for clean HUD overlays */
  projectedMarkersRef: React.MutableRefObject<ProjectedLandmarkMarker[]>;
  /** Touch/mobile hold-to-walk input vector */
  touchWalkRef: React.MutableRefObject<TouchWalkInput>;
  /** Saved outdoor position before clicking to enter a building */
  saveCurrentCampusPose: (pos: [number, number, number], yaw: number) => void;
  /** Enter a building (approaches doorway smoothly, steps inside interior) */
  enterBuilding: (spaceId: CampusSpaceId, exhibitIndex?: number | null) => void;
  /** Walk seamlessly to an interior room area */
  teleportToLocalArea: (
    spaceId: CampusSpaceId,
    localPos: [number, number, number],
    localTarget: [number, number, number]
  ) => void;
  /** Start Free Exploration at the Campus Courtyard */
  startFreeExploration: () => void;
  /** Start Guided Journey through Campus Entrance & all 5 Buildings */
  startGuidedJourney: () => void;
  /** Step Forward/Back during Guided Journey */
  stepGuided: (direction: 1 | -1) => void;
  /** Focus an exhibit inside the room, or null to resume walking & looking */
  selectExhibit: (exhibitIndex: number | null) => void;
  /** Exit active building back to previous exterior campus position */
  exitToCampus: () => void;
  /** Open the Entrance Courtyard stations (About / Skills / Contact) */
  openEntranceHub: (exhibitIndex?: number | null) => void;
  teleportRequest: PlayerTeleportRequest;
}

const ExperienceContext = createContext<ExperienceContextValue | null>(null);

function worldPosAndLookYaw(
  spaceId: CampusSpaceId,
  localPos: [number, number, number],
  localLook: [number, number, number]
): { position: [number, number, number]; yaw: number } {
  const s = CAMPUS_SPACES[spaceId];
  const cos = Math.cos(s.rotationY);
  const sin = Math.sin(s.rotationY);
  const toW = (l: [number, number, number]): [number, number, number] => [
    s.position[0] + l[0] * cos + l[2] * sin,
    s.position[1] + l[1],
    s.position[2] - l[0] * sin + l[2] * cos,
  ];
  const wp = toW(localPos);
  const wl = toW(localLook);
  const dx = wl[0] - wp[0];
  const dz = wl[2] - wp[2];
  // Three.js camera looks down -Z when yaw=0
  return { position: wp, yaw: Math.atan2(-dx, -dz) };
}

export function ExperienceProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [appMode, setAppMode] = useState<AppMode>("entry");
  const [mouseSensitivity, setMouseSensitivity] = useState<number>(1.0);
  const [isPointerLocked, setPointerLocked] = useState<boolean>(false);
  const [tutorialOpen, setTutorialOpen] = useState<boolean>(true);
  const [explorationMode, setExplorationMode] =
    useState<ExplorationMode>("free");
  const [viewState, setViewState] = useState<CampusViewState>("welcome");
  const [activeSpace, setActiveSpace] = useState<CampusSpaceId>("entrance");
  const [currentZoneLabel, setCurrentZoneLabel] =
    useState<string>("Main Campus Courtyard");
  const [lastVisitedSpace, setLastVisitedSpace] =
    useState<CampusSpaceId | null>(null);
  const [activeExhibitIndex, setActiveExhibitIndex] = useState<number | null>(
    null
  );
  const [hoveredSpace, setHoveredSpace] = useState<CampusSpaceId | null>(null);
  const [hoveredExhibit, setHoveredExhibit] =
    useState<HoveredExhibitInfo | null>(null);
  const [isFloorPlanOpen, setFloorPlanOpen] = useState(false);
  const [isDirectoryOpen, setDirectoryOpen] = useState(false);
  const [webglReady, setWebglReady] = useState(false);
  const [webglFailed, setWebglFailed] = useState(false);
  const [teleportRequest, setTeleportRequest] = useState<PlayerTeleportRequest>(
    {
      position: [0, 0.08, 21],
      yaw: 0,
      pitch: -0.02,
      nonce: 0,
    }
  );

  const hudTelemetryRef = useRef<PlayerHudTelemetry>({ x: 0, z: 21, yaw: 0 });
  const projectedMarkersRef = useRef<ProjectedLandmarkMarker[]>([]);
  const touchWalkRef = useRef<TouchWalkInput>({ forward: 0, right: 0 });
  const savedCampusPoseRef = useRef<{
    position: [number, number, number];
    yaw: number;
  } | null>(null);

  const approachTimerRef = useRef<number | null>(null);

  const clearApproachTimer = useCallback(() => {
    if (approachTimerRef.current !== null) {
      window.clearTimeout(approachTimerRef.current);
      approachTimerRef.current = null;
    }
  }, []);

  useEffect(() => clearApproachTimer, [clearApproachTimer]);

  const saveCurrentCampusPose = useCallback(
    (position: [number, number, number], yaw: number) => {
      savedCampusPoseRef.current = { position, yaw };
    },
    []
  );

  const issueTeleportForSpace = useCallback(
    (
      spaceId: CampusSpaceId,
      localPos?: [number, number, number],
      localTarget?: [number, number, number]
    ) => {
      const s = CAMPUS_SPACES[spaceId];
      const { position, yaw } = worldPosAndLookYaw(
        spaceId,
        localPos ?? s.interiorLocalCameraPos,
        localTarget ?? s.interiorLocalTarget
      );
      setTeleportRequest((prev) => ({
        position,
        yaw,
        pitch: -0.03,
        nonce: prev.nonce + 1,
      }));
    },
    []
  );

  // Support deep links like /?mode=recruiter, /?mode=explore, or /?building=research-lab
  useEffect(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      const m = params.get("mode");
      const b = params.get("building") as CampusSpaceId | null;
      if (m === "recruiter") {
        setAppMode("recruiter");
        return;
      }
      if (m === "explore") {
        setAppMode("explore");
        setViewState("campus");
      }
      if (b && b in CAMPUS_SPACES) {
        setAppMode("explore");
        setActiveSpace(b);
        setLastVisitedSpace(b);
        setActiveExhibitIndex(b === "entrance" ? 0 : null);
        setCurrentZoneLabel(CAMPUS_SPACES[b].title);
        if (b === "entrance") {
          setViewState("interior");
          issueTeleportForSpace("entrance");
        } else {
          setViewState("approaching");
          approachTimerRef.current = window.setTimeout(() => {
            setViewState("interior");
            issueTeleportForSpace(b);
            approachTimerRef.current = null;
          }, 700);
        }
      }
    } catch {
      // ignore URL errors
    }
  }, [issueTeleportForSpace]);

  const enterBuilding = useCallback(
    (spaceId: CampusSpaceId, exhibitIndex: number | null = null) => {
      clearApproachTimer();

      // Save current outdoor position if leaving the open campus courtyard
      if (viewState === "campus") {
        const cur = hudTelemetryRef.current;
        savedCampusPoseRef.current = {
          position: [cur.x, 0.08, cur.z],
          yaw: cur.yaw,
        };
      }

      if (exhibitIndex !== null && document.pointerLockElement) {
        document.exitPointerLock();
      }

      setActiveSpace(spaceId);
      setLastVisitedSpace(spaceId);
      setActiveExhibitIndex(exhibitIndex);
      setFloorPlanOpen(false);
      setDirectoryOpen(false);
      setCurrentZoneLabel(CAMPUS_SPACES[spaceId].title);

      if (spaceId === "entrance") {
        setViewState("interior");
        issueTeleportForSpace("entrance");
        return;
      }

      setViewState("approaching");
      approachTimerRef.current = window.setTimeout(() => {
        setViewState("interior");
        issueTeleportForSpace(spaceId);
        approachTimerRef.current = null;
      }, 720);
    },
    [clearApproachTimer, issueTeleportForSpace, viewState]
  );

  const teleportToLocalArea = useCallback(
    (
      spaceId: CampusSpaceId,
      localPos: [number, number, number],
      localTarget: [number, number, number]
    ) => {
      setActiveSpace(spaceId);
      setActiveExhibitIndex(null);
      setViewState("interior");
      issueTeleportForSpace(spaceId, localPos, localTarget);
    },
    [issueTeleportForSpace]
  );

  const setWalkedSpace = useCallback((spaceId: CampusSpaceId | null) => {
    if (spaceId) {
      setActiveSpace(spaceId);
      setLastVisitedSpace(spaceId);
      setViewState("interior");
      setCurrentZoneLabel(CAMPUS_SPACES[spaceId].title);
    } else {
      setViewState((prev) => (prev === "interior" ? "campus" : prev));
      setCurrentZoneLabel("Main Campus Courtyard");
    }
  }, []);

  const exitToCampus = useCallback(() => {
    clearApproachTimer();
    const exited = activeSpace;
    setActiveExhibitIndex(null);
    setHoveredExhibit(null);
    setViewState("campus");

    const saved = savedCampusPoseRef.current;
    if (saved) {
      savedCampusPoseRef.current = null;
      setTeleportRequest((prev) => ({
        position: saved.position,
        yaw: saved.yaw,
        pitch: -0.02,
        nonce: prev.nonce + 1,
      }));
    } else if (exited !== "entrance") {
      // Fallback: step right outside the exited doorway facing the plaza
      const s = CAMPUS_SPACES[exited];
      const exitFoot: [number, number, number] = [0, 0.08, 7.6];
      const exitAim: [number, number, number] = [0, 0.08, 16.0];
      const cos = Math.cos(s.rotationY);
      const sin = Math.sin(s.rotationY);
      const wx = s.position[0] + exitFoot[0] * cos + exitEyeOffset(exitFoot[2], sin);
      const wz = s.position[2] - exitFoot[0] * sin + exitFoot[2] * cos;
      const ax = s.position[0] + exitAim[0] * cos + exitAim[2] * sin;
      const az = s.position[2] - exitAim[0] * sin + exitAim[2] * cos;
      setTeleportRequest((prev) => ({
        position: [wx, 0.08, wz],
        yaw: Math.atan2(-(ax - wx), -(az - wz)),
        pitch: -0.02,
        nonce: prev.nonce + 1,
      }));
    }
    setCurrentZoneLabel("Main Campus Courtyard");
  }, [activeSpace, clearApproachTimer]);

  const openEntranceHub = useCallback(
    (exhibitIndex: number | null = 0) => {
      enterBuilding("entrance", exhibitIndex);
    },
    [enterBuilding]
  );

  const enterRecruiterMode = useCallback(() => {
    clearApproachTimer();
    if (document.pointerLockElement) {
      document.exitPointerLock();
    }
    setAppMode("recruiter");
  }, [clearApproachTimer]);

  const enterExploreMode = useCallback(
    (spaceId?: CampusSpaceId | null) => {
      setAppMode("explore");
      if (spaceId && spaceId in CAMPUS_SPACES) {
        enterBuilding(spaceId, spaceId === "entrance" ? 0 : null);
      } else {
        setViewState("campus");
        setActiveExhibitIndex(null);
        setCurrentZoneLabel("Main Campus Courtyard");
      }
    },
    [enterBuilding]
  );

  const startFreeExploration = useCallback(() => {
    clearApproachTimer();
    savedCampusPoseRef.current = null;
    setAppMode("explore");
    setExplorationMode("free");
    setLastVisitedSpace(null);
    setActiveSpace("entrance");
    setActiveExhibitIndex(null);
    setViewState("campus");
    setCurrentZoneLabel("Main Campus Courtyard");
    setTeleportRequest((prev) => ({
      position: [0, 0.08, 21],
      yaw: 0,
      pitch: -0.02,
      nonce: prev.nonce + 1,
    }));
  }, [clearApproachTimer]);

  const startGuidedJourney = useCallback(() => {
    setAppMode("explore");
    setExplorationMode("guided");
    enterBuilding("tech-projects", null);
  }, [enterBuilding]);

  const stepGuided = useCallback(
    (direction: 1 | -1) => {
      const idx = GUIDED_SEQUENCE.indexOf(activeSpace);
      const nextIdx =
        (idx + direction + GUIDED_SEQUENCE.length) % GUIDED_SEQUENCE.length;
      const nextSpace = GUIDED_SEQUENCE[nextIdx];
      setExplorationMode("guided");
      enterBuilding(nextSpace, null);
    },
    [activeSpace, enterBuilding]
  );

  const selectExhibit = useCallback((exhibitIndex: number | null) => {
    if (exhibitIndex !== null && document.pointerLockElement) {
      document.exitPointerLock();
    }
    setActiveExhibitIndex(exhibitIndex);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (isFloorPlanOpen) {
          setFloorPlanOpen(false);
          return;
        }
        if (isDirectoryOpen) {
          setDirectoryOpen(false);
          return;
        }
        if (activeExhibitIndex !== null) {
          setActiveExhibitIndex(null);
        }
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeExhibitIndex, isDirectoryOpen, isFloorPlanOpen]);

  return (
    <ExperienceContext.Provider
      value={{
        appMode,
        setAppMode,
        enterRecruiterMode,
        enterExploreMode,
        mouseSensitivity,
        setMouseSensitivity,
        isPointerLocked,
        setPointerLocked,
        tutorialOpen,
        setTutorialOpen,
        explorationMode,
        setExplorationMode,
        viewState,
        activeSpace,
        currentZoneLabel,
        setCurrentZoneLabel,
        setWalkedSpace,
        lastVisitedSpace,
        activeExhibitIndex,
        hoveredSpace,
        setHoveredSpace,
        hoveredExhibit,
        setHoveredExhibit,
        isFloorPlanOpen,
        setFloorPlanOpen,
        isDirectoryOpen,
        setDirectoryOpen,
        webglReady,
        setWebglReady,
        webglFailed,
        setWebglFailed,
        hudTelemetryRef,
        projectedMarkersRef,
        touchWalkRef,
        saveCurrentCampusPose,
        enterBuilding,
        teleportToLocalArea,
        startFreeExploration,
        startGuidedJourney,
        stepGuided,
        selectExhibit,
        exitToCampus,
        openEntranceHub,
        teleportRequest,
      }}
    >
      {children}
    </ExperienceContext.Provider>
  );
}

function exitEyeOffset(z: number, sin: number) {
  return z * sin;
}

export function useExperience() {
  const ctx = useContext(ExperienceContext);
  if (!ctx) {
    throw new Error("useExperience must be used inside ExperienceProvider");
  }
  return ctx;
}
