"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Compass, Cpu, MapPin } from "lucide-react";
import { PROFILE } from "@/data/profile";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import SectionHeading from "@/components/ui/SectionHeading";
import OrbitalBackground from "@/components/visuals/OrbitalBackground";

gsap.registerPlugin(ScrollTrigger);

export default function Screen02About() {
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from("[data-about-reveal]", {
        y: 24,
        opacity: 0,
        duration: 0.85,
        stagger: 0.08,
        ease: "power3.out",
        clearProps: "transform",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      id="about"
      data-chapter="1"
      ref={sectionRef}
      aria-labelledby="about-heading"
      className="relative z-10 overflow-hidden border-b border-[#1F2421]/10 bg-[#F5EFE4]/78 py-24 backdrop-blur-[2px] sm:py-32"
    >
      <OrbitalBackground variant="identity" />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          id="about-heading"
          index="02"
          chapter="THE IDENTITY"
          sublabel="PERSONAL STUDIO"
          title="Engineering Intent & Perspective"
          aside={
            <span className="inline-flex items-center gap-2 text-[#4A524C]">
              <MapPin className="h-3.5 w-3.5 text-[#C65D3B]" />
              <span>{PROFILE.location}</span>
            </span>
          }
        />

        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left column: Framed Portrait + Problem-Solving Approach */}
          <div className="space-y-8 lg:col-span-5">
            <figure
              data-about-reveal
              data-parallax-soft
              className="campus-sheet architectural-corner group relative p-2.5"
            >
              <div className="relative overflow-hidden border border-[#8B6240]/25 bg-[#EFE7D8]">
                <Image
                  src={PROFILE.avatar.src}
                  alt={PROFILE.avatar.alt}
                  width={PROFILE.avatar.width}
                  height={PROFILE.avatar.height}
                  sizes="(max-width: 1024px) 100vw, 420px"
                  className="aspect-[4/4.3] w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.02]"
                  priority
                />
                <figcaption className="flex items-center justify-between border-t border-[#8B6240]/20 bg-[#FAF6EE] px-4 py-2.5 font-mono text-[10px] uppercase tracking-[0.16em] text-[#1F2421]">
                  <span>{PROFILE.name}</span>
                  <span className="text-[#2E4F3E]">VIT · CSE (CORE)</span>
                </figcaption>
              </div>
            </figure>

            <div
              data-about-reveal
              className="campus-sheet architectural-corner space-y-3 p-6"
            >
              <div className="flex items-center gap-2 border-b border-[#1F2421]/10 pb-3 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#2E4F3E]">
                <Cpu className="h-4 w-4 text-[#C65D3B]" />
                <span>Problem-Solving Approach</span>
              </div>
              <p className="text-xs leading-relaxed text-[#4A524C] sm:text-sm">
                Start from clear system boundaries and honest constraints: separate
                raw data from derived indicators, build deterministic fallbacks
                when external APIs are unavailable, and keep human-in-the-loop
                interpretability central to every analytical output.
              </p>
            </div>
          </div>

          {/* Right column: Editorial Narrative + Technical Focus Vectors */}
          <div className="space-y-10 lg:col-span-7">
            <div
              data-about-reveal
              className="space-y-5 border-l-2 border-[#C65D3B] pl-6"
            >
              {PROFILE.aboutNarrative.map((paragraph, idx) => (
                <p
                  key={idx}
                  className={`leading-relaxed ${
                    idx === 0
                      ? "font-display text-xl font-semibold text-[#1F2421] sm:text-2xl"
                      : "text-sm text-[#4A524C] sm:text-base"
                  }`}
                >
                  {paragraph}
                </p>
              ))}
            </div>

            <div data-about-reveal>
              <div className="mb-5 flex items-center justify-between border-b border-[#1F2421]/10 pb-3">
                <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#2E4F3E]">
                  <Compass className="h-4 w-4 text-[#C65D3B]" />
                  <span>Technical Interests &amp; Focus Areas</span>
                </span>
                <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#6B655B]">
                  04 Vectors
                </span>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                {PROFILE.interests.map((item, idx) => (
                  <div
                    key={item.title}
                    className="campus-sheet architectural-corner p-5 transition-colors hover:border-[#C65D3B]/45"
                  >
                    <div className="mb-2 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.16em] text-[#C65D3B]">
                      <span>Vector 0{idx + 1}</span>
                      <span className="h-1.5 w-1.5 rotate-45 bg-[#2E4F3E]" />
                    </div>
                    <h3 className="font-display text-base font-bold text-[#1F2421]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-[#4A524C]">
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
