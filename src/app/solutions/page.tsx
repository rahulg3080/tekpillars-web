import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { B2B_SOLUTIONS, ENGAGEMENT_MODELS } from "@/data/catalog";

export const metadata: Metadata = {
  title: "B2B AI, Cloud & Software Engineering Solutions",
  description:
    "Enterprise software architecture, production RAG & AI engineering, cloud modernization, and full-stack web/mobile delivery by TekPillars Services.",
};

export default function SolutionsPage() {
  return (
    <div className="mx-auto max-w-7xl px-6 py-20">
      <div className="max-w-3xl">
        <p className="text-xs font-semibold uppercase tracking-widest text-emerald-400">
          B2B Software Engineering &amp; Consulting
        </p>
        <h1 className="mt-3 text-4xl font-bold tracking-tight text-white sm:text-5xl">
          Enterprise Solutions Built for Reliability &amp; Scale
        </h1>
        <p className="mt-5 text-lg text-slate-300">
          TekPillars Services helps businesses modernize legacy platforms, deploy practical AI
          systems, and ship high-performance web and mobile applications with disciplined software
          architecture.
        </p>
      </div>

      <section className="mt-16 space-y-10">
        {B2B_SOLUTIONS.map((solution, index) => (
          <div
            key={solution.slug}
            className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/50 p-8 transition hover:border-emerald-400/50"
          >
            <div className="grid items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <div className="overflow-hidden rounded-xl border border-slate-800 bg-slate-950">
                  <Image
                    src={solution.image}
                    alt={solution.imageAlt}
                    width={640}
                    height={360}
                    className="h-auto w-full object-cover"
                  />
                </div>
              </div>

              <div className="lg:col-span-7">
                <span className="font-mono text-xs font-semibold text-emerald-400">
                  0{index + 1} / PRACTICE AREA
                </span>
                <h2 className="mt-2 text-2xl font-bold text-white sm:text-3xl">
                  {solution.title}
                </h2>
                <p className="mt-2 text-base font-medium text-emerald-300/90">{solution.tagline}</p>
                <p className="mt-3 text-sm leading-relaxed text-slate-300">{solution.overview}</p>

                <ul className="mt-4 space-y-2 text-sm text-slate-200">
                  {solution.capabilities.map((cap) => (
                    <li key={cap} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-400" />
                      {cap}
                    </li>
                  ))}
                </ul>

                <div className="mt-5 flex flex-wrap gap-2">
                  {solution.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-slate-800 bg-slate-950 px-2.5 py-1 text-xs font-medium text-slate-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="mt-6 flex flex-wrap gap-3">
                  <Link
                    href={`/solutions/${solution.slug}`}
                    className="rounded-lg bg-emerald-400 px-4 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-emerald-300"
                  >
                    View Architecture &amp; Scope
                  </Link>
                  <Link
                    href="/contact?track=B2B"
                    className="rounded-lg border border-slate-700 px-4 py-2.5 text-sm font-semibold text-white transition hover:border-slate-500"
                  >
                    Discuss Project
                  </Link>
                </div>
              </div>
            </div>
          </div>
        ))}
      </section>

      <section className="mt-24 border-t border-slate-800 pt-16">
        <h2 className="text-2xl font-bold text-white sm:text-3xl">How We Engage</h2>
        <p className="mt-2 max-w-2xl text-sm text-slate-300">
          Choose the delivery model that matches your internal engineering capacity and release
          timeline.
        </p>

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {ENGAGEMENT_MODELS.map((model) => (
            <div
              key={model.title}
              className="rounded-xl border border-slate-800 bg-slate-950 p-6"
            >
              <span className="inline-block rounded-full bg-emerald-400/10 px-3 py-1 text-xs font-semibold text-emerald-400">
                {model.duration}
              </span>
              <h3 className="mt-4 text-lg font-semibold text-white">{model.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">{model.description}</p>
            </div>
          ))}
        </div>
      </section>

      <div className="mt-20 rounded-2xl border border-slate-800 bg-slate-900/40 p-8 sm:flex sm:items-center sm:justify-between">
        <div>
          <h3 className="text-xl font-bold text-white">Have an architecture or build requirement?</h3>
          <p className="mt-1 text-sm text-slate-300">
            Share your system goals and get a tailored technical proposal from our architects.
          </p>
        </div>
        <Link
          href="/contact?track=B2B"
          className="mt-4 inline-block rounded-lg bg-emerald-400 px-5 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-emerald-300 sm:mt-0"
        >
          Schedule Architecture Call
        </Link>
      </div>
    </div>
  );
}
