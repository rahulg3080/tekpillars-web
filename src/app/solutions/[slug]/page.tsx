import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { B2B_SOLUTIONS, SITE_CONFIG } from "@/data/catalog";

export function generateStaticParams() {
  return B2B_SOLUTIONS.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const solution = B2B_SOLUTIONS.find((item) => item.slug === slug);

  if (!solution) return { title: "Solution Not Found" };

  const url = `${SITE_CONFIG.siteUrl}/solutions/${solution.slug}`;

  return {
    title: solution.title,
    description: solution.overview,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      url,
      title: `${solution.title} | TekPillars Services`,
      description: solution.tagline,
    },
  };
}

export default async function SolutionDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const solution = B2B_SOLUTIONS.find((item) => item.slug === slug);

  if (!solution) notFound();

  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: solution.title,
    serviceType: solution.tagline,
    description: solution.overview,
    url: `${SITE_CONFIG.primaryDomain}/solutions/${solution.slug}`,
    provider: {
      "@type": "Organization",
      name: SITE_CONFIG.name,
      url: SITE_CONFIG.primaryDomain,
    },
    areaServed: "Worldwide",
  };

  return (
    <article className="mx-auto max-w-5xl px-6 py-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(serviceJsonLd).replace(/</g, "\\u003c"),
        }}
      />

      <nav aria-label="Breadcrumb" className="text-sm text-slate-400">
        <Link href="/solutions" className="hover:text-white">
          B2B Solutions
        </Link>
        <span className="mx-2">/</span>
        <span className="text-slate-200">{solution.title}</span>
      </nav>

      <header className="mt-8 border-b border-slate-800 pb-12">
        <span className="rounded-full bg-sky-500/10 px-3 py-1 text-xs font-semibold text-sky-400">
          B2B Enterprise Practice
        </span>
        <h1 className="mt-4 text-4xl font-bold tracking-tight text-white sm:text-5xl">
          {solution.title}
        </h1>
        <p className="mt-3 text-xl font-medium text-sky-300">{solution.tagline}</p>
        <p className="mt-5 max-w-3xl text-base leading-relaxed text-slate-300">
          {solution.overview}
        </p>

        <div className="mt-8 overflow-hidden rounded-2xl border border-slate-800 bg-slate-950">
          <Image
            src={solution.image}
            alt={solution.imageAlt}
            width={960}
            height={540}
            priority
            className="h-auto w-full object-cover"
          />
        </div>

        <div className="mt-8">
          <Link
            href="/contact?track=B2B"
            className="inline-block rounded-lg bg-sky-500 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-sky-400"
          >
            Request Architecture Consultation
          </Link>
        </div>
      </header>

      <section className="grid gap-10 py-12 md:grid-cols-2">
        <div className="rounded-2xl border border-slate-800 bg-slate-900/50 p-7">
          <h2 className="text-xl font-bold text-white">Core Deliverables</h2>
          <ul className="mt-4 space-y-3 text-sm text-slate-300">
            {solution.capabilities.map((cap) => (
              <li key={cap} className="flex items-start gap-2.5">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-400" />
                {cap}
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-2xl border border-slate-800 bg-slate-900/50 p-7">
          <h2 className="text-xl font-bold text-white">Target Business Outcomes</h2>
          <ul className="mt-4 space-y-3 text-sm text-slate-300">
            {solution.outcomes.map((outcome) => (
              <li key={outcome} className="flex items-start gap-2.5">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400" />
                {outcome}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-t border-slate-800 pt-10">
        <h2 className="text-lg font-semibold text-white">Primary Technologies</h2>
        <div className="mt-4 flex flex-wrap gap-2">
          {solution.stack.map((tech) => (
            <span
              key={tech}
              className="rounded-lg border border-slate-800 bg-slate-950 px-3.5 py-1.5 text-xs font-medium text-slate-300"
            >
              {tech}
            </span>
          ))}
        </div>
      </section>
    </article>
  );
}
