import { ImageResponse } from "next/og";

export const alt = "LemontaKode — Make work simpler. Make life easier.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#081d3a", color: "#fff", padding: 80 }}>
        <div style={{ display: "flex", fontSize: 40, fontWeight: 700, color: "#ffc928" }}>LemontaKode</div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 76, fontWeight: 700, lineHeight: 1.05 }}>Custom software, automation &amp; AI that make work simpler.</div>
          <div style={{ display: "flex", fontSize: 30, marginTop: 28, color: "rgba(255,255,255,0.7)" }}>Serving businesses and individuals worldwide</div>
        </div>
      </div>
    ),
    size
  );
}
