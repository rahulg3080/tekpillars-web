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
import { EngineeringRoadmapTimeline } from "@/components/interactive/EngineeringRoadmapTimeline";
import { HeroCapabilityMarquee } from "@/components/interactive/HeroCapabilityMarquee";
import { RevealOnScroll } from "@/components/interactive/MotionPrimitives";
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

const TELEMETRY_CHIPS = [
  { title: "RAG & AI Pipelines", subtitle: "Audited Citations", accent: "text-emerald-300" },
  { title: "Cloud Modernization", subtitle: "AWS • Azure • GCP", accent: "text-emerald-200" },
  { title: "99.9% SLA Telemetry", subtitle: "CI/CD & SBOM Gates", accent: "text-emerald-300" },
  { title: "D2C & FinTech Apps", subtitle: "Low-Latency Checkout", accent: "text-lime-200" },
];

const TECH_PILLS = [
  { name: "Next.js & React", role: "Frontend & Edge" },
  { name: "Flutter & Mobile", role: "iOS & Android" },
  { name: ".NET & Node.js", role: "Backend APIs" },
  { name: "Python & RAG", role: "AI Systems" },
  { name: "PostgreSQL & Kafka", role: "Data & Streams" },
  { name: "AWS & Docker", role: "Cloud Runtime" },
];

