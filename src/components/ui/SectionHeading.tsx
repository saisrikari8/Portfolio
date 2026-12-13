import { ReactNode } from "react";
import ChapterLabel from "@/components/ui/ChapterLabel";
import GlowDivider from "@/components/ui/GlowDivider";

interface SectionHeadingProps {
  id: string;
  index: string;
  chapter: string;
  sublabel?: string;
  title: string;
  aside?: ReactNode;
}

export default function SectionHeading({
  id,
  index,
  chapter,
  sublabel,
  title,
  aside,
}: SectionHeadingProps) {
  return (
    <div data-cinematic-reveal className="mb-12 space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div className="space-y-3">
          <ChapterLabel index={index} chapter={chapter} sublabel={sublabel} />
          <h2
            id={id}
            className="font-display text-3xl font-bold tracking-[-0.02em] text-[#1F2421] sm:text-5xl"
          >
            {title}
          </h2>
        </div>
        {aside && (
          <div className="max-w-md font-mono text-xs leading-relaxed text-[#4A524C]">
            {aside}
          </div>
        )}
      </div>
      <GlowDivider withNode />
    </div>
  );
}
