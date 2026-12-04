export const dynamic = "force-static";

import { ImageResponse } from "next/og";
import { ElectroGlyph } from "./brand-mark";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#1E6FD9" }}>
        <ElectroGlyph size={128} />
      </div>
    ),
    { ...size }
  );
}
