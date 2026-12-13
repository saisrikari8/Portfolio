"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, FileText, ArrowUpRight, Compass } from "lucide-react";
import { PROFILE } from "@/data/profile";
import { CHAPTERS, useExperience } from "@/components/motion/ExperienceContext";
import MagneticButton from "@/components/ui/MagneticButton";

const NAV_LINKS = [
  { label: "Identity", href: "/#about", chapters: [1] },
  { label: "Journey", href: "/#journey", chapters: [2] },
  { label: "Creations", href: "/#work", chapters: [3] },
  { label: "Universe", href: "/#universe", chapters: [4] },
  { label: "Research", href: "/research", chapters: [5] },
  { label: "Recognition", href: "/#experience", chapters: [6] },
  { label: "Connection", href: "/#contact", chapters: [7] },
];

export default function SiteNav() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const { activeChapter, isCampusOverview, setCampusOverview } = useExperience();
  const progressBarRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const updateProgress = () => {
      if (!progressBarRef.current) return;
      const maxScroll = Math.max(
        document.documentElement.scrollHeight - window.innerHeight,
        1
      );
      const ratio = Math.min(Math.max(window.scrollY / maxScroll, 0), 1);
      progressBarRef.current.style.transform = `scaleX(${ratio})`;
    };

    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
    return () => window.removeEventListener("scroll", updateProgress);
  }, [pathname]);

  const currentLandmark =
    pathname === "/" ? CHAPTERS[activeChapter]?.landmark : undefined;

  return (
    <header className="no-print fixed top-0 left-0 right-0 z-50 border-b border-[#1F2421]/10 bg-[#F5EFE4]/88 backdrop-blur-xl">
      <nav
        aria-label="Primary Navigation"
        className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8"
      >
        <Link
          href="/"
          onClick={() => setCampusOverview(false)}
          className="group flex items-center gap-3 text-sm font-medium tracking-wide text-[#1F2421]"
        >
          <span className="relative h-8 w-8 overflow-hidden rounded-full border border-[#C65D3B]/45 bg-[#FAF6EE] transition-colors group-hover:border-[#2E4F3E]">
            <Image
              src={PROFILE.avatar.src}
              alt={PROFILE.avatar.alt}
              width={32}
              height={32}
              className="h-full w-full object-cover object-top"
            />
          </span>
          <span className="hidden font-mono text-xs uppercase tracking-[0.2em] text-[#4A524C] transition-colors group-hover:text-[#1F2421] sm:inline">
            {PROFILE.conceptName}
          </span>
          {currentLandmark && (
            <span className="hidden items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-[#C65D3B] xl:inline-flex">
              <span className="text-[#1F2421]/25">/</span>
              <span>{currentLandmark}</span>
            </span>
          )}
        </Link>

        <ul className="hidden items-center gap-6 lg:flex">
          {NAV_LINKS.map((item) => {
            const isActive =
              (item.href === "/research" && pathname === "/research") ||
              (pathname === "/" && item.chapters.includes(activeChapter));
            return (
              <li key={item.label} className="relative py-1">
                <Link
                  href={item.href}
                  onClick={() => setCampusOverview(false)}
                  className={`text-xs font-semibold uppercase tracking-[0.14em] transition-colors ${
                    isActive
                      ? "text-[#C65D3B]"
                      : "text-[#4A524C] hover:text-[#1F2421]"
                  }`}
                >
                  {item.label}
                </Link>
                {isActive && (
                  <motion.span
                    layoutId="nav-active-underline"
                    className="absolute right-0 -bottom-0.5 left-0 h-[1.5px] bg-gradient-to-r from-[#C65D3B] to-[#2E4F3E]"
                    transition={{ type: "spring", stiffness: 360, damping: 30 }}
                  />
                )}
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-2.5">
          {pathname === "/" && (
            <button
              type="button"
              onClick={() => setCampusOverview(!isCampusOverview)}
              className={`hidden items-center gap-1.5 border px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] transition-colors sm:inline-flex ${
                isCampusOverview
                  ? "border-[#2E4F3E] bg-[#2E4F3E] text-[#FAF6EE]"
                  : "border-[#8B6240]/30 bg-[#FAF6EE] text-[#2E4F3E] hover:border-[#C65D3B]"
              }`}
            >
              <Compass className="h-3.5 w-3.5" />
              <span>{isCampusOverview ? "Close Map" : "3D Map"}</span>
            </button>
          )}

          <MagneticButton strength={0.22}>
            <Link
              href="/resume"
              className="inline-flex items-center gap-1.5 border border-[#2E4F3E]/35 bg-[#2E4F3E] px-4 py-1.5 font-mono text-xs uppercase tracking-[0.14em] text-[#FAF6EE] transition-colors hover:bg-[#C65D3B] hover:border-[#C65D3B]"
            >
              <FileText className="h-3.5 w-3.5" />
              <span>Résumé</span>
              <ArrowUpRight className="h-3 w-3 opacity-80" />
            </Link>
          </MagneticButton>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
            className="inline-flex h-9 w-9 items-center justify-center border border-[#1F2421]/15 bg-[#FAF6EE] text-[#1F2421] lg:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      {/* Scroll-progress hairline */}
      <div
        ref={progressBarRef}
        aria-hidden="true"
        className="h-[2px] w-full origin-left scale-x-0 bg-gradient-to-r from-[#C65D3B] via-[#D97736] to-[#2E4F3E] opacity-90"
      />

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="border-t border-[#1F2421]/10 bg-[#FAF6EE]/95 px-5 py-5 lg:hidden"
          >
            <ul className="flex flex-col gap-2">
              {NAV_LINKS.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    onClick={() => {
                      setMobileOpen(false);
                      setCampusOverview(false);
                    }}
                    className="block px-3 py-2 font-mono text-xs uppercase tracking-[0.18em] text-[#4A524C] hover:bg-[#EFE7D8] hover:text-[#1F2421]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
