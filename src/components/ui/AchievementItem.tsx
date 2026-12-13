import Link from "next/link";
import { ArrowUpRight, Award, ExternalLink } from "lucide-react";

interface AchievementItemProps {
  category: string;
  title: string;
  organization: string;
  period: string;
  status: string;
  description: string;
  link?: { label: string; href: string; external?: boolean };
}

export default function AchievementItem({
  category,
  title,
  organization,
  period,
  status,
  description,
  link,
}: AchievementItemProps) {
  return (
    <article className="campus-sheet group relative border-l-2 border-l-[#C65D3B] p-5 transition-colors hover:border-[#2E4F3E]/50 sm:p-6">
      <div className="grid gap-4 md:grid-cols-12 md:items-center">
        <div className="md:col-span-3">
          <div className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#2E4F3E]">
            <Award className="h-3.5 w-3.5 text-[#C65D3B]" />
            <span>{category}</span>
          </div>
          <p className="mt-1.5 font-mono text-xs text-[#6B655B]">{period}</p>
        </div>

        <div className="space-y-1.5 md:col-span-6">
          <div className="flex flex-wrap items-center gap-2.5">
            <h3 className="font-display text-base font-bold text-[#1F2421] sm:text-lg">
              {title}
            </h3>
            <span className="border border-[#2E4F3E]/30 bg-[#2E4F3E]/10 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#2E4F3E]">
              {status}
            </span>
          </div>
          <p className="font-mono text-xs font-medium text-[#C65D3B]">
            {organization}
          </p>
          <p className="text-xs leading-relaxed text-[#4A524C] sm:text-sm">
            {description}
          </p>
        </div>

        <div className="flex md:col-span-3 md:justify-end">
          {link &&
            (link.external ? (
              <a
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 border border-[#1F2421]/20 bg-[#FAF6EE] px-4 py-2 font-mono text-xs uppercase tracking-[0.12em] text-[#1F2421] transition-colors hover:border-[#C65D3B] hover:text-[#C65D3B]"
              >
                <span>{link.label}</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            ) : (
              <Link
                href={link.href}
                className="inline-flex items-center gap-1.5 border border-[#1F2421]/20 bg-[#FAF6EE] px-4 py-2 font-mono text-xs uppercase tracking-[0.12em] text-[#1F2421] transition-colors hover:border-[#C65D3B] hover:text-[#C65D3B]"
              >
                <span>{link.label}</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            ))}
        </div>
      </div>
    </article>
  );
}
