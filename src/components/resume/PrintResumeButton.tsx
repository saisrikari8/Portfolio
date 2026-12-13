"use client";

import { Printer } from "lucide-react";

export default function PrintResumeButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="inline-flex items-center gap-2 bg-[#C65D3B] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#FAF6EE] transition-colors hover:bg-[#2E4F3E]"
    >
      <Printer className="h-4 w-4" />
      <span>Print / Save as PDF</span>
    </button>
  );
}
