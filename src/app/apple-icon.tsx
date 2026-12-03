import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", borderRadius: 38, background: "#14243a", border: "4px solid #286090", color: "#c6a66b", fontSize: 122, fontWeight: 900, letterSpacing: -13 }}>
      N
    </div>,
    { ...size }
  );
}
