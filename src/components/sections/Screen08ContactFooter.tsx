import Link from "next/link";
import { ArrowUpRight, FileText, Github, Linkedin, Mail, MapPin } from "lucide-react";
import { PROFILE } from "@/data/profile";
import MagneticButton from "@/components/ui/MagneticButton";
import OrbitalBackground from "@/components/visuals/OrbitalBackground";
import ParticleField from "@/components/visuals/ParticleField";
import ChapterLabel from "@/components/ui/ChapterLabel";
import GlowDivider from "@/components/ui/GlowDivider";
import ContactForm from "@/components/contact/ContactForm";

export default function Screen08ContactFooter() {
  return (
    <footer
      id="contact"
      data-chapter="7"
      aria-labelledby="contact-heading"
      className="relative z-10 overflow-hidden bg-[#F5EFE4]/84 pt-24 pb-12 backdrop-blur-[2px] sm:pt-32"
    >
      <OrbitalBackground variant="connection" />
      <ParticleField density="balanced" />

      <div
        data-cinematic-reveal
        className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8"
      >
        <div className="campus-sheet architectural-corner p-8 sm:p-12">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
            {/* Left Column: Cinematic Closing & Direct Links */}
            <div className="space-y-6 lg:col-span-6">
              <ChapterLabel
                index="08"
                chapter="THE CONNECTION"
                sublabel="OPEN COURTYARD"
              />
              <h2
                id="contact-heading"
                className="font-display text-3xl font-bold uppercase leading-[1.02] tracking-[-0.02em] text-[#1F2421] sm:text-5xl lg:text-[3.4rem]"
              >
                LET&apos;S BUILD
                <span className="mt-1 block text-[#C65D3B]">
                  WHAT&apos;S NEXT.
                </span>
              </h2>
              <p className="max-w-xl text-sm leading-relaxed text-[#4A524C] sm:text-base">
                Seeking software engineering and product development
                opportunities with leading technology teams such as Google,
                Microsoft, and engineering-first organizations building impactful
                systems.
              </p>
              <p className="inline-flex items-center gap-2 font-mono text-xs text-[#4A524C]">
                <MapPin className="h-3.5 w-3.5 text-[#C65D3B]" />
                <span>
                  {PROFILE.location} · {PROFILE.academicTag}
                </span>
              </p>

              <div className="grid gap-3 pt-2 sm:grid-cols-2">
                <a
                  href={PROFILE.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between border border-[#1F2421]/15 bg-[#FAF6EE] px-4 py-3.5 font-mono text-xs uppercase tracking-[0.12em] text-[#1F2421] transition-colors hover:border-[#C65D3B] hover:text-[#C65D3B]"
                >
                  <span className="inline-flex items-center gap-2.5">
                    <Linkedin className="h-4 w-4 text-[#C65D3B]" />
                    LinkedIn
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-[#6B655B]" />
                </a>

                <a
                  href={PROFILE.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between border border-[#1F2421]/15 bg-[#FAF6EE] px-4 py-3.5 font-mono text-xs uppercase tracking-[0.12em] text-[#1F2421] transition-colors hover:border-[#2E4F3E] hover:text-[#2E4F3E]"
                >
                  <span className="inline-flex items-center gap-2.5">
                    <Github className="h-4 w-4 text-[#2E4F3E]" />
                    GitHub
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-[#6B655B]" />
                </a>
              </div>

              <a
                href={PROFILE.links.email.href}
                className="flex items-center justify-between border border-[#C65D3B]/35 bg-[#C65D3B]/10 p-4 transition-colors hover:border-[#C65D3B] hover:bg-[#C65D3B]/15"
              >
                <div className="min-w-0">
                  <span className="inline-flex items-center gap-2 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#C65D3B]">
                    <Mail className="h-3.5 w-3.5" />
                    Direct Email
                  </span>
                  <p className="mt-1 truncate text-sm font-semibold text-[#1F2421]">
                    {PROFILE.links.email.value}
                  </p>
                </div>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-[#C65D3B]" />
              </a>

              <MagneticButton className="block w-full">
                <Link
                  href="/resume"
                  className="flex items-center justify-between border border-[#2E4F3E] bg-[#2E4F3E] px-5 py-4 text-xs font-semibold uppercase tracking-[0.14em] text-[#FAF6EE] transition-colors hover:bg-[#C65D3B] hover:border-[#C65D3B]"
                >
                  <span className="inline-flex items-center gap-2.5">
                    <FileText className="h-4 w-4" />
                    <span>Open Résumé &amp; Print / PDF View</span>
                  </span>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </MagneticButton>
            </div>

            {/* Right Column: Functional Contact Composer */}
            <div className="lg:col-span-6">
              <ContactForm />
            </div>
          </div>
        </div>

        <GlowDivider className="mt-14 mb-8" />
        <div className="flex flex-col justify-between gap-4 font-mono text-[11px] text-[#4A524C] sm:flex-row sm:items-center">
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-semibold text-[#1F2421]">{PROFILE.name}</span>
            <span>·</span>
            <span className="text-[#C65D3B]">{PROFILE.conceptName}</span>
          </div>

          <div className="flex flex-wrap items-center gap-5">
            <Link href="/projects/veltrix" className="hover:text-[#C65D3B]">
              VELTRIX
            </Link>
            <Link href="/projects/rent-and-share" className="hover:text-[#C65D3B]">
              Rent &amp; Share
            </Link>
            <Link href="/projects/smart-laptop-finder" className="hover:text-[#C65D3B]">
              Smart Laptop Finder
            </Link>
            <Link href="/projects/focus-cannon" className="hover:text-[#C65D3B]">
              Focus Cannon
            </Link>
            <Link href="/research" className="hover:text-[#2E4F3E]">
              ICSCNA 2026
            </Link>
            <Link href="/resume" className="hover:text-[#C65D3B]">
              Résumé
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
