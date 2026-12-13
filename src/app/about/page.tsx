import type { Metadata } from "next";
import Link from "next/link";
import { ENGAGEMENT_MODELS, PROOF_METRICS, SITE_CONFIG } from "@/data/catalog";

export const metadata: Metadata = {
  title: "Leadership, Certifications & Engineering Standards",
  description:
    "Meet the Noida-based leadership and architecture standards behind TekPillars Services—combining PMP, AWS, and GCP certified delivery with full-stack engineering.",
};

const CERTIFICATIONS = [
  {
    title: "Project Management Professional (PMP®)",
    issuer: "Project Management Institute (PMI)",
    focus: "Milestone governance, risk management, and predictable enterprise delivery.",
  },
  {
    title: "AWS Certified Cloud Architecture",
    issuer: "Amazon Web Services",
    focus: "High-availability VPC networking, serverless/container workloads & FinOps optimization.",
  },
  {
    title: "Google Cloud Professional Cloud Architect",
    issuer: "Google Cloud",
    focus: "Scalable distributed systems, data pipelines, and cloud security compliance.",
  },
];

const PRINCIPLES = [
  {
    number: "01",
    title: "Architecture Before Code",
    description:
      "Every engagement starts with clear domain boundaries, data contracts, and scalability targets so systems remain maintainable years after launch.",
  },
  {
    number: "02",
    title: "Production Rigor & SBOM Security",
    description:
      "We pair AI acceleration with automated testing, dependency/SBOM auditing, and observability—ensuring enterprise and consumer apps run reliably under real load.",
  },
  {
    number: "03",
    title: "Outcome-First Product Engineering",
    description:
      "Delivering FinTech SaaS, on-demand marketplaces, telecom systems, and D2C storefronts keeps our focus on conversion, speed, and operational ROI.",
  },
  {
    number: "04",
    title: "Transparent, Milestone-Led Delivery",
    description:
      "Direct collaboration with senior architects, weekly working demos, and clean documentation—no black-box handoffs.",
  },
];

