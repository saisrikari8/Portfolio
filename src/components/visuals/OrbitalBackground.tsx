type OrbitalVariant =
  | "identity"
  | "journey"
  | "creations"
  | "universe"
  | "research"
  | "recognition"
  | "connection";

interface OrbitalBackgroundProps {
  variant: OrbitalVariant;
}

/**
 * Warm architectural drafting arcs in terracotta, earthy green, and natural wood tones.
 */
export default function OrbitalBackground({ variant }: OrbitalBackgroundProps) {
  const alignment: Record<OrbitalVariant, string> = {
    identity: "right-[-10%] top-12 opacity-45",
    journey: "left-[-10%] bottom-10 opacity-40",
    creations: "right-[-8%] top-20 opacity-40",
    universe: "left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 opacity-45",
    research: "right-[-6%] top-1/4 opacity-45",
    recognition: "left-[-8%] top-1/3 opacity-40",
    connection: "left-1/2 bottom-[-22%] -translate-x-1/2 opacity-50",
  };

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <div className="campus-drafting-grid absolute inset-0 opacity-45" />
      <svg
        viewBox="0 0 600 600"
        fill="none"
        className={`absolute h-[500px] w-[500px] sm:h-[640px] sm:w-[640px] ${alignment[variant]}`}
      >
        <circle
          cx="300"
          cy="300"
          r="245"
          stroke="rgba(139,98,64,0.22)"
          strokeWidth="0.9"
          strokeDasharray="4 6"
        />
        <ellipse
          cx="300"
          cy="300"
          rx="270"
          ry="118"
          transform="rotate(-22 300 300)"
          stroke="rgba(198,93,59,0.22)"
          strokeWidth="0.9"
        />
        <ellipse
          cx="300"
          cy="300"
          rx="230"
          ry="96"
          transform="rotate(30 300 300)"
          stroke="rgba(46,79,62,0.22)"
          strokeWidth="0.9"
        />
        <circle cx="115" cy="185" r="2.8" fill="#C65D3B" fillOpacity="0.55" />
        <circle cx="485" cy="390" r="2.8" fill="#2E4F3E" fillOpacity="0.55" />
      </svg>
    </div>
  );
}
