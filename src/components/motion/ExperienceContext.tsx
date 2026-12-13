"use client";

import {
  createContext,
  ReactNode,
  useCallback,
  useContext,
  useRef,
  useState,
} from "react";

export interface ChapterMeta {
  index: number;
  id: string;
  anchor: string;
  label: string;
  landmark: string;
  subtitle: string;
  summary: string;
  mapCoords: { x: number; y: number };
}

export const CHAPTERS: ChapterMeta[] = [
  {
    index: 0,
    id: "arrival",
    anchor: "#arrival",
    label: "THE ARRIVAL",
    landmark: "Welcome Pavilion",
    subtitle: "01",
    summary: "Central colonnade & signature sculptural monument",
    mapCoords: { x: 24, y: 74 },
  },
  {
    index: 1,
    id: "about",
    anchor: "#about",
    label: "THE IDENTITY",
    landmark: "Personal Studio",
    subtitle: "02",
    summary: "Portrait, engineering philosophy & focus vectors",
    mapCoords: { x: 22, y: 48 },
  },
  {
    index: 2,
    id: "journey",
    anchor: "#journey",
    label: "THE JOURNEY",
    landmark: "University Campus",
    subtitle: "03",
    summary: "Education, Krutanic internship & campus leadership",
    mapCoords: { x: 38, y: 26 },
  },
  {
    index: 3,
    id: "work",
    anchor: "#work",
    label: "THE CREATIONS",
    landmark: "Innovation Centre",
    subtitle: "04",
    summary: "VELTRIX, Rent & Share, Smart Laptop Finder & Focus Cannon",
    mapCoords: { x: 58, y: 24 },
  },
  {
    index: 4,
    id: "universe",
    anchor: "#universe",
    label: "THE ENGINEERING UNIVERSE",
    landmark: "Engineering Workshop",
    subtitle: "05",
    summary: "Interactive 7-domain technical architecture map",
    mapCoords: { x: 76, y: 42 },
  },
  {
    index: 5,
    id: "research",
    anchor: "#research",
    label: "THE RESEARCH LAB",
    landmark: "Research Library",
    subtitle: "06",
    summary: "ICSCNA 2026 explainable ML publication & pipeline",
    mapCoords: { x: 76, y: 68 },
  },
  {
    index: 6,
    id: "experience",
    anchor: "#experience",
    label: "RECOGNITION",
    landmark: "Achievement Gallery",
    subtitle: "07",
    summary: "Verified certifications, open source & milestones",
    mapCoords: { x: 58, y: 80 },
  },
  {
    index: 7,
    id: "contact",
    anchor: "#contact",
    label: "THE CONNECTION",
    landmark: "Open Courtyard",
    subtitle: "08",
    summary: "Contact composer, LinkedIn, GitHub & Résumé",
    mapCoords: { x: 42, y: 58 },
  },
];

export interface ScrollRuntimeState {
  progress: number;
  chapterFloat: number;
  velocity: number;
}

interface ExperienceContextValue {
  scrollStateRef: React.MutableRefObject<ScrollRuntimeState>;
  activeChapter: number;
  setActiveChapter: (index: number) => void;
  isCampusOverview: boolean;
  setCampusOverview: (open: boolean) => void;
  hoveredLandmark: number | null;
  setHoveredLandmark: (index: number | null) => void;
  navigateToChapter: (index: number) => void;
}

const ExperienceContext = createContext<ExperienceContextValue | null>(null);

export function ExperienceProvider({ children }: { children: ReactNode }) {
  const scrollStateRef = useRef<ScrollRuntimeState>({
    progress: 0,
    chapterFloat: 0,
    velocity: 0,
  });
  const [activeChapter, setActiveChapterState] = useState(0);
  const [isCampusOverview, setCampusOverview] = useState(false);
  const [hoveredLandmark, setHoveredLandmark] = useState<number | null>(null);

  const setActiveChapter = useCallback((index: number) => {
    setActiveChapterState((prev) => (prev === index ? prev : index));
  }, []);

  const navigateToChapter = useCallback((index: number) => {
    const target = CHAPTERS[index];
    if (!target) return;
    setCampusOverview(false);
    setActiveChapterState(index);
    scrollStateRef.current.chapterFloat = index;

    if (typeof document !== "undefined") {
      const el = document.querySelector(`[data-chapter="${index}"]`);
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
      } else {
        window.location.href = `/${target.anchor}`;
      }
    }
  }, []);

  return (
    <ExperienceContext.Provider
      value={{
        scrollStateRef,
        activeChapter,
        setActiveChapter,
        isCampusOverview,
        setCampusOverview,
        hoveredLandmark,
        setHoveredLandmark,
        navigateToChapter,
      }}
    >
      {children}
    </ExperienceContext.Provider>
  );
}

export function useExperience(): ExperienceContextValue {
  const ctx = useContext(ExperienceContext);
  if (!ctx) {
    throw new Error("useExperience must be used inside ExperienceProvider");
  }
  return ctx;
}
