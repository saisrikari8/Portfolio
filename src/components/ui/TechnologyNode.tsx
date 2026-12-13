import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { UniverseNode } from "@/data/universe";

interface TechnologyNodeProps {
  node: UniverseNode;
  index: number;
  isSelected?: boolean;
  onSelect?: () => void;
  onSelectConnected?: (techName: string) => void;
}

export default function TechnologyNode({
  node,
  index,
  isSelected = false,
  onSelect,
  onSelectConnected,
}: TechnologyNodeProps) {
  return (
    <div
      onMouseEnter={onSelect}
      className={`campus-sheet architectural-corner p-5 transition-colors ${
        isSelected
          ? "border-[#C65D3B] bg-[#FAF6EE]"
          : "hover:border-[#8B6240]/45"
      }`}
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <button
          type="button"
          onClick={onSelect}
          className="flex items-center gap-3 text-left"
        >
          <span
            className={`flex h-6 w-6 items-center justify-center border font-mono text-[10px] ${
              isSelected
                ? "border-[#C65D3B] bg-[#C65D3B] font-bold text-[#FAF6EE]"
                : "border-[#2E4F3E]/35 bg-[#2E4F3E]/10 text-[#2E4F3E]"
            }`}
          >
            0{index + 1}
          </span>
          <h4 className="font-display text-base font-bold text-[#1F2421]">
            {node.name}
          </h4>
        </button>

        <div className="flex flex-wrap gap-2">
          {node.projects.map((proj) => (
            <Link
              key={proj.slug}
              href={`/projects/${proj.slug}`}
              className="inline-flex items-center gap-1 border border-[#2E4F3E]/30 bg-[#2E4F3E]/10 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.12em] text-[#2E4F3E] transition-colors hover:bg-[#2E4F3E] hover:text-[#FAF6EE]"
            >
              <span>{proj.label}</span>
              <ArrowUpRight className="h-3 w-3" />
            </Link>
          ))}
          {node.researchLinked && (
            <Link
              href="/research"
              className="inline-flex items-center gap-1 border border-[#C65D3B]/35 bg-[#C65D3B]/10 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.12em] text-[#C65D3B] transition-colors hover:bg-[#C65D3B] hover:text-[#FAF6EE]"
            >
              <span>ICSCNA 2026</span>
              <ArrowUpRight className="h-3 w-3" />
            </Link>
          )}
        </div>
      </div>

      <p className="mt-3 text-xs leading-relaxed text-[#4A524C] sm:text-sm">
        {node.context}
      </p>

      <p className="mt-2 border-l-2 border-[#C65D3B]/45 pl-3 font-mono text-[11px] leading-relaxed text-[#1F2421]">
        {node.practicalUsage}
      </p>

      {node.connectedTo.length > 0 && (
        <div className="mt-3 flex flex-wrap items-center gap-1.5 pt-1">
          <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#6B655B]">
            Connected:
          </span>
          {node.connectedTo.map((conn) => (
            <button
              key={conn}
              type="button"
              onClick={() => onSelectConnected?.(conn)}
              className="border border-[#8B6240]/25 bg-[#EFE7D8] px-2 py-0.5 font-mono text-[10px] text-[#4A524C] transition-colors hover:border-[#C65D3B] hover:text-[#C65D3B]"
            >
              {conn}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
