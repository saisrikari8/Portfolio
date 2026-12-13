"use client";

import dynamic from "next/dynamic";

const CampusWorldCanvas = dynamic(
  () => import("@/components/three/CampusWorldCanvas"),
  {
    ssr: false,
    loading: () => (
      <div
        aria-hidden="true"
        className="campus-drafting-grid pointer-events-none fixed inset-0 z-0 bg-[#F5EFE4]"
      />
    ),
  }
);

export default function CinematicUniverseWrapper() {
  return <CampusWorldCanvas />;
}
