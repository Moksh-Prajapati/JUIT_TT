import { ImageResponse } from "next/og";
export const runtime = "nodejs";
export const alt = "JUIT Timetable — Time Table Committee";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export default function OpenGraphImage() {
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 72, background: "radial-gradient(ellipse 80% 420px at 50% -80px, rgba(255,255,255,0.12), transparent 70%), linear-gradient(180deg,#121214 0%,#0a0a0b 100%)", color: "#f5f5f5", fontFamily: "Arial" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
        <div style={{ width: 88, height: 88, borderRadius: 22, background: "linear-gradient(145deg,#ffffff 0%,#d4d4d8 100%)", color: "#0a0a0b", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 44, fontWeight: 800 }}>TT</div>
        <div style={{ fontSize: 30, opacity: 0.9, color: "#d4d4d8" }}>Time Table Committee · Jaypee University of Information Technology, Solan</div>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        <div style={{ fontSize: 84, fontWeight: 800, lineHeight: 1.05, color: "#f5f5f5" }}>JUIT Timetable</div>
        <div style={{ fontSize: 36, opacity: 0.88, color: "#d4d4d8" }}>Faculty, section and room timetables — always the current version</div>
      </div>
      <div style={{ display: "flex", gap: 18, fontSize: 26, opacity: 0.78, color: "#9a9aa2" }}><span>Change alerts</span><span>·</span><span>Daily reminders</span><span>·</span><span>Excel download</span><span>·</span><span>Calendar feed</span></div>
    </div>,
    size,
  );
}
