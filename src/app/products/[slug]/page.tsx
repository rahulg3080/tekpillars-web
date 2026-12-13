import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { B2C_PRODUCTS, SITE_CONFIG, type ProductItem } from "@/data/catalog";

export function generateStaticParams() {
  return B2C_PRODUCTS.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = B2C_PRODUCTS.find((item) => item.slug === slug);

  if (!product) {
    return { title: "Product Not Found" };
  }

  const url = `${SITE_CONFIG.siteUrl}/products/${product.slug}`;

  return {
    title: `${product.name} (${product.client}) — ${product.tagline}`,
    description: product.summary,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      url,
      title: `${product.name} | TekPillars Services`,
      description: product.summary,
    },
    twitter: {
      card: "summary_large_image",
      title: `${product.name} — ${product.tagline}`,
      description: product.summary,
    },
  };
}

const CATEGORY_MAP: Record<ProductItem["segment"], string> = {
  "FinTech SaaS": "FinanceApplication",
  "B2C Marketplace": "LifestyleApplication",
  "Enterprise Telecom": "BusinessApplication",
  "D2C E-Commerce": "ShoppingApplication",
};

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = B2C_PRODUCTS.find((item) => item.slug === slug);

  if (!product) notFound();

  const productJsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: product.name,
    headline: product.tagline,
    description: product.summary,
    applicationCategory:
      CATEGORY_MAP[product.segment] ?? "BusinessApplication",
    operatingSystem: "Web, iOS, Android",
    url: product.launchUrl ?? `${SITE_CONFIG.primaryDomain}/products/${product.slug}`,
    author: {
      "@type": "Organization",
      name: SITE_CONFIG.name,
      url: SITE_CONFIG.primaryDomain,
    },
    featureList: product.highlights.map((h) => h.title),
  };

  return (
    <article className="mx-auto max-w-5xl px-6 py-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(productJsonLd).replace(/</g, "\\u003c"),
        }}
      />

      <nav aria-label="Breadcrumb" className="text-sm text-slate-400">
        <Link href="/products" className="hover:text-white">
          Client Work
        </Link>
        <span className="mx-2">/</span>
        <span className="text-slate-200">{product.name}</span>
      </nav>

      <header className="mt-8 border-b border-slate-800 pb-12">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div
            className={`flex h-16 w-44 items-center justify-center rounded-xl px-4 py-2.5 ${
              product.logoBg === "slate"
                ? "border border-slate-700 bg-slate-800"
                : "bg-white shadow-sm"
            }`}
          >
            <Image
              src={product.logo}
              alt={product.logoAlt}
              width={150}
              height={54}
              className="max-h-11 w-auto object-contain"
            />
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <span className="rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-400">
              {product.segment}
            </span>
            <span className="rounded-full border border-slate-700 px-3 py-1 text-xs font-medium text-slate-300">
              Status: {product.status}
            </span>
          </div>
        </div>

        <h1 className="mt-6 text-4xl font-bold tracking-tight text-white sm:text-5xl">
          {product.name}
        </h1>
        <p className="mt-2 text-sm font-medium text-slate-400">
          Developed &amp; Delivered for{" "}
          <span className="text-white">{product.client}</span>
        </p>

        <div className="mt-4 inline-block rounded-xl border border-emerald-500/30 bg-emerald-950/25 px-4 py-2.5">
          <p className="text-sm font-semibold text-emerald-200">
            Measured Impact: {product.outcomeMetric}
          </p>
        </div>

        <p className="mt-5 max-w-3xl text-base leading-relaxed text-slate-300">
          {product.summary}
        </p>

        <div className="mt-8 flex flex-wrap gap-4">
          {product.launchUrl ? (
            <a
              href={product.launchUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg bg-emerald-500 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-emerald-400"
            >
              Visit {product.name} ↗
            </a>
          ) : (
            <Link
              href="/contact?track=B2B"
              className="rounded-lg bg-emerald-500 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-emerald-400"
            >
              Build a Similar Platform
            </Link>
          )}
          <Link
            href="/contact?track=B2C"
            className="rounded-lg border border-slate-700 px-6 py-3 text-sm font-semibold text-white transition hover:border-slate-500"
          >
            Request Demo / Inquiry
          </Link>
        </div>
      </header>

      <section className="py-12">
        <h2 className="text-2xl font-bold text-white">Key Capabilities Delivered</h2>
        <div className="mt-6 grid gap-6 md:grid-cols-3">
          {product.highlights.map((item) => (
            <div
              key={item.title}
              className="rounded-xl border border-slate-800 bg-slate-900/50 p-6"
            >
              <h3 className="text-lg font-semibold text-white">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="grid gap-8 border-t border-slate-800 pt-12 md:grid-cols-2">
        <div>
          <h2 className="text-lg font-semibold text-white">Built For</h2>
          <ul className="mt-4 space-y-2 text-sm text-slate-300">
            {product.targetUsers.map((user) => (
              <li key={user} className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                {user}
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-lg font-semibold text-white">Engineering Stack</h2>
          <div className="mt-4 flex flex-wrap gap-2">
            {product.stack.map((tech) => (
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
    </article>
  );
}
