import { ImageResponse } from "next/og";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Rishabh Singh, Full Stack & GenAI Developer";
export default function OG() {
  return new ImageResponse(<div style={{ display: "flex", flexDirection: "column", justifyContent: "center", width: "100%", height: "100%", padding: 80, background: "#090909", color: "#f2f0e9" }}><div style={{ fontSize: 100 }}>Rishabh Singh</div><div style={{ fontSize: 46, color: "#c6ff3d" }}>Full Stack & GenAI Developer</div></div>, size);
}
