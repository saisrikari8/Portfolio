interface GlowDividerProps {
  withNode?: boolean;
  className?: string;
}

export default function GlowDivider({
  withNode = false,
  className = "",
}: GlowDividerProps) {
  return (
    <div
      data-hairline-wipe
      aria-hidden="true"
      className={`relative flex items-center ${className}`}
    >
      <div className="editorial-hairline w-full" />
      {withNode && (
        <span className="absolute left-0 h-2 w-2 rotate-45 border border-[#C65D3B] bg-[#F5EFE4]" />
      )}
    </div>
  );
}
