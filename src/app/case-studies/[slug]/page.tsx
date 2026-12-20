import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CASE_STUDIES, SITE_CONFIG } from "@/data/catalog";

export function generateStaticParams() {
  return CASE_STUDIES.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const cs = CASE_STUDIES.find((item) => item.slug === slug);
  if (!cs) return { title: "Case Study Not Found" };

  return {
    title: `${cs.title} — ${cs.client}`,
    description: cs.summary,
    alternates: { canonical: `${SITE_CONFIG.siteUrl}/case-studies/${cs.slug}` },
  };
}

export default async function CaseStudyDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const cs = CASE_STUDIES.find((item) => item.slug === slug);
  if (!cs) notFound();

  return (
    <article className="mx-auto max-w-4xl px-6 py-20">
      <nav aria-label="Breadcrumb" className="text-sm text-slate-400">
        <Link href="/case-studies" className="hover:text-white">
          Case Studies
        </Link>
        <span className="mx-2">/</span>
        <span className="text-slate-200">{cs.client}</span>
      </nav>

      <header className="mt-8 border-b border-slate-800 pb-10">
        <div className="flex flex-wrap items-center gap-3">
          <span className="rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-400">
            {cs.industry}
          </span>
          <span className="rounded-full border border-slate-700 px-3 py-1 text-xs text-slate-300">
            Timeline: {cs.duration}
          </span>
        </div>

        <h1 className="mt-4 text-4xl font-bold tracking-tight text-white sm:text-5xl">
          {cs.title}
        </h1>
        <p className="mt-2 text-sm text-slate-400">Client: {cs.client}</p>

        <div className="mt-5 inline-block rounded-xl border border-emerald-500/30 bg-emerald-950/25 px-4 py-2.5">
          <p className="text-sm font-semibold text-emerald-200">Impact: {cs.headlineMetric}</p>
        </div>
      </header>

      <section className="space-y-10 py-12">
        <div>
          <h2 className="text-xl font-bold text-white">The Challenge</h2>
          <p className="mt-3 text-base leading-relaxed text-slate-300">{cs.challenge}</p>
        </div>

        <div>
          <h2 className="text-xl font-bold text-white">Our Solution</h2>
          <p className="mt-3 text-base leading-relaxed text-slate-300">{cs.solution}</p>
        </div>

        <div className="rounded-2xl border border-slate-800 bg-slate-900/50 p-7">
          <h2 className="text-xl font-bold text-white">Key Outcomes</h2>
          <ul className="mt-4 space-y-3 text-sm text-slate-300">
            {cs.results.map((r) => (
              <li key={r} className="flex items-start gap-2.5">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400" />
                {r}
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-lg font-semibold text-white">Technology Stack</h2>
          <div className="mt-3 flex flex-wrap gap-2">
            {cs.stack.map((tech) => (
              <span
                key={tech}
                className="rounded-lg border border-slate-800 bg-slate-950 px-3 py-1.5 text-xs font-medium text-slate-300"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </section>

      <div className="mt-6 rounded-2xl border border-slate-800 bg-slate-900/40 p-8 sm:flex sm:items-center sm:justify-between">
        <div>
          <h3 className="text-xl font-bold text-white">Facing a similar challenge?</h3>
          <p className="mt-1 text-sm text-slate-300">
            Talk with our architects about scoping your build.
          </p>
        </div>
        <Link
          href="/contact?track=B2B"
          className="mt-4 inline-block rounded-lg bg-sky-500 px-5 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-sky-400 sm:mt-0"
        >
          Start a Project
        </Link>
      </div>
    </article>
  );
}
