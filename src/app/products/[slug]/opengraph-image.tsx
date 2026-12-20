import { ImageResponse } from "next/og";
import { B2C_PRODUCTS } from "@/data/catalog";

export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export function generateStaticParams() {
  return B2C_PRODUCTS.map((product) => ({ slug: product.slug }));
}

export default async function ProductOpenGraphImage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = B2C_PRODUCTS.find((item) => item.slug === slug);

  const title = product?.name ?? "TekPillars Client Case Study";
  const tagline =
    product?.tagline ?? "Delivered FinTech, Marketplace, Telecom & D2C Platforms";
  const segment = product?.segment ?? "Client Delivery";
  const status = product?.status ?? "Delivered";
  const stack = product?.stack ?? ["Next.js", "TypeScript", "Cloud", "SEO"];

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#020617",
          backgroundImage:
            "radial-gradient(circle at 85% 20%, rgba(16, 185, 129, 0.24), transparent 50%)",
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
            <div style={{ display: "flex", alignItems: "center", fontSize: 34, fontWeight: 800 }}>
              <span>tekpillars</span>
              <span style={{ color: "#34d399" }}>.</span>
            </div>
            <span style={{ fontSize: 15, color: "#94a3b8" }}>Intelligent solutions</span>
          </div>

          <div style={{ display: "flex", gap: "12px" }}>
            <div
              style={{
                backgroundColor: "rgba(16, 185, 129, 0.16)",
                border: "1px solid rgba(16, 185, 129, 0.45)",
                color: "#6ee7b7",
                padding: "8px 18px",
                borderRadius: "9999px",
                fontSize: 18,
                fontWeight: 700,
              }}
            >
              {segment}
            </div>
            <div
              style={{
                backgroundColor: "#0f172a",
                border: "1px solid #334155",
                color: "#e2e8f0",
                padding: "8px 18px",
                borderRadius: "9999px",
                fontSize: 18,
                fontWeight: 600,
              }}
            >
              {status}
            </div>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", maxWidth: "980px" }}>
          <div
            style={{
              fontSize: 68,
              fontWeight: 800,
              lineHeight: 1.08,
              letterSpacing: "-0.02em",
              color: "#ffffff",
            }}
          >
            {title}
          </div>
          <div
            style={{
              marginTop: "20px",
              fontSize: 30,
              lineHeight: 1.35,
              color: "#6ee7b7",
              fontWeight: 600,
            }}
          >
            {tagline}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid #1e293b",
            paddingTop: "24px",
          }}
        >
          <div style={{ display: "flex", gap: "10px" }}>
            {stack.slice(0, 4).map((tech) => (
              <div
                key={tech}
                style={{
                  backgroundColor: "#0f172a",
                  border: "1px solid #1e293b",
                  color: "#cbd5e1",
                  padding: "6px 14px",
                  borderRadius: "8px",
                  fontSize: 18,
                }}
              >
                {tech}
              </div>
            ))}
          </div>
          <span style={{ fontSize: 20, color: "#94a3b8" }}>
            tekpillars.com/products/{slug}
          </span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
