import { ImageResponse } from "next/og";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

export default function Icon() {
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
        <div style={{ position: "absolute", left: 5, top: 0, bottom: 0, width: 2, background: "#c2492f" }} />
        <div style={{ color: "#f2b43c", fontSize: 20, fontWeight: 700 }}>$</div>
      </div>
    ),
    { ...size }
  );
}
