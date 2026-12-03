import { ImageResponse } from "next/og";

export const alt = "NEXORA by Emanuel Kirui — Technology built with purpose";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 76, background: "#14243a", color: "#f4f6f9", fontFamily: "Arial" }}>
      <div style={{ display: "flex", flexDirection: "row", alignItems: "center", gap: 18 }}>
        <div style={{ width: 62, height: 62, display: "flex", alignItems: "center", justifyContent: "center", border: "2px solid #8bb8ff", borderRadius: 12, color: "#c6a66b", fontSize: 43, fontWeight: 900 }}>N</div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 34, fontWeight: 900, letterSpacing: 5 }}>NEXORA</div>
          <div style={{ display: "flex", color: "#aab8c9", fontSize: 17 }}>BY EMANUEL KIRUI</div>
        </div>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
        <div style={{ display: "flex", fontSize: 58, lineHeight: 1.08, fontWeight: 800, letterSpacing: -2 }}>Technology built with purpose.</div>
        <div style={{ display: "flex", color: "#b7c5d5", fontSize: 24 }}>Backend systems · Web engineering · AI · Cloud</div>
      </div>
      <div style={{ display: "flex", flexDirection: "row", justifyContent: "space-between", alignItems: "center", color: "#c6a66b", fontSize: 17, letterSpacing: 2 }}>
        <div style={{ display: "flex" }}>SOFTWARE ENGINEERING</div>
        <div style={{ display: "flex" }}>KENYA · GLOBAL</div>
      </div>
    </div>,
    { ...size }
  );
}
