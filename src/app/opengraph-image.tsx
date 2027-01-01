import { ImageResponse } from "next/og";

export const alt = "TekPillars | AI, Cloud & Software Engineering, Noida";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#0b4a8b",
          backgroundImage:
            "radial-gradient(circle at 88% 18%, rgba(14, 165, 233, 0.22), transparent 45%), radial-gradient(circle at 12% 85%, rgba(245, 168, 28, 0.16), transparent 45%)",
          padding: "64px 72px",
          color: "#f8fafc",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ display: "flex", alignItems: "center", fontSize: 38, fontWeight: 800 }}>
              <span>tekpillars</span>
              <span style={{ color: "#0284c7" }}>.</span>
            </div>
            <span style={{ fontSize: 16, color: "#cbddf2" }}>Intelligent solutions</span>
          </div>

          <div style={{ display: "flex", gap: "12px" }}>
            <div
              style={{
                backgroundColor: "rgba(56, 189, 248, 0.14)",
                border: "1px solid rgba(56, 189, 248, 0.4)",
                color: "#7dd3fc",
                padding: "8px 18px",
                borderRadius: "9999px",
                fontSize: 18,
                fontWeight: 600,
              }}
            >
              AI &amp; Cloud Engineering
            </div>
            <div
              style={{
                backgroundColor: "rgba(245, 168, 28, 0.14)",
                border: "1px solid rgba(245, 168, 28, 0.4)",
                color: "#ffd470",
                padding: "8px 18px",
                borderRadius: "9999px",
                fontSize: 18,
                fontWeight: 600,
              }}
            >
              SaaS &amp; D2C Platforms
            </div>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", maxWidth: "960px" }}>
          <div
            style={{
              fontSize: 60,
              fontWeight: 800,
              lineHeight: 1.12,
              letterSpacing: "-0.02em",
              color: "#ffffff",
            }}
          >
            Engineering AI, cloud and commerce platforms that scale.
          </div>
          <div
            style={{
              marginTop: "22px",
              fontSize: 26,
              lineHeight: 1.4,
              color: "#cbd5e1",
            }}
          >
            Production RAG Systems • Cloud-Native Architecture • FinTech, Marketplace &amp; D2C Products
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid #2a6fb5",
            paddingTop: "24px",
            fontSize: 20,
            color: "#cbddf2",
          }}
        >
          <span>tekpillars.com</span>
          <span>Sector TZ-4, Noida • Global Delivery</span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
