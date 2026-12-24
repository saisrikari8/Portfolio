import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#F5EFE4",
          border: "8px solid #C65D3B",
          borderRadius: "36px",
          color: "#1F2421",
          fontSize: 64,
          fontWeight: 700,
          fontFamily: "serif",
        }}
      >
        SS
      </div>
    ),
    { ...size }
  );
}