const TECH_MATRIX = [
  {
    category: "Frontend & Mobile",
    items: ["Next.js", "React", "TypeScript", "Angular", "Flutter", "Tailwind CSS"],
  },
  {
    category: "Backend & APIs",
    items: [".NET / C#", "Node.js", "Python", "Java", "REST & GraphQL", "Apache Kafka"],
  },
  {
    category: "AI & Data",
    items: ["LLM & RAG Pipelines", "Computer Vision", "PostgreSQL", "MS SQL Server", "Redis"],
  },
  {
    category: "Cloud & DevOps",
    items: ["AWS", "Microsoft Azure", "GCP", "Docker", "Kubernetes", "CI/CD & SBOM Audits"],
  },
];

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-7xl px-6 py-20">
      <div className="max-w-3xl">
        <p className="text-xs font-semibold uppercase tracking-widest text-sky-400">
          About TekPillars Services
        </p>
        <h1 className="mt-3 text-4xl font-bold tracking-tight text-white sm:text-5xl">
          Architect-Led Software Engineering in Noida, Delivering Worldwide.
        </h1>
        <p className="mt-6 text-lg leading-relaxed text-slate-300">
          Headquartered in Sector 62, Noida, TekPillars Services engineers production AI/RAG
          workflows, cloud-native platforms, and high-conversion digital products for enterprises and
          fast-growing brands.
        </p>
      </div>

      {/* Metrics Strip */}
      <div className="mt-12 grid gap-4 rounded-2xl border border-slate-800 bg-slate-900/50 p-6 sm:grid-cols-2 lg:grid-cols-4">
        {PROOF_METRICS.map((metric) => (
          <div key={metric.label}>
            <p className="text-3xl font-bold text-white">{metric.value}</p>
            <p className="mt-1 text-sm font-semibold text-sky-400">{metric.label}</p>
            <p className="mt-1 text-xs text-slate-400">{metric.detail}</p>
          </div>
        ))}
      </div>

      {/* Leadership & Certifications */}
      <section className="mt-20 grid gap-8 lg:grid-cols-12">
        <div className="rounded-2xl border border-slate-800 bg-slate-900/50 p-8 lg:col-span-6">
          <span className="text-xs font-semibold uppercase tracking-wider text-sky-400">
            Leadership
          </span>
          <h2 className="mt-2 text-2xl font-bold text-white">Rahul Gupta</h2>
          <p className="mt-1 text-sm font-medium text-emerald-400">
            Founder &amp; Principal Solution Architect • 18+ Years Experience
          </p>
          <p className="mt-4 text-sm leading-relaxed text-slate-300">
            Enterprise software architect and technical delivery leader with over 18 years of
            experience designing high-throughput distributed systems, cloud migrations, POS/ERP
            integrations, and AI-enabled SaaS platforms across global enterprise and Indian D2C
            markets.
          </p>
          <div className="mt-6">
            <a
              href={SITE_CONFIG.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-slate-700 px-4 py-2 text-xs font-semibold text-white transition hover:border-sky-400"
            >
              Connect on LinkedIn ↗
            </a>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-800 bg-slate-900/50 p-8 lg:col-span-6">
          <span className="text-xs font-semibold uppercase tracking-wider text-emerald-400">
            Verified Credentials
          </span>
          <h2 className="mt-2 text-2xl font-bold text-white">
            Cloud &amp; Delivery Certifications
          </h2>
          <ul className="mt-5 space-y-4">
            {CERTIFICATIONS.map((cert) => (
              <li key={cert.title} className="border-b border-slate-800/80 pb-3 last:border-b-0">
                <p className="text-sm font-semibold text-white">{cert.title}</p>
                <p className="text-xs text-sky-400">{cert.issuer}</p>
                <p className="mt-1 text-xs text-slate-400">{cert.focus}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Principles */}
      <section className="mt-24 border-t border-slate-800 pt-16">
        <h2 className="text-2xl font-bold text-white sm:text-3xl">How We Engineer</h2>
        <div className="mt-8 grid gap-6 sm:grid-cols-2">
          {PRINCIPLES.map((item) => (
            <div
              key={item.number}
              className="rounded-xl border border-slate-800 bg-slate-950 p-6"
            >
              <span className="font-mono text-xs font-semibold text-sky-400">{item.number}</span>
              <h3 className="mt-2 text-lg font-semibold text-white">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">{item.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Engagement Models */}
      <section className="mt-24 border-t border-slate-800 pt-16">
        <h2 className="text-2xl font-bold text-white sm:text-3xl">Engagement Models</h2>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {ENGAGEMENT_MODELS.map((model) => (
            <div
              key={model.title}
              className="rounded-xl border border-slate-800 bg-slate-900/40 p-6"
            >
              <span className="inline-block rounded-full bg-sky-500/10 px-3 py-1 text-xs font-semibold text-sky-400">
                {model.duration}
              </span>
              <h3 className="mt-4 text-lg font-semibold text-white">{model.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">{model.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Core Tech Matrix */}
      <section className="mt-24 border-t border-slate-800 pt-16">
        <h2 className="text-2xl font-bold text-white sm:text-3xl">Core Technology Stack</h2>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {TECH_MATRIX.map((group) => (
            <div
              key={group.category}
              className="rounded-xl border border-slate-800 bg-slate-900/40 p-6"
            >
              <h3 className="text-sm font-semibold uppercase tracking-wider text-sky-400">
                {group.category}
              </h3>
              <ul className="mt-4 space-y-2 text-sm text-slate-300">
                {group.items.map((tech) => (
                  <li key={tech}>{tech}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <div className="mt-20 rounded-2xl border border-slate-800 bg-slate-900/40 p-8 sm:flex sm:items-center sm:justify-between">
        <div>
          <h3 className="text-xl font-bold text-white">Ready to collaborate with TekPillars?</h3>
          <p className="mt-1 text-sm text-slate-300">
            Explore our B2B engineering services, review our delivered platforms, or start a project.
          </p>
        </div>
        <div className="mt-4 flex flex-wrap gap-3 sm:mt-0">
          <Link
            href="/products"
            className="rounded-lg border border-slate-700 px-4 py-2.5 text-sm font-semibold text-white transition hover:border-slate-500"
          >
            See Our Work
          </Link>
          <Link
            href="/contact"
            className="rounded-lg bg-sky-500 px-5 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-sky-400"
          >
            Start a Project
          </Link>
        </div>
      </div>
    </div>
  );
}
