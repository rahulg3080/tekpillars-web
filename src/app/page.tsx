import Image from "next/image";
import Link from "next/link";
import {
  B2B_SOLUTIONS,
  B2C_PRODUCTS,
  ENGAGEMENT_MODELS,
  HOMEPAGE_FAQS,
  PROOF_METRICS,
  SITE_CONFIG,
  TESTIMONIALS,
} from "@/data/catalog";
import { DualTrackInquiryForm } from "@/components/interactive/DualTrackInquiryForm";
import { PlexusGeodesicSphere } from "@/components/interactive/PlexusGeodesicSphere";

const homeStructuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "FAQPage",
      mainEntity: HOMEPAGE_FAQS.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.answer,
        },
      })),
    },
    ...B2B_SOLUTIONS.map((sol) => ({
      "@type": "Service",
      name: sol.title,
      serviceType: sol.tagline,
      description: sol.overview,
      url: `${SITE_CONFIG.primaryDomain}/solutions/${sol.slug}`,
      provider: {
        "@type": "Organization",
        name: SITE_CONFIG.name,
        url: SITE_CONFIG.primaryDomain,
      },
      areaServed: "Worldwide",
    })),
  ],
};

export default function HomePage() {
  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(homeStructuredData).replace(/</g, "\\u003c"),
        }}
      />

      {/* 1. Above-the-Fold Value Proposition Hero + Architecture Visual */}
      <section className="mx-auto max-w-7xl px-6 pb-16 pt-16 md:pb-24 md:pt-24">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3.5 py-1 text-xs font-semibold text-emerald-300">
              <span>Noida, India • Global Enterprise &amp; Product Delivery</span>
            </div>

            <h1 className="mt-6 text-4xl font-bold tracking-tight text-white sm:text-6xl sm:leading-[1.08]">
              Engineering AI, cloud and commerce platforms that scale
            </h1>

            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-300">
              TekPillars is a Noida-based software team building production RAG systems, cloud-native
              platforms and high-conversion digital products for enterprises and fast-growing brands.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Link
                href="/contact"
                className="rounded-lg bg-emerald-400 px-6 py-3.5 text-sm font-semibold text-slate-950 transition hover:bg-emerald-300"
              >
                Book Free Consultation
              </Link>
              <Link
                href="#client-work"
                className="rounded-lg border border-slate-700 bg-slate-900/60 px-6 py-3.5 text-sm font-semibold text-white transition hover:border-slate-500"
              >
                See Our Work
              </Link>
            </div>
          </div>

          {/* Unique Hero Architecture Visual */}
          <div className="lg:col-span-5">
            <div className="relative overflow-hidden rounded-2xl border border-emerald-300/40 bg-white/95 p-2 shadow-2xl shadow-emerald-950/40">
              <PlexusGeodesicSphere variant="hero" className="absolute inset-0 z-10 h-full w-full opacity-55 mix-blend-multiply" />
              <Image
                src="/images/hero/banner-ai-cloud-commerce.png"
                alt="TekPillars Services white-and-blue architecture banner highlighting AI/ML Solutions, Cloud Architecture, and Web & Mobile Apps"
                width={1344}
                height={756}
                priority
                className="h-auto w-full rounded-xl object-cover"
              />
            </div>
          </div>
        </div>

        {/* Proof Strip */}
        <div className="mt-16 grid gap-4 rounded-2xl border border-slate-800 bg-slate-900/50 p-6 sm:grid-cols-2 lg:grid-cols-4">
          {PROOF_METRICS.map((metric) => (
            <div key={metric.label} className="border-slate-800 lg:border-r lg:pr-4 last:border-r-0">
              <p className="text-3xl font-bold tracking-tight text-white">{metric.value}</p>
              <p className="mt-1 text-sm font-semibold text-emerald-400">{metric.label}</p>
              <p className="mt-1 text-xs leading-relaxed text-slate-400">{metric.detail}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 2. Client Products & Measurable Outcomes */}
      <section id="client-work" className="border-t border-slate-800/80 py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-emerald-400">
                Proven Client Outcomes
              </span>
              <h2 className="mt-2 text-3xl font-bold text-white">
                Delivered FinTech, Marketplace, Telecom &amp; D2C Platforms
              </h2>
            </div>
            <Link href="/products" className="text-sm font-medium text-emerald-400 hover:underline">
              Explore all case studies →
            </Link>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {B2C_PRODUCTS.map((product) => (
              <Link
                key={product.slug}
                href={`/products/${product.slug}`}
                className="group flex flex-col justify-between rounded-2xl border border-slate-800 bg-slate-900/50 p-6 transition hover:border-emerald-500/60"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-400">
                      {product.segment}
                    </span>
                    <span className="text-xs text-slate-400">{product.status}</span>
                  </div>

                  <div
                    className={`mt-4 flex h-12 w-32 items-center justify-center rounded-lg px-2.5 py-1.5 ${
                      product.logoBg === "slate"
                        ? "border border-slate-700 bg-slate-800"
                        : "bg-white"
                    }`}
                  >
                    <Image
                      src={product.logo}
                      alt={product.logoAlt}
                      width={116}
                      height={40}
                      className="max-h-9 w-auto object-contain"
                    />
                  </div>

                  <h3 className="mt-4 text-xl font-semibold text-white group-hover:text-emerald-400">
                    {product.name}
                  </h3>
                  <p className="mt-0.5 text-xs font-medium text-slate-400">
                    Client: {product.client}
                  </p>

                  {/* Measurable Outcome Highlight */}
                  <div className="mt-3 rounded-lg border border-emerald-500/20 bg-emerald-950/20 p-2.5">
                    <p className="text-xs font-medium leading-relaxed text-emerald-200">
                      {product.outcomeMetric}
                    </p>
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-slate-300">{product.summary}</p>
                </div>

                <div className="mt-5 flex flex-wrap gap-1.5 border-t border-slate-800/80 pt-4">
                  {product.stack.slice(0, 3).map((tech) => (
                    <span
                      key={tech}
                      className="rounded bg-slate-950 px-2 py-0.5 text-xs text-slate-400"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Richer B2B Engineering Solutions with Custom Architecture Visuals */}
      <section className="border-t border-slate-800/80 bg-slate-900/40 py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-2xl">
              <span className="text-xs font-semibold uppercase tracking-wider text-emerald-400">
                Enterprise Software Engineering
              </span>
              <h2 className="mt-2 text-3xl font-bold text-white">
                B2B Practice Areas &amp; Core Capabilities
              </h2>
              <p className="mt-2 text-sm text-slate-300">
                Full-lifecycle architecture, AI workflow integration, and cloud modernization built
                for regulated and high-growth businesses.
              </p>
            </div>
            <Link href="/solutions" className="text-sm font-medium text-emerald-400 hover:underline">
              Compare all solutions →
            </Link>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {B2B_SOLUTIONS.map((solution) => (
              <Link
                key={solution.slug}
                href={`/solutions/${solution.slug}`}
                className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-800 bg-slate-950 transition hover:border-emerald-400/60"
              >
                <div>
                  <div className="border-b border-slate-800/80 bg-slate-900/60">
                    <Image
                      src={solution.image}
                      alt={solution.imageAlt}
                      width={640}
                      height={360}
                      className="h-44 w-full object-cover transition duration-300 group-hover:scale-[1.02]"
                    />
                  </div>

                  <div className="p-7">
                    <h3 className="text-xl font-bold text-white group-hover:text-emerald-400">
                      {solution.title}
                    </h3>
                    <p className="mt-2 text-sm font-medium text-emerald-300/90">{solution.tagline}</p>
                    <p className="mt-3 text-sm leading-relaxed text-slate-300">{solution.overview}</p>

                    <ul className="mt-5 space-y-2 border-t border-slate-800/80 pt-4 text-xs text-slate-300">
                      {solution.capabilities.map((cap) => (
                        <li key={cap} className="flex items-start gap-2">
                          <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-400" />
                          <span>{cap}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 px-7 pb-7">
                  {solution.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md bg-slate-900 px-2.5 py-1 text-xs font-medium text-slate-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Trust Signals: Leadership, Certifications & Engagement Models */}
      <section className="border-t border-slate-800/80 py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-8 rounded-2xl border border-slate-800 bg-slate-900/50 p-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <span className="text-xs font-semibold uppercase tracking-wider text-emerald-400">
                Why Enterprise Buyers Choose TekPillars
              </span>
              <h2 className="mt-2 text-2xl font-bold text-white sm:text-3xl">
                Architect-Led Delivery Backed by Cloud &amp; Project Governance
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-300">
                Founded and led by <strong className="text-white">Rahul Gupta</strong> (18+ years
                in enterprise solution architecture, cloud platforms, and high-volume transactional
                systems), TekPillars pairs senior architectural oversight with agile product pods in
                Noida.
              </p>

              <div className="mt-5 flex flex-wrap gap-2.5">
                {[
                  "PMP® Certified Delivery",
                  "AWS Certified Cloud Architecture",
                  "GCP Professional Cloud Architect",
                  "OWASP & SBOM Security Standards",
                ].map((badge) => (
                  <span
                    key={badge}
                    className="rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-300"
                  >
                    {badge}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex flex-col justify-between border-t border-slate-800 pt-6 lg:col-span-5 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
              <div>
                <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-400">
                  Client Testimonials
                </h3>
                <blockquote className="mt-3 text-sm italic leading-relaxed text-slate-200">
                  &ldquo;{TESTIMONIALS[0].quote}&rdquo;
                </blockquote>
                <p className="mt-2 text-xs font-semibold text-emerald-400">
                  — {TESTIMONIALS[0].role}, {TESTIMONIALS[0].company}
                </p>
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  href="/about"
                  className="text-sm font-semibold text-emerald-400 hover:underline"
                >
                  Meet Leadership &amp; Standards →
                </Link>
              </div>
            </div>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {TESTIMONIALS.map((item) => (
              <figure
                key={item.company}
                className="flex flex-col justify-between rounded-2xl border border-slate-800 bg-slate-950 p-6"
              >
                <div>
                  <span className="rounded-full bg-slate-900 px-2.5 py-1 text-xs font-medium text-emerald-400">
                    {item.track}
                  </span>
                  <blockquote className="mt-4 text-sm leading-relaxed text-slate-300">
                    &ldquo;{item.quote}&rdquo;
                  </blockquote>
                </div>
                <figcaption className="mt-5 border-t border-slate-900 pt-4 text-xs">
                  <p className="font-semibold text-white">{item.author}</p>
                  <p className="text-slate-400">
                    {item.role} • {item.company}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>

          <div className="mt-16">
            <h3 className="text-2xl font-bold text-white">Flexible Engagement Models</h3>
            <p className="mt-1 text-sm text-slate-400">
              Start with a focused 2-week architecture sprint, a fixed-price build, or an embedded
              engineering team.
            </p>

            <div className="mt-6 grid gap-6 md:grid-cols-3">
              {ENGAGEMENT_MODELS.map((model) => (
                <div
                  key={model.title}
                  className="rounded-2xl border border-slate-800 bg-slate-900/40 p-6"
                >
                  <div className="flex items-center justify-between">
                    <span className="rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-400">
                      {model.duration}
                    </span>
                    <span className="text-xs font-medium text-slate-400">{model.badge}</span>
                  </div>
                  <h4 className="mt-4 text-lg font-bold text-white">{model.title}</h4>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">{model.description}</p>
                  <ul className="mt-4 space-y-1.5 border-t border-slate-800/80 pt-3 text-xs text-slate-400">
                    {model.highlights.map((item) => (
                      <li key={item}>✓ {item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. FAQ + Direct Homepage Lead Form */}
      <section id="faq" className="border-t border-slate-800/80 bg-slate-900/30 py-20">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <span className="text-xs font-semibold uppercase tracking-wider text-emerald-400">
              Frequently Asked Questions
            </span>
            <h2 className="mt-2 text-3xl font-bold text-white">
              Working With TekPillars
            </h2>
            <p className="mt-3 text-sm text-slate-300">
              Answers to common questions from CTOs, founders, and product leaders scoping AI,
              cloud, or digital product initiatives.
            </p>

            <div className="mt-8 space-y-4">
              {HOMEPAGE_FAQS.map((faq) => (
                <details
                  key={faq.question}
                  className="group rounded-xl border border-slate-800 bg-slate-950 p-5"
                  open
                >
                  <summary className="cursor-pointer list-none text-sm font-semibold text-white">
                    {faq.question}
                  </summary>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-400">{faq.answer}</p>
                </details>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="mb-4">
              <span className="text-xs font-semibold uppercase tracking-wider text-emerald-400">
                Start Your Project
              </span>
              <h2 className="mt-1 text-2xl font-bold text-white sm:text-3xl">
                Tell Us About Your Architecture or Product Goals
              </h2>
            </div>
            <DualTrackInquiryForm defaultTrack="B2B" />
          </div>
        </div>
      </section>
    </div>
  );
}
