import { ImageResponse } from "next/og";

export const size = {
  width: 32,
  height: 32,
};
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#ffffff",
          borderRadius: "7px",
          border: "1px solid #cbd5e1",
          fontFamily: "sans-serif",
          fontSize: 19,
          fontWeight: 900,
          letterSpacing: "-0.05em",
        }}
      >
        <span style={{ color: "#0284c7" }}>T</span>
        <span style={{ color: "#334155" }}>P</span>
      </div>
    ),
    {
      ...size,
    }
  );
}