export default function HomePage() {
  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(homeStructuredData).replace(/</g, "\\u003c"),
        }}
      />

      {/* 1. Hero + Floating Telemetry Stack (Video Flow 00:00 - 00:06) */}
      <section className="mx-auto max-w-7xl px-6 pb-16 pt-14 md:pb-24 md:pt-20">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/35 bg-emerald-500/10 px-3.5 py-1 text-xs font-semibold text-emerald-300">
              <span>Sector TZ-4, Noida • AI, Cloud &amp; Product Engineering</span>
            </div>

            <h1 className="mt-6 text-4xl font-bold tracking-tight text-white sm:text-6xl sm:leading-[1.08]">
              Engineering AI, cloud and commerce platforms that scale
            </h1>

            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-300">
              TekPillars is a Noida-based software team building production RAG systems, cloud-native
              platforms and high-conversion digital products for enterprises and fast-growing brands.
            </p>

            <HeroCapabilityMarquee />

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href="/contact"
                className="rounded-xl bg-emerald-400 px-6 py-3.5 text-sm font-semibold text-slate-950 transition hover:bg-emerald-300"
              >
                Book Free Consultation →
              </Link>
              <Link
                href="#roadmap"
                className="rounded-xl border border-emerald-300/30 bg-slate-900/75 px-6 py-3.5 text-sm font-semibold text-white transition hover:border-emerald-300"
              >
                See Delivery Flow
              </Link>
            </div>

            <div className="mt-9 grid gap-4 border-t border-slate-800/80 pt-6 sm:grid-cols-3">
              {PROOF_METRICS.slice(0, 3).map((metric) => (
                <div key={metric.label}>
                  <p className="text-2xl font-bold text-white">{metric.value}</p>
                  <p className="text-xs font-semibold text-emerald-300">{metric.label}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative lg:col-span-5">
            <div className="relative overflow-hidden rounded-2xl border border-emerald-300/40 bg-slate-900/85 p-3 shadow-2xl shadow-emerald-950/40">
              <div className="relative h-72 w-full overflow-hidden rounded-xl bg-slate-950 sm:h-80">
                <PlexusGeodesicSphere variant="hero" className="h-full w-full" />
                <div className="pointer-events-none absolute inset-x-4 bottom-4 grid grid-cols-2 gap-2.5">
                  {TELEMETRY_CHIPS.map((chip, idx) => (
                    <div
                      key={chip.title}
                      style={{ animationDelay: `${idx * 0.7}s` }}
                      className="animate-float-slow rounded-xl border border-emerald-300/25 bg-slate-950/90 px-3 py-2 backdrop-blur"
                    >
                      <p className={`text-[11px] font-semibold ${chip.accent}`}>{chip.title}</p>
                      <p className="text-[11px] text-slate-300">{chip.subtitle}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-3 overflow-hidden rounded-xl border border-slate-800 bg-white p-1.5">
                <Image
                  src="/images/hero/banner-ai-cloud-commerce.png"
                  alt="TekPillars Services architecture banner highlighting AI/ML Solutions, Cloud Architecture, and Web & Mobile Apps"
                  width={1344}
                  height={756}
                  priority
                  className="h-auto w-full rounded-lg object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Dark Emerald Band: 5-Stage Roadmap + Client Work (Video Flow 00:06 - 00:13) */}
      <section id="roadmap" className="border-y border-emerald-400/20 bg-slate-950/85 py-20">
        <div className="mx-auto max-w-6xl px-6">
          <RevealOnScroll className="mx-auto max-w-2xl text-center">
            <span className="inline-flex rounded-full border border-emerald-400/35 bg-emerald-500/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-emerald-300">
              Interactive Delivery Flow
            </span>
            <h2 className="mt-4 text-3xl font-bold text-white sm:text-4xl">
              Our Engineering Development Roadmap
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-300">
              Alternating milestone execution from architecture discovery to SBOM security gates and
              99.9% SLA observability.
            </p>
          </RevealOnScroll>

          <EngineeringRoadmapTimeline />
        </div>
      </section>

      <section id="client-work" className="border-b border-slate-800/80 py-20">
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
              Explore all client work →
            </Link>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {B2C_PRODUCTS.map((product, i) => (
              <RevealOnScroll key={product.slug} delayMs={i * 70}>
                <Link
                  href={`/products/${product.slug}`}
                  className="group flex h-full flex-col justify-between rounded-2xl border border-slate-800 bg-slate-900/65 p-6 transition hover:border-emerald-400/60"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded-full bg-emerald-500/15 px-3 py-1 text-xs font-medium text-emerald-300">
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

                    <h3 className="mt-4 text-xl font-semibold text-white group-hover:text-emerald-300">
                      {product.name}
                    </h3>
                    <p className="mt-1 rounded-lg border border-emerald-400/20 bg-emerald-950/30 p-2.5 text-xs text-emerald-200">
                      {product.outcomeMetric}
                    </p>
                  </div>

                  <div className="mt-5 flex flex-wrap gap-1.5 border-t border-slate-800 pt-4">
                    {product.stack.slice(0, 3).map((tech) => (
                      <span
                        key={tech}
                        className="rounded bg-slate-950/80 px-2 py-0.5 text-xs text-slate-400"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </Link>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Light Contrast Band: B2B Capabilities, Why Choose Us & Tech Stack Pills (Video Flow 00:13 - 00:23) */}
      <section className="bg-white py-20 text-slate-900">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-emerald-800">
                Core Engineering
              </span>
              <h2 className="mt-3 text-3xl font-bold text-slate-950">
                Complete Digital Solutions Under One Roof
              </h2>
            </div>
            <Link href="/solutions" className="text-sm font-semibold text-emerald-700 hover:underline">
              Compare B2B solutions →
            </Link>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {B2B_SOLUTIONS.map((solution) => (
              <Link
                key={solution.slug}
                href={`/solutions/${solution.slug}`}
                className="group flex flex-col justify-between rounded-2xl border border-emerald-200 bg-emerald-50/40 p-7 transition hover:-translate-y-0.5 hover:border-emerald-500"
              >
                <div>
                  <h3 className="text-xl font-bold text-slate-950 group-hover:text-emerald-700">
                    {solution.title}
                  </h3>
                  <p className="mt-2 text-sm font-medium text-emerald-800">{solution.tagline}</p>
                  <p className="mt-3 text-sm leading-relaxed text-slate-700">{solution.overview}</p>
                  <ul className="mt-5 space-y-2 border-t border-emerald-200/80 pt-4 text-xs text-slate-700">
                    {solution.capabilities.map((cap) => (
                      <li key={cap}>✓ {cap}</li>
                    ))}
                  </ul>
                </div>
                <span className="mt-6 inline-block text-sm font-semibold text-emerald-700">
                  Explore Capability →
                </span>
              </Link>
            ))}
          </div>

          <div className="mt-16 rounded-2xl border border-slate-200 bg-slate-50 p-8 lg:grid lg:grid-cols-12 lg:items-center lg:gap-8">
            <div className="lg:col-span-7">
              <span className="text-xs font-semibold uppercase tracking-wider text-emerald-700">
                Why Choose TekPillars
              </span>
              <h3 className="mt-2 text-2xl font-bold text-slate-950">
                Tech team - Cloud &amp; AI/ML Expert and Software Architects
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                50+ Years (3 founders&apos; experience collaborate) across enterprise solution
                architecture, cloud migrations, and high-concurrency delivery from Noida.
              </p>
            </div>
            <div className="mt-6 flex flex-wrap gap-3 lg:col-span-5 lg:mt-0 lg:justify-end">
              <Link
                href="/about"
                className="rounded-xl bg-emerald-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-emerald-600"
              >
                About Leadership →
              </Link>
              <Link
                href="/contact"
                className="rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-900 transition hover:border-emerald-500"
              >
                Book Free Consultation
              </Link>
            </div>
          </div>

          <div className="mt-14">
            <h3 className="text-center text-xl font-bold text-slate-950">Technologies We Work With</h3>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              {TECH_PILLS.map((pill) => (
                <div
                  key={pill.name}
                  className="rounded-full border border-emerald-200 bg-white px-5 py-2.5 text-center shadow-sm"
                >
                  <p className="text-sm font-semibold text-slate-900">{pill.name}</p>
                  <p className="text-[11px] text-emerald-700">{pill.role}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. Engagement Models, Testimonials, FAQ & Inquiry Form */}
      <section id="faq" className="border-t border-slate-800/80 py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-6 md:grid-cols-3">
            {ENGAGEMENT_MODELS.map((model) => (
              <div
                key={model.title}
                className="rounded-2xl border border-slate-800 bg-slate-900/55 p-6"
              >
                <span className="rounded-full bg-emerald-500/15 px-3 py-1 text-xs font-semibold text-emerald-300">
                  {model.duration}
                </span>
                <h3 className="mt-4 text-lg font-bold text-white">{model.title}</h3>
                <p className="mt-2 text-sm text-slate-300">{model.description}</p>
              </div>
            ))}
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {TESTIMONIALS.map((item) => (
              <blockquote
                key={item.company}
                className="rounded-2xl border border-slate-800 bg-slate-950/75 p-6 text-sm text-slate-300"
              >
                &ldquo;{item.quote}&rdquo;
                <footer className="mt-4 text-xs font-semibold text-emerald-300">
                  {item.company}
                </footer>
              </blockquote>
            ))}
          </div>

          <div className="mt-16 grid gap-12 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-5">
              <h2 className="text-3xl font-bold text-white">Working With TekPillars</h2>
              {HOMEPAGE_FAQS.map((faq) => (
                <details
                  key={faq.question}
                  className="rounded-xl border border-slate-800 bg-slate-950/80 p-5"
                  open
                >
                  <summary className="cursor-pointer text-sm font-semibold text-white">
                    {faq.question}
                  </summary>
                  <p className="mt-2 text-sm text-slate-400">{faq.answer}</p>
                </details>
              ))}
            </div>

            <div className="lg:col-span-7">
              <DualTrackInquiryForm defaultTrack="B2B" />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}