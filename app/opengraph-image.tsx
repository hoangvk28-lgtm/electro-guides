export const dynamic = "force-static";

import { ImageResponse } from "next/og";
import { ElectroMark } from "./brand-mark";

export const alt = "ElectroGuides: independent electronics buying guides";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: 80, background: "#16202E", color: "#F5F7FA" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 28 }}>
          <ElectroMark size={120} />
          <div style={{ display: "flex", fontSize: 84, fontWeight: 700, letterSpacing: -2 }}>
            <span>Electro</span><span style={{ color: "#5B9DF0" }}>Guides</span>
          </div>
        </div>
        <div style={{ marginTop: 40, fontSize: 40, color: "rgba(245,247,250,0.75)" }}>Electronics, judged on the specs that decide performance.</div>
        <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 18, display: "flex", background: "repeating-linear-gradient(-45deg, #1E6FD9 0 22px, #16202E 22px 44px)" }} />
      </div>
    ),
    { ...size }
  );
}
