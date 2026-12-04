export const dynamic = "force-static";

import { ImageResponse } from "next/og";
import { ElectroGlyph } from "./brand-mark";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

// Solid blue field with an off-white bolt: the highest-contrast pairing in the
// palette, so the silhouette still reads in a 16px browser tab.
export default function Icon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#1E6FD9", borderRadius: 12 }}>
        <ElectroGlyph size={48} />
      </div>
    ),
    { ...size }
  );
}
