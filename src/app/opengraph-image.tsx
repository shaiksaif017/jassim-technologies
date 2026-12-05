import { ImageResponse } from "next/og";

export const alt = "Jassim Al Hajri Technologies — Website Design & Development";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: "0 96px", background: "radial-gradient(80% 90% at 85% 10%, #10402f 0%, #04100c 70%)", color: "#f6f8f7", fontFamily: "serif" }}>
        <div style={{ fontSize: 24, letterSpacing: 8, color: "#5fe0ac", textTransform: "uppercase" }}>Professional website solutions</div>
        <div style={{ fontSize: 78, lineHeight: 1.05, marginTop: 24 }}>Website Design</div>
        <div style={{ fontSize: 78, lineHeight: 1.05, display: "flex" }}><span style={{ color: "#1fbf84" }}>&amp;</span>&nbsp;Development</div>
        <div style={{ fontSize: 30, marginTop: 36, opacity: 0.85 }}>Jassim Al Hajri Technologies</div>
      </div>
    ),
    size
  );
}
