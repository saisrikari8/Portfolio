import Link from "next/link";
import { ArrowUpRight, Award } from "lucide-react";
import {
  ADDITIONAL_ACADEMIC_SLOTS,
  VERIFIED_CERTIFICATIONS,
} from "@/data/research";
import PlaceholderNotice from "@/components/ui/PlaceholderNotice";
import MagneticButton from "@/components/ui/MagneticButton";
import SectionHeading from "@/components/ui/SectionHeading";
import OrbitalBackground from "@/components/visuals/OrbitalBackground";
import ParticleField from "@/components/visuals/ParticleField";
import ResearchFeature from "@/components/ui/ResearchFeature";

export default function Screen06Research() {
  return (
    <section
      id="research"
      data-chapter="5"
      aria-labelledby="research-heading"
      className="relative z-10 overflow-hidden border-b border-[#1F2421]/10 bg-[#F5EFE4]/82 py-24 backdrop-blur-[2px] sm:py-32"
    >
      <OrbitalBackground variant="research" />
      <ParticleField density="balanced" />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          id="research-heading"
          index="06"
          chapter="THE RESEARCH LAB"
          sublabel="RESEARCH LIBRARY"
          title="Research & Scientific Publications"
          aside={
            <MagneticButton>
              <Link
                href="/research"
                className="inline-flex items-center gap-2 border border-[#C65D3B] bg-[#C65D3B] px-5 py-2.5 font-mono text-xs uppercase tracking-[0.14em] text-[#FAF6EE] transition-colors hover:bg-[#2E4F3E] hover:border-[#2E4F3E]"
              >
                <span>Open Full Research Page</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </MagneticButton>
          }
        />

        <ResearchFeature />

        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {VERIFIED_CERTIFICATIONS.map((cert) => (
            <div
              key={cert.title}
              className="campus-sheet architectural-corner p-5"
            >
              <div className="flex items-center justify-between gap-2 border-b border-[#1F2421]/10 pb-3">
                <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.15em] text-[#2E4F3E]">
                  <Award className="h-3.5 w-3.5 text-[#C65D3B]" />
                  <span>{cert.category}</span>
                </span>
                <span className="font-mono text-[10px] uppercase text-[#C65D3B]">
                  {cert.issuer}
                </span>
              </div>
              <h3 className="mt-3 font-display text-sm font-bold text-[#1F2421]">
                {cert.title}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-[#4A524C]">
                {cert.description}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-5 grid gap-4 md:grid-cols-2">
          {ADDITIONAL_ACADEMIC_SLOTS.map((slot) => (
            <div
              key={slot.category}
              className="border border-dashed border-[#8B6240]/35 bg-[#EFE7D8]/70 p-5"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#2E4F3E]">
                  {slot.category}
                </span>
                <PlaceholderNotice label="Template Slot" compact />
              </div>
              <h3 className="mt-3 font-display text-sm font-bold text-[#1F2421]">
                {slot.title}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-[#6B655B]">
                {slot.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
