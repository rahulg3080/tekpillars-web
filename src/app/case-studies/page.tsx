import type { Metadata } from "next";
import Link from "next/link";
import { CASE_STUDIES } from "@/data/catalog";

export const metadata: Metadata = {
  title: "Case Studies — Real Client Outcomes",
  description:
    "Explore how TekPillars Services delivered FinTech SaaS automation, high-concurrency marketplace dispatch, and faster D2C e-commerce storefronts.",
};

export default function CaseStudiesPage() {
  return (
    <div className="mx-auto max-w-7xl px-6 py-20">
      <div className="max-w-3xl">
        <p className="text-xs font-semibold uppercase tracking-widest text-emerald-400">
          Case Studies
        </p>
        <h1 className="mt-3 text-4xl font-bold tracking-tight text-white sm:text-5xl">
          Real Engineering Challenges. Measurable Client Impact.
        </h1>
        <p className="mt-5 text-lg text-slate-300">
          See how our architecture-first delivery turns complex workflows into scalable software
          platforms across FinTech, marketplaces, and D2C commerce.
        </p>
      </div>

      <div className="mt-14 grid gap-8 md:grid-cols-3">
        {CASE_STUDIES.map((cs) => (
          <article
            key={cs.slug}
            className="flex flex-col justify-between rounded-2xl border border-slate-800 bg-slate-900/50 p-7 transition hover:border-emerald-500/60"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-400">
                  {cs.industry}
                </span>
                <span className="text-xs text-slate-400">{cs.duration}</span>
              </div>

              <h2 className="mt-5 text-xl font-bold text-white">{cs.title}</h2>
              <p className="mt-1 text-xs font-medium text-slate-400">Client: {cs.client}</p>

              <div className="mt-4 rounded-lg border border-emerald-500/25 bg-emerald-950/20 px-3.5 py-2.5">
                <p className="text-xs font-semibold text-emerald-200">{cs.headlineMetric}</p>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-slate-300">{cs.summary}</p>
            </div>

            <div className="mt-6 border-t border-slate-800 pt-5">
              <Link
                href={`/case-studies/${cs.slug}`}
                className="inline-block text-sm font-semibold text-emerald-400 hover:underline"
              >
                Read Full Case Study →
              </Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
