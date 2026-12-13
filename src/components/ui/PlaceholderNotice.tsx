import { PencilLine } from "lucide-react";

interface PlaceholderNoticeProps {
  label?: string;
  compact?: boolean;
}

export default function PlaceholderNotice({
  label = "Editable Placeholder",
  compact = false,
}: PlaceholderNoticeProps) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 border border-[#D97736]/45 bg-[#D97736]/10 font-mono text-[10px] uppercase tracking-[0.14em] text-[#8B4D1E] ${
        compact ? "px-2.5 py-0.5" : "px-3 py-1"
      }`}
    >
      <PencilLine className="h-3 w-3 shrink-0 text-[#C65D3B]" />
      <span>{label}</span>
    </span>
  );
}
