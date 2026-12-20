import { ImageResponse } from "next/og";
import { B2B_SOLUTIONS } from "@/data/catalog";

export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export function generateStaticParams() {
  return B2B_SOLUTIONS.map((solution) => ({ slug: solution.slug }));
}

export default async function SolutionOpenGraphImage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const solution = B2B_SOLUTIONS.find((item) => item.slug === slug);

  const title = solution?.title ?? "Enterprise Software & Cloud Solutions";
  const tagline =
    solution?.tagline ??
    "Scalable B2B Architecture, AI/ML Systems & Cloud Modernization";
  const stack = solution?.stack ?? ["Next.js", ".NET", "Python", "AWS / Azure"];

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
            "radial-gradient(circle at 86% 18%, rgba(56, 189, 248, 0.25), transparent 50%)",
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
              <span style={{ color: "#0284c7" }}>.</span>
            </div>
            <span style={{ fontSize: 15, color: "#94a3b8" }}>Intelligent solutions</span>
          </div>

          <div
            style={{
              backgroundColor: "rgba(56, 189, 248, 0.16)",
              border: "1px solid rgba(56, 189, 248, 0.45)",
              color: "#7dd3fc",
              padding: "8px 20px",
              borderRadius: "9999px",
              fontSize: 18,
              fontWeight: 700,
            }}
          >
            B2B Enterprise Solution
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", maxWidth: "980px" }}>
          <div
            style={{
              fontSize: 64,
              fontWeight: 800,
              lineHeight: 1.1,
              letterSpacing: "-0.02em",
              color: "#ffffff",
            }}
          >
            {title}
          </div>
          <div
            style={{
              marginTop: "22px",
              fontSize: 28,
              lineHeight: 1.38,
              color: "#7dd3fc",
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
            tekpillars.com/solutions/{slug}
          </span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
