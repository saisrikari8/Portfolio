"use client";

import { useEffect, useRef } from "react";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

/**
 * Subtle warm sunlit ambient highlight following desktop fine pointers gently.
 */
export default function PointerAura() {
  const auraRef = useRef<HTMLDivElement>(null);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const el = auraRef.current;
    if (!el || reducedMotion) return;
    if (typeof window === "undefined" || !window.matchMedia) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    let targetX = window.innerWidth * 0.5;
    let targetY = window.innerHeight * 0.35;
    let currX = targetX;
    let currY = targetY;
    let frameId = 0;

    const onMove = (e: PointerEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
    };

    const update = () => {
      currX += (targetX - currX) * 0.08;
      currY += (targetY - currY) * 0.08;
      el.style.transform = `translate3d(${currX - 220}px, ${currY - 220}px, 0)`;
      frameId = window.requestAnimationFrame(update);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    frameId = window.requestAnimationFrame(update);

    return () => {
      window.removeEventListener("pointermove", onMove);
      if (frameId) window.cancelAnimationFrame(frameId);
    };
  }, [reducedMotion]);

  if (reducedMotion) return null;

  return (
    <div
      ref={auraRef}
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-[1] hidden h-[440px] w-[440px] rounded-full opacity-45 blur-3xl lg:block"
      style={{
        background:
          "radial-gradient(circle, rgba(217,119,54,0.12) 0%, rgba(212,168,79,0.08) 45%, transparent 72%)",
        willChange: "transform",
      }}
    />
  );
}
