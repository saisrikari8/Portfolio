interface ChapterLabelProps {
  index: string;
  chapter: string;
  sublabel?: string;
}

export default function ChapterLabel({
  index,
  chapter,
  sublabel,
}: ChapterLabelProps) {
  return (
    <div className="inline-flex flex-wrap items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.2em]">
      <span className="inline-flex h-5 items-center border border-[#C65D3B]/45 bg-[#C65D3B]/10 px-2 font-semibold text-[#C65D3B]">
        {index}
      </span>
      <span className="font-semibold text-[#2E4F3E]">{chapter}</span>
      {sublabel && (
        <>
          <span className="text-[#1F2421]/25">/</span>
          <span className="text-[#6B655B]">{sublabel}</span>
        </>
      )}
    </div>
  );
}
