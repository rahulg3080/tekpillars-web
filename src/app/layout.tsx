import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Image from "next/image";
import Link from "next/link";
import { SITE_CONFIG, isStagingEnvironment } from "@/data/catalog";
import {
  AnimatedPageShell,
  BackToTopButton,
  ScrollProgressRibbon,
} from "@/components/interactive/MotionPrimitives";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.siteUrl),
  title: {
    default: "TekPillars | AI, Cloud & Software Engineering, Noida",
    template: "%s | TekPillars Services",
  },
  description:
    "Noida-based team building AI/ML systems, cloud-native platforms and SaaS products for enterprises and D2C brands. Start your project today.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE_CONFIG.siteUrl,
    siteName: SITE_CONFIG.name,
    title: "TekPillars | AI, Cloud & Software Engineering, Noida",
    description:
      "Noida-based team building AI/ML systems, cloud-native platforms and SaaS products for enterprises and D2C brands.",
  },
  twitter: {
    card: "summary_large_image",
    title: "TekPillars | AI, Cloud & Software Engineering, Noida",
    description:
      "Noida-based team building AI/ML systems, cloud-native platforms and SaaS products for enterprises and D2C brands.",
  },
  robots: isStagingEnvironment
    ? { index: false, follow: false }
    : { index: true, follow: true },
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: SITE_CONFIG.name,
  slogan: SITE_CONFIG.tagline,
  url: SITE_CONFIG.primaryDomain,
  logo: `${SITE_CONFIG.primaryDomain}/images/tekpillars-logo.png`,
  email: SITE_CONFIG.email,
  sameAs: [SITE_CONFIG.linkedinUrl, SITE_CONFIG.githubUrl],
  description:
    "Noida-based software engineering team building production RAG systems, cloud-native platforms, and high-conversion digital products for enterprises and fast-growing brands.",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Sector TZ-4",
    addressLocality: "Noida",
    addressRegion: "Uttar Pradesh",
    postalCode: "201309",
    addressCountry: "IN",
  },
  areaServed: "Worldwide",
  knowsAbout: [
    "Enterprise Software Architecture",
    "Retrieval-Augmented Generation (RAG) & AI Systems",
    "Cloud-Native Modernization (AWS & Azure)",
    "Next.js & Full-Stack Web Engineering",
    "FinTech SaaS & D2C E-Commerce Platforms",
    "Contact Center & Telephony Solutions",
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.className} bg-slate-950 text-slate-100 antialiased`}>
        <ScrollProgressRibbon />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationJsonLd).replace(/</g, "\\u003c"),
          }}
        />

        {isStagingEnvironment && (
          <div className="border-b border-amber-500/30 bg-amber-950/60 px-4 py-1.5 text-center text-xs font-medium text-amber-200">
            Preview Environment ({SITE_CONFIG.siteUrl}) — Search engine indexing is disabled (`noindex`) until custom domain cutover.
          </div>
        )}

        <header className="sticky top-0 z-50 border-b border-slate-800/80 bg-slate-950/90 backdrop-blur">
          <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-3">
            <Link
              href="/"
              className="flex items-center gap-3"
              aria-label="TekPillars Services — Intelligent solutions Home"
            >
              <div className="rounded-lg bg-white px-2.5 py-1 shadow-sm">
                <Image
                  src="/images/tekpillars-logo.png"
                  alt="TekPillars Services — Intelligent solutions logo"
                  width={126}
                  height={44}
                  priority
                  className="h-10 w-auto object-contain"
                />
              </div>
            </Link>

            <nav className="hidden gap-8 text-sm font-medium text-slate-300 md:flex">
              <Link href="/solutions" className="transition hover:text-white">
                B2B Solutions
              </Link>
              <Link href="/products" className="transition hover:text-white">
                Client Work
              </Link>
              <Link href="/case-studies" className="transition hover:text-white">
                Case Studies
              </Link>
              <Link href="/about" className="transition hover:text-white">
                About Us
              </Link>
              <Link href="/#faq" className="transition hover:text-white">
                FAQ
              </Link>
            </nav>

            <Link
              href="/contact"
              className="rounded-lg bg-emerald-400 px-4 py-2 text-sm font-semibold text-slate-950 transition hover:bg-emerald-300"
            >
              Book Free Consultation
            </Link>
          </div>
        </header>

        <main><AnimatedPageShell>{children}</AnimatedPageShell></main>
        <BackToTopButton />

        <footer className="border-t border-slate-800 bg-slate-950 py-14 text-sm text-slate-400">
          <div className="mx-auto grid max-w-7xl gap-10 px-6 md:grid-cols-12">
            {/* Brand & Noida Address */}
            <div className="md:col-span-5">
              <div className="inline-block rounded-lg bg-white px-2.5 py-1">
                <Image
                  src="/images/tekpillars-logo.png"
                  alt="TekPillars Services — Intelligent solutions logo"
                  width={114}
                  height={40}
                  className="h-9 w-auto object-contain"
                />
              </div>
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-300">
                Engineering production AI/RAG systems, cloud-native enterprise platforms, and
                high-conversion digital products for global teams.
              </p>
              <p className="mt-3 text-xs text-slate-400">
                {SITE_CONFIG.location}
              </p>
            </div>

            {/* Direct Contact */}
            <div className="md:col-span-4">
              <h2 className="text-xs font-semibold uppercase tracking-wider text-white">
                Contact &amp; Inquiries
              </h2>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li>
                  <span className="text-slate-500">Enterprise &amp; B2B: </span>
                  <a
                    href={`mailto:${SITE_CONFIG.email}`}
                    className="text-slate-200 transition hover:text-emerald-300"
                  >
                    {SITE_CONFIG.email}
                  </a>
                </li>
                <li>
                  <span className="text-slate-500">Product Support: </span>
                  <a
                    href={`mailto:${SITE_CONFIG.supportEmail}`}
                    className="text-slate-200 transition hover:text-emerald-400"
                  >
                    {SITE_CONFIG.supportEmail}
                  </a>
                </li>
                <li>
                  <Link href="/contact" className="text-emerald-400 hover:underline">
                    Schedule an Architecture Call →
                  </Link>
                </li>
              </ul>
            </div>

            {/* Social & Legal */}
            <div className="md:col-span-3">
              <h2 className="text-xs font-semibold uppercase tracking-wider text-white">
                Connect &amp; Legal
              </h2>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li>
                  <a
                    href={SITE_CONFIG.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-slate-200 transition hover:text-emerald-300"
                  >
                    LinkedIn Company Page ↗
                  </a>
                </li>
                <li>
                  <Link href="/privacy-policy" className="text-slate-300 transition hover:text-white">
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link href="/about" className="text-slate-300 transition hover:text-white">
                    Certifications &amp; Governance
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="mx-auto mt-10 flex max-w-7xl flex-col items-center justify-between gap-4 border-t border-slate-900 px-6 pt-6 text-xs text-slate-500 sm:flex-row">
            <p>© {new Date().getFullYear()} {SITE_CONFIG.name}. All rights reserved.</p>
            <p>AI • Cloud Architecture • FinTech SaaS • D2C Commerce</p>
          </div>
        </footer>
      </body>
    </html>
  );
}
