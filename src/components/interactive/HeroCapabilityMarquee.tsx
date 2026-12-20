"use client";

import { useState } from "react";

const PILLARS = [
  {
    id: "ai",
    label: "AI & RAG Systems",
    metric: "Grounded Citations",
    detail: "Domain-tuned LLM pipelines, document intelligence & VPC guardrails.",
  },
  {
    id: "cloud",
    label: "Cloud & FinOps",
    metric: "99.9% SLA Target",
    detail: "AWS, Azure & GCP microservices, Kafka streams & SBOM security.",
  },
  {
    id: "web",
    label: "Web & Mobile Apps",
    metric: "Core Web Vitals",
    detail: "Next.js storefronts, Flutter apps & conversion-focused UX.",
  },
  {
    id: "saas",
    label: "FinTech & Marketplaces",
    metric: "High Concurrency",
    detail: "Automated CMA workflows, geo-dispatch & enterprise telephony.",
  },
];

export function HeroCapabilityMarquee() {
  const [activeId, setActiveId] = useState(PILLARS[0].id);
  const active = PILLARS.find((p) => p.id === activeId) ?? PILLARS[0];

  return (
    <div className="mt-7">
      <div className="flex flex-wrap gap-2.5">
        {PILLARS.map((item) => {
          const selected = item.id === activeId;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveId(item.id)}
              className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold transition ${
                selected
                  ? "border-emerald-300 bg-emerald-400/20 text-emerald-200 shadow-sm shadow-emerald-500/20"
                  : "border-slate-700/90 bg-slate-900/70 text-slate-300 hover:border-emerald-400/60 hover:text-white"
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </div>

      <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-emerald-500/25 bg-slate-900/55 px-4 py-2.5 text-xs">
        <span className="text-slate-300">{active.detail}</span>
        <span className="rounded-md bg-emerald-400/15 px-2.5 py-0.5 font-semibold text-emerald-300">
          {active.metric}
        </span>
      </div>
    </div>
  );
}
