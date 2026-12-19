import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          position: "relative",
          alignItems: "center",
          justifyContent: "center",
          background: "#16120e",
        }}
      >
        <div style={{ position: "absolute", left: 30, top: 0, bottom: 0, width: 6, background: "#c2492f" }} />
        <div style={{ color: "#f2b43c", fontSize: 108, fontWeight: 700 }}>$</div>
      </div>
    ),
    { ...size }
  );
}
