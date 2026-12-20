"use client";

import { useState } from "react";
import { RevealOnScroll } from "./MotionPrimitives";

const ROADMAP_STAGES = [
  {
    step: "01",
    window: "DAYS 1–3",
    title: "AI Discovery & Architecture Scope",
    badge: "System Blueprint Ready",
    summary:
      "Domain modeling, RAG/data feasibility, HLD/LLD system diagrams, and milestone planning with principal architects.",
    deliverables: ["Architecture RFC & ADRs", "Cloud/AI Cost Sizing", "Sprint & Risk Plan"],
    align: "left" as const,
  },
  {
    step: "02",
    window: "DAYS 4–10",
    title: "UX Systems & Interactive Prototyping",
    badge: "Design System Approved",
    summary:
      "Responsive component libraries, user-journey flows, and accessibility checks aligned to conversion goals.",
    deliverables: ["Figma Component Kit", "Mobile & Desktop Flows", "Schema SEO Blueprint"],
    align: "right" as const,
  },
  {
    step: "03",
    window: "DAYS 11–25",
    title: "Agile Sprints, APIs & Cloud Core",
    badge: "Active CI/CD Pipelines",
    summary:
      "Parallel Next.js/Flutter, .NET/Node.js, and vector/database engineering with weekly working demos.",
    deliverables: ["Typed API Contracts", "RAG / DB Indexing", "Preview Environments"],
    align: "left" as const,
  },
  {
    step: "04",
    window: "DAYS 26–30",
    title: "QA Automation, SBOM & Load Hardening",
    badge: "Security Gate Passed",
    summary:
      "End-to-end regression suites, dependency/SBOM vulnerability audits, and concurrency tuning before cutover.",
    deliverables: ["SBOM & Auth Checks", "Load & Latency Report", "Zero-Downtime Runbook"],
    align: "right" as const,
  },
  {
    step: "05",
    window: "ONGOING SLA",
    title: "Production Launch & Observability",
    badge: "99.9% Target Telemetry",
    summary:
      "Staged rollouts, live error/latency alerting, FinOps right-sizing, and iterative growth experiments.",
    deliverables: ["Live Metrics & Alerts", "Automated Backups", "Quarterly Roadmap Tune"],
    align: "left" as const,
  },
];

export function EngineeringRoadmapTimeline() {
  const [activeStep, setActiveStep] = useState(ROADMAP_STAGES[0].step);

  return (
    <div className="relative mt-12">
      {/* Center / Left Glowing Spine */}
      <div
        aria-hidden="true"
        className="absolute left-5 top-2 bottom-2 w-0.5 bg-gradient-to-b from-sky-400 via-emerald-400 to-sky-500/30 md:left-1/2 md:-translate-x-1/2"
      />

      <div className="space-y-8">
        {ROADMAP_STAGES.map((stage, idx) => {
          const isSelected = activeStep === stage.step;
          const isRightOnDesktop = stage.align === "right";

          return (
            <RevealOnScroll key={stage.step} delayMs={idx * 70}>
              <div className="relative grid items-center gap-4 md:grid-cols-12">
                {/* Step Node */}
                <button
                  type="button"
                  onClick={() => setActiveStep(stage.step)}
                  aria-label={`Focus step ${stage.step}: ${stage.title}`}
                  className={`absolute left-0 z-10 flex h-11 w-11 items-center justify-center rounded-full border font-mono text-xs font-bold transition md:left-1/2 md:-translate-x-1/2 ${
                    isSelected
                      ? "scale-110 border-emerald-300 bg-emerald-400 text-slate-950 shadow-lg shadow-emerald-500/40"
                      : "border-sky-400/60 bg-slate-950 text-sky-300 hover:border-emerald-400"
                  }`}
                >
                  {stage.step}
                </button>

                {/* Card */}
                <div
                  onClick={() => setActiveStep(stage.step)}
                  className={`ml-16 cursor-pointer rounded-2xl border p-6 transition md:ml-0 md:col-span-5 ${
                    isRightOnDesktop ? "md:col-start-8" : "md:col-start-1"
                  } ${
                    isSelected
                      ? "border-emerald-400/70 bg-slate-900/90 shadow-xl shadow-emerald-950/30"
                      : "border-slate-800 bg-slate-950/90 hover:border-sky-500/50"
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded-full bg-sky-500/15 px-3 py-0.5 font-mono text-[11px] font-semibold text-sky-300">
                      {stage.window}
                    </span>
                    <span className="text-[11px] font-semibold text-emerald-400">
                      ✓ {stage.badge}
                    </span>
                  </div>

                  <h3 className="mt-3 text-lg font-bold text-white">{stage.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">{stage.summary}</p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {stage.deliverables.map((d) => (
                      <span
                        key={d}
                        className="rounded-md border border-slate-800 bg-slate-950 px-2.5 py-1 text-[11px] text-slate-300"
                      >
                        {d}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </RevealOnScroll>
          );
        })}
      </div>
    </div>
  );
}
