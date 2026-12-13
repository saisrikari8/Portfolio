import { ImageResponse } from "next/og";
import { PROFILE } from "@/data/profile";

export const runtime = "edge";
export const alt = `${PROFILE.name} — ${PROFILE.conceptName}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px",
          backgroundColor: "#F5EFE4",
          backgroundImage:
            "radial-gradient(circle at 85% 20%, rgba(198,93,59,0.16) 0%, rgba(46,79,62,0.12) 48%, rgba(245,239,228,0.95) 100%)",
          color: "#1F2421",
          fontFamily: "serif",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontSize: 20,
            letterSpacing: "0.22em",
            color: "#C65D3B",
          }}
        >
          <span>{PROFILE.conceptName}</span>
          <span style={{ color: "#2E4F3E" }}>3D CREATIVE CAMPUS</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div style={{ fontSize: 64, fontWeight: 700, lineHeight: 1.05 }}>
            {PROFILE.name}
          </div>
          <div style={{ fontSize: 28, color: "#4A524C" }}>
            {PROFILE.positioning}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(31,36,33,0.18)",
            paddingTop: "24px",
            fontSize: 20,
            color: "#2E4F3E",
          }}
        >
          <span>VELTRIX · Rent &amp; Share · Smart Laptop Finder · Focus Cannon</span>
          <span style={{ color: "#C65D3B" }}>ICSCNA 2026</span>
        </div>
      </div>
    ),
    size
  );
}
