"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import {
  Briefcase,
  Compass,
  FileText,
  LayoutGrid,
  Map as MapIcon,
  Menu,
  X,
} from "lucide-react";
import { PROFILE } from "@/data/profile";
import { CAMPUS_BUILDING_LIST, CampusSpaceId } from "@/data/campusSpaces";
import { useExperience } from "@/components/motion/ExperienceContext";

const RECRUITER_LINKS = [
  { label: "About", href: "#recruiter-about" },
  { label: "Skills", href: "#recruiter-skills" },
  { label: "Projects", href: "#recruiter-projects" },
  { label: "Research", href: "#recruiter-research" },
  { label: "Behind Stack", href: "#recruiter-behind" },
  { label: "Experience", href: "#recruiter-experience" },
  { label: "Contact", href: "#recruiter-contact" },
];

export default function SiteNav() {
  const pathname = usePathname();
  const router = useRouter();
  const isHome = pathname === "/";
  const {
    appMode,
    setAppMode,
    enterRecruiterMode,
    enterExploreMode,
    activeSpace,
    viewState,
    isFloorPlanOpen,
    setFloorPlanOpen,
    isDirectoryOpen,
    setDirectoryOpen,
    enterBuilding,
    exitToCampus,
    openEntranceHub,
  } = useExperience();

  const [mobileOpen, setMobileOpen] = useState(false);

  const handleSpaceNav = (spaceId: CampusSpaceId) => {
    setMobileOpen(false);
    if (isHome) {
      enterExploreMode(spaceId);
    } else {
      router.push(`/?building=${spaceId}`);
    }
  };

  const handleModeSwitch = (target: "explore" | "recruiter") => {
    setMobileOpen(false);
    if (target === "recruiter") {
      if (isHome) enterRecruiterMode();
      else router.push("/?mode=recruiter");
    } else {
      if (isHome) enterExploreMode(null);
      else router.push("/?mode=explore");
    }
  };

  return (
    <header className="no-print fixed top-0 right-0 left-0 z-50 border-b border-[#8B6240]/20 bg-[#F5EFE4]/92 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Identity Mark */}
        <Link
          href="/"
          onClick={() => {
            if (isHome) {
              setAppMode("entry");
              if (document.pointerLockElement) document.exitPointerLock();
            }
            setMobileOpen(false);
          }}
          className="group flex min-w-0 items-center gap-3 text-sm font-medium tracking-tight"
        >
          <span className="relative h-8 w-8 shrink-0 overflow-hidden border border-[#C65D3B]/45 bg-[#FAF6EE] transition-transform duration-300 group-hover:scale-105">
            <Image
              src={PROFILE.avatar.src}
              alt={PROFILE.avatar.alt}
              width={32}
              height={32}
              unoptimized
              className="h-full w-full object-cover object-top"
            />
          </span>
          <span className="flex flex-col truncate">
            <span className="font-display text-sm font-semibold tracking-tight text-[#1F2421]">
              {PROFILE.name}
            </span>
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#2E4F3E]">
              The Digital Signature
            </span>
          </span>
        </Link>

        {/* Contextual Desktop Navigation */}
        {isHome && appMode === "recruiter" ? (
          <nav
            aria-label="Recruiter Portfolio Sections"
            className="hidden items-center gap-4 lg:flex"
          >
            {RECRUITER_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#4A524C] transition-colors hover:text-[#C65D3B]"
              >
                {item.label}
              </a>
            ))}
          </nav>
        ) : isHome && appMode === "explore" ? (
          <nav
            aria-label="3D Campus Building Navigation"
            className="hidden items-center gap-4 lg:flex"
          >
            {CAMPUS_BUILDING_LIST.map((b) => {
              const isActive =
                activeSpace === b.id &&
                viewState !== "campus" &&
                viewState !== "welcome";
              return (
                <button
                  key={b.id}
                  type="button"
                  onClick={() => handleSpaceNav(b.id)}
                  className={`font-mono text-[11px] uppercase tracking-[0.12em] transition-colors ${
                    isActive
                      ? "font-semibold text-[#C65D3B]"
                      : "text-[#4A524C] hover:text-[#1F2421]"
                  }`}
                >
                  {b.shortLabel}
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => openEntranceHub(2)}
              className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#4A524C] transition-colors hover:text-[#1F2421]"
            >
              Contact
            </button>
          </nav>
        ) : (
          <nav
            aria-label="Primary Links"
            className="hidden items-center gap-5 lg:flex"
          >
            <Link
              href="/research"
              className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#4A524C] hover:text-[#C65D3B]"
            >
              Research
            </Link>
            <Link
              href="/projects/veltrix"
              className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#4A524C] hover:text-[#C65D3B]"
            >
              VELTRIX Case Study
            </Link>
          </nav>
        )}

        {/* Mode Switcher + Actions */}
        <div className="hidden items-center gap-2 md:flex">
          {/* Persistent Dual-Mode Switcher */}
          <div
            className="flex items-center border border-[#8B6240]/30 bg-[#FAF6EE] p-0.5"
            aria-label="Experience Mode Switcher"
          >
            <button
              type="button"
              onClick={() => handleModeSwitch("explore")}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.12em] transition-colors ${
                isHome && appMode === "explore"
                  ? "bg-[#2E4F3E] text-[#FAF6EE]"
                  : "text-[#4A524C] hover:text-[#1F2421]"
              }`}
            >
              <Compass className="h-3 w-3" />
              <span>3D Explore</span>
            </button>
            <button
              type="button"
              onClick={() => handleModeSwitch("recruiter")}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.12em] transition-colors ${
                isHome && appMode === "recruiter"
                  ? "bg-[#C65D3B] text-[#FAF6EE]"
                  : "text-[#4A524C] hover:text-[#1F2421]"
              }`}
            >
              <Briefcase className="h-3 w-3" />
              <span>Recruiter Mode</span>
            </button>
          </div>

          {isHome && appMode === "explore" && (
            <>
              <button
                type="button"
                onClick={() => setFloorPlanOpen(!isFloorPlanOpen)}
                className={`inline-flex items-center gap-1 border px-2 py-1.5 font-mono text-[10px] uppercase tracking-[0.12em] transition-colors ${
                  isFloorPlanOpen
                    ? "border-[#C65D3B] bg-[#C65D3B] text-[#FAF6EE]"
                    : "border-[#8B6240]/30 bg-[#FAF6EE] text-[#1F2421] hover:border-[#C65D3B]"
                }`}
              >
                <MapIcon className="h-3.5 w-3.5" />
                <span>Map</span>
              </button>

              <button
                type="button"
                onClick={() => setDirectoryOpen(!isDirectoryOpen)}
                className={`inline-flex items-center gap-1 border px-2 py-1.5 font-mono text-[10px] uppercase tracking-[0.12em] transition-colors ${
                  isDirectoryOpen
                    ? "border-[#2E4F3E] bg-[#2E4F3E] text-[#FAF6EE]"
                    : "border-[#8B6240]/30 bg-[#FAF6EE] text-[#1F2421] hover:border-[#C65D3B]"
                }`}
              >
                <LayoutGrid className="h-3.5 w-3.5" />
                <span>Directory</span>
              </button>
            </>
          )}

          <Link
            href="/resume"
            className={`inline-flex items-center gap-1.5 border px-3 py-1.5 font-mono text-[10px] font-medium uppercase tracking-[0.14em] transition-colors ${
              pathname === "/resume"
                ? "border-[#C65D3B] bg-[#C65D3B] text-[#FAF6EE]"
                : "border-[#2E4F3E]/40 bg-[#2E4F3E] text-[#FAF6EE] hover:bg-[#C65D3B] hover:border-[#C65D3B]"
            }`}
          >
            <FileText className="h-3.5 w-3.5" />
            <span>Résumé</span>
          </Link>
        </div>

        {/* Mobile Menu Trigger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label="Toggle navigation menu"
          className="flex h-10 w-10 items-center justify-center border border-[#8B6240]/25 bg-[#FAF6EE] text-[#1F2421] lg:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-[#8B6240]/20 bg-[#F5EFE4]/98 px-5 py-4 backdrop-blur-md lg:hidden">
          <div className="mb-3 grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => handleModeSwitch("explore")}
              className={`flex items-center justify-center gap-1.5 border py-2 font-mono text-xs uppercase ${
                isHome && appMode === "explore"
                  ? "border-[#2E4F3E] bg-[#2E4F3E] text-[#FAF6EE]"
                  : "border-[#8B6240]/30 bg-[#FAF6EE] text-[#1F2421]"
              }`}
            >
              <Compass className="h-3.5 w-3.5" />
              <span>3D Explore</span>
            </button>
            <button
              type="button"
              onClick={() => handleModeSwitch("recruiter")}
              className={`flex items-center justify-center gap-1.5 border py-2 font-mono text-xs uppercase ${
                isHome && appMode === "recruiter"
                  ? "border-[#C65D3B] bg-[#C65D3B] text-[#FAF6EE]"
                  : "border-[#8B6240]/30 bg-[#FAF6EE] text-[#1F2421]"
              }`}
            >
              <Briefcase className="h-3.5 w-3.5" />
              <span>Recruiter Mode</span>
            </button>
          </div>

          {appMode === "recruiter" ? (
            <div className="grid grid-cols-2 gap-2">
              {RECRUITER_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="border border-[#8B6240]/25 bg-[#FAF6EE] px-3 py-2 font-mono text-xs text-[#1F2421]"
                >
                  {item.label}
                </a>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  if (isHome) {
                    setAppMode("explore");
                    exitToCampus();
                  } else {
                    router.push("/?mode=explore");
                  }
                }}
                className="col-span-2 flex items-center justify-between border border-[#8B6240]/25 bg-[#FAF6EE] px-3 py-2 text-left font-mono text-xs text-[#2E4F3E]"
              >
                <span>Campus Courtyard</span>
                <Compass className="h-3.5 w-3.5" />
              </button>

              {CAMPUS_BUILDING_LIST.map((b) => (
                <button
                  key={b.id}
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    if (isHome) {
                      setAppMode("explore");
                      enterBuilding(b.id, null);
                    } else {
                      router.push(`/?building=${b.id}`);
                    }
                  }}
                  className="border border-[#8B6240]/25 bg-[#FAF6EE] px-3 py-2 text-left"
                >
                  <span className="block font-mono text-[9px] text-[#C65D3B]">
                    {b.numberLabel}
                  </span>
                  <span className="text-xs font-medium text-[#1F2421]">
                    {b.shortLabel}
                  </span>
                </button>
              ))}
            </div>
          )}

          <div className="mt-3 flex gap-2 border-t border-[#8B6240]/15 pt-3">
            <Link
              href="/research"
              onClick={() => setMobileOpen(false)}
              className="flex flex-1 items-center justify-center border border-[#8B6240]/30 bg-[#FAF6EE] py-2 font-mono text-[11px] uppercase text-[#1F2421]"
            >
              Research
            </Link>
            <Link
              href="/resume"
              onClick={() => setMobileOpen(false)}
              className="flex flex-1 items-center justify-center gap-1.5 bg-[#2E4F3E] py-2 font-mono text-[11px] uppercase text-[#FAF6EE]"
            >
              <FileText className="h-3.5 w-3.5" />
              <span>Résumé</span>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
