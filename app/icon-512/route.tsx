import { ImageResponse } from "next/og";

export async function GET() {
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
        <div style={{ position: "absolute", left: 86, top: 0, bottom: 0, width: 16, background: "#c2492f" }} />
        <div style={{ color: "#f2b43c", fontSize: 310, fontWeight: 700 }}>$</div>
      </div>
    ),
    { width: 512, height: 512 }
  );
}
