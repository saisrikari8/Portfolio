"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CHAPTERS, useExperience } from "@/components/motion/ExperienceContext";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

gsap.registerPlugin(ScrollTrigger);

/**
 * Coordinates continuous GSAP ScrollTrigger transitions, kinetic typography reveals,
 * hairline wipes, subtle parallax, and 3D signature chapter interpolation across all 8 chapters.
 */
export default function ScrollChoreographer() {
  const { scrollStateRef, setActiveChapter } = useExperience();
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Master page progress & velocity tracker for 3D WebGL scene (no React re-renders)
      ScrollTrigger.create({
        trigger: document.documentElement,
        start: "top top",
        end: "bottom bottom",
        onUpdate: (self) => {
          scrollStateRef.current.progress = self.progress;
          scrollStateRef.current.velocity = self.getVelocity();
        },
      });

      // Chapter checkpoints (0..7)
      CHAPTERS.forEach((chapter) => {
        const el = document.querySelector(`[data-chapter="${chapter.index}"]`);
        if (!el) return;

        ScrollTrigger.create({
          trigger: el,
          start: "top 58%",
          end: "bottom 42%",
          onEnter: () => setActiveChapter(chapter.index),
          onEnterBack: () => setActiveChapter(chapter.index),
          onUpdate: (self) => {
            if (self.isActive) {
              scrollStateRef.current.chapterFloat =
                chapter.index + Math.min(Math.max(self.progress, 0), 1) * 0.85;
            }
          },
        });
      });

      if (reducedMotion) return;

      // Kinetic headings & editorial reveals
      gsap.utils.toArray<HTMLElement>("[data-cinematic-reveal]").forEach((el) => {
        gsap.from(el, {
          y: 28,
          opacity: 0,
          duration: 0.85,
          ease: "power3.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: el,
            start: "top 84%",
            once: true,
          },
        });
      });

      // Section divider hairline wipe
      gsap.utils.toArray<HTMLElement>("[data-hairline-wipe]").forEach((el) => {
        gsap.from(el, {
          scaleX: 0,
          transformOrigin: "left center",
          duration: 0.9,
          ease: "power2.out",
          scrollTrigger: {
            trigger: el,
            start: "top 86%",
            once: true,
          },
        });
      });

      // Subtle depth parallax on flagged media/containers
      gsap.utils.toArray<HTMLElement>("[data-parallax-soft]").forEach((el) => {
        gsap.fromTo(
          el,
          { y: 18 },
          {
            y: -18,
            ease: "none",
            scrollTrigger: {
              trigger: el,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.6,
            },
          }
        );
      });
    });

    return () => ctx.revert();
  }, [reducedMotion, scrollStateRef, setActiveChapter]);

  return null;
}
