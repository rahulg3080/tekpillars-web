"use client";

import { useEffect } from "react";
import Link from "next/link";

export default function GlobalSegmentError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("[TekPillars Runtime Error]", error);
  }, [error]);

  return (
    <section
      role="alert"
      className="mx-auto flex min-h-[70vh] max-w-4xl flex-col items-center justify-center px-6 py-24 text-center"
    >
      <span className="rounded-full border border-rose-500/40 bg-rose-950/30 px-4 py-1.5 font-mono text-xs font-semibold tracking-wider text-rose-300">
        TEMPORARY SERVICE INTERRUPTION
      </span>

      <h1 className="mt-6 text-3xl font-bold tracking-tight text-white sm:text-5xl">
        Something went wrong loading this view.
      </h1>

      <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-300">
        An unexpected error occurred while processing your request. You can retry loading the
        page or jump directly to our B2B solutions, client work, or contact team.
      </p>

      {error.digest && (
        <p className="mt-3 font-mono text-xs text-slate-500">
          Reference ID: {error.digest}
        </p>
      )}

      <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
        <button
          type="button"
          onClick={() => reset()}
          className="rounded-lg bg-sky-500 px-5 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-sky-400"
        >
          Try Again
        </button>
        <Link
          href="/"
          className="rounded-lg border border-slate-700 px-5 py-2.5 text-sm font-semibold text-white transition hover:border-slate-500"
        >
          Return Home
        </Link>
        <Link
          href="/contact"
          className="rounded-lg border border-slate-800 bg-slate-900/70 px-5 py-2.5 text-sm font-semibold text-slate-300 transition hover:text-white"
        >
          Contact Support
        </Link>
      </div>
    </section>
  );
}
