import { ReactNode } from "react";

interface TimelineMilestoneProps {
  period: string;
  title: string;
  subtitle: string;
  description: string;
  trackLabel: string;
  accent?: "terracotta" | "green";
  action?: ReactNode;
}

export default function TimelineMilestone({
  period,
  title,
  subtitle,
  description,
  trackLabel,
  accent = "terracotta",
  action,
}: TimelineMilestoneProps) {
  const isTerracotta = accent === "terracotta";

  return (
    <li className="relative pl-8">
      <span
        aria-hidden="true"
        className={`absolute top-2 -left-[5px] h-2.5 w-2.5 rotate-45 border ${
          isTerracotta
            ? "border-[#C65D3B] bg-[#FAF6EE]"
            : "border-[#2E4F3E] bg-[#FAF6EE]"
        }`}
      />

      <div className="campus-sheet architectural-corner p-5 transition-colors hover:border-[#C65D3B]/45 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#1F2421]/10 pb-3">
          <span
            className={`font-mono text-[11px] font-semibold uppercase tracking-[0.16em] ${
              isTerracotta ? "text-[#C65D3B]" : "text-[#2E4F3E]"
            }`}
          >
            {period}
          </span>
          <span className="border border-[#8B6240]/25 bg-[#EFE7D8] px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#4A524C]">
            {trackLabel}
          </span>
        </div>

        <div className="mt-3 flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
          <div className="space-y-1.5">
            <h3 className="font-display text-lg font-bold tracking-tight text-[#1F2421]">
              {title}
            </h3>
            <p className="font-mono text-xs text-[#2E4F3E]">{subtitle}</p>
            <p className="pt-1 text-xs leading-relaxed text-[#4A524C] sm:text-sm">
              {description}
            </p>
          </div>
          {action && <div className="shrink-0">{action}</div>}
        </div>
      </div>
    </li>
  );
}
