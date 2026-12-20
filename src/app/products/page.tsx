import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { B2C_PRODUCTS } from "@/data/catalog";

export const metadata: Metadata = {
  title: "Delivered FinTech, Marketplace, Telecom & D2C Client Products",
  description:
    "Explore software products and measurable outcomes delivered by TekPillars Services for FortRisk Consulting, YesMadam, Cube Software, and Vibesay.in.",
};

export default function ProductsHubPage() {
  return (
    <div className="mx-auto max-w-7xl px-6 py-20">
      <div className="max-w-3xl">
        <p className="text-xs font-semibold uppercase tracking-widest text-emerald-400">
          Developed &amp; Delivered Client Portfolio
        </p>
        <h1 className="mt-3 text-4xl font-bold tracking-tight text-white sm:text-5xl">
          B2C, D2C &amp; SaaS Products Built for Leading Clients
        </h1>
        <p className="mt-5 text-lg text-slate-300">
          Explore production platforms engineered and delivered by TekPillars Services—spanning
          FinTech document SaaS, on-demand home-services marketplaces, enterprise contact-center
          telephony, and D2C e-commerce storefronts.
        </p>
      </div>

      <div className="mt-14 grid gap-8 md:grid-cols-2">
        {B2C_PRODUCTS.map((product) => (
          <article
            key={product.slug}
            className="flex flex-col justify-between rounded-2xl border border-slate-800 bg-slate-900/50 p-7 transition hover:border-emerald-500/60"
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div
                  className={`flex h-14 w-36 items-center justify-center rounded-xl px-3 py-2 ${
                    product.logoBg === "slate"
                      ? "border border-slate-700 bg-slate-800"
                      : "bg-white shadow-sm"
                  }`}
                >
                  <Image
                    src={product.logo}
                    alt={product.logoAlt}
                    width={130}
                    height={48}
                    className="max-h-10 w-auto object-contain"
                  />
                </div>

                <div className="flex items-center gap-2">
                  <span className="rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-400">
                    {product.segment}
                  </span>
                  <span className="rounded-full bg-emerald-400/10 px-2.5 py-0.5 text-xs font-medium text-emerald-300">
                    {product.status}
                  </span>
                </div>
              </div>

              <h2 className="mt-6 text-2xl font-bold text-white">{product.name}</h2>
              <p className="mt-1 text-xs font-medium text-slate-400">
                Client: <span className="text-slate-200">{product.client}</span>
              </p>

              <div className="mt-3 rounded-lg border border-emerald-500/25 bg-emerald-950/20 px-3.5 py-2.5">
                <p className="text-xs font-semibold text-emerald-200">
                  Outcome: {product.outcomeMetric}
                </p>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-slate-300">{product.summary}</p>

              <div className="mt-6 flex flex-wrap gap-2">
                {product.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md bg-slate-950 px-2.5 py-1 text-xs text-slate-400"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-8 flex items-center gap-3 border-t border-slate-800 pt-5">
              <Link
                href={`/products/${product.slug}`}
                className="flex-1 rounded-lg bg-emerald-500 px-4 py-2.5 text-center text-sm font-semibold text-slate-950 transition hover:bg-emerald-400"
              >
                View Case &amp; Architecture
              </Link>
              {product.launchUrl && (
                <a
                  href={product.launchUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-lg border border-slate-700 px-4 py-2.5 text-sm font-semibold text-white transition hover:border-slate-500"
                >
                  Visit Live ↗
                </a>
              )}
            </div>
          </article>
        ))}
      </div>

      <div className="mt-20 rounded-2xl border border-slate-800 bg-slate-900/40 p-8 sm:flex sm:items-center sm:justify-between">
        <div>
          <h3 className="text-xl font-bold text-white">
            Planning a SaaS, Marketplace, or D2C platform?
          </h3>
          <p className="mt-1 text-sm text-slate-300">
            Connect with our architecture team to scope, build, and launch your product.
          </p>
        </div>
        <Link
          href="/contact?track=B2B"
          className="mt-4 inline-block rounded-lg bg-white px-5 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-slate-200 sm:mt-0"
        >
          Discuss Your Product
        </Link>
      </div>
    </div>
  );
}
