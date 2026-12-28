import { ImageResponse } from "next/og";
export const size = { width: 512, height: 512 };
export const contentType = "image/png";
export default function Icon() {
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "linear-gradient(145deg, #f5f5f5 0%, #d4d4d8 100%)", color: "#0a0a0b", fontSize: 220, fontWeight: 800, letterSpacing: -12, borderRadius: 96, fontFamily: "Arial" }}>TT</div>,
    size,
  );
}
