"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { PROFILE } from "@/data/profile";

const SESSION_KEY = "digital_signature_campus_intro_seen";

export default function CinematicPreloader() {
  const reducedMotion = usePrefersReducedMotion();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (reducedMotion) return;
    try {
      if (window.sessionStorage.getItem(SESSION_KEY) === "1") return;
    } catch {
      // ignore
    }

    setVisible(true);
    const timer = window.setTimeout(() => {
      setVisible(false);
      try {
        window.sessionStorage.setItem(SESSION_KEY, "1");
      } catch {
        // ignore
      }
    }, 1050);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        window.clearTimeout(timer);
        setVisible(false);
        try {
          window.sessionStorage.setItem(SESSION_KEY, "1");
        } catch {
          // ignore
        }
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [reducedMotion]);

  const dismiss = () => {
    setVisible(false);
    try {
      window.sessionStorage.setItem(SESSION_KEY, "1");
    } catch {
      // ignore
    }
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="dialog"
          aria-label="Opening sequence"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.45, ease: "easeOut" } }}
          className="no-print fixed inset-0 z-[120] flex flex-col items-center justify-center bg-[#F5EFE4] px-6 text-center"
        >
          <div className="relative flex flex-col items-center gap-6">
            <motion.div
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
              className="flex h-20 w-20 items-center justify-center border border-[#C65D3B]/45 bg-[#FAF6EE]"
            >
              <span className="font-mono text-sm font-semibold tracking-[0.25em] text-[#2E4F3E]">
                {PROFILE.monogram}
              </span>
            </motion.div>

            <div className="space-y-2">
              <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-[#C65D3B]">
                {PROFILE.conceptName} · CREATIVE CAMPUS
              </p>
              <p className="font-display text-2xl font-bold tracking-tight text-[#1F2421] sm:text-3xl">
                {PROFILE.name}
              </p>
            </div>

            <div className="h-[2px] w-52 overflow-hidden bg-[#DDD4C4]">
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.9, ease: "easeInOut" }}
                className="h-full origin-left bg-gradient-to-r from-[#C65D3B] via-[#D97736] to-[#2E4F3E]"
              />
            </div>

            <button
              type="button"
              onClick={dismiss}
              className="mt-2 border border-[#1F2421]/20 bg-[#FAF6EE] px-4 py-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-[#4A524C] transition-colors hover:border-[#C65D3B] hover:text-[#1F2421]"
            >
              Skip Intro (Esc)
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
