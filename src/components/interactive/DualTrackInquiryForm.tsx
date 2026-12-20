"use client";

import { useActionState, useState } from "react";
import {
  submitInquiryAction,
  type InquiryState,
  type InquiryTrack,
} from "@/app/actions/inquiry";
import { B2B_SOLUTIONS, B2C_PRODUCTS } from "@/data/catalog";

const INITIAL_STATE: InquiryState = {
  status: "idle",
  message: "",
};

export function DualTrackInquiryForm({
  defaultTrack = "B2B",
}: {
  defaultTrack?: InquiryTrack;
}) {
  const [track, setTrack] = useState<InquiryTrack>(defaultTrack);
  const [state, formAction, isPending] = useActionState(
    submitInquiryAction,
    INITIAL_STATE
  );

  if (state.status === "success") {
    return (
      <div className="rounded-2xl border border-emerald-500/40 bg-emerald-950/20 p-8">
        <span className="inline-block rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-400">
          Request Confirmed
        </span>
        <h3 className="mt-4 text-2xl font-bold text-white">We have your details.</h3>
        <p className="mt-2 text-slate-300">{state.message}</p>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6 sm:p-8">
      <div
        role="tablist"
        aria-label="Inquiry Type"
        className="grid grid-cols-2 rounded-xl border border-slate-800 bg-slate-950 p-1"
      >
        <button
          type="button"
          role="tab"
          aria-selected={track === "B2B"}
          onClick={() => setTrack("B2B")}
          className={`rounded-lg py-2.5 text-sm font-semibold transition ${
            track === "B2B"
              ? "bg-sky-500 text-slate-950"
              : "text-slate-400 hover:text-white"
          }`}
        >
          B2B Enterprise Solutions
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={track === "B2C"}
          onClick={() => setTrack("B2C")}
          className={`rounded-lg py-2.5 text-sm font-semibold transition ${
            track === "B2C"
              ? "bg-emerald-500 text-slate-950"
              : "text-slate-400 hover:text-white"
          }`}
        >
          Client Product Demo / Inquiry
        </button>
      </div>

      <form action={formAction} className="mt-6 space-y-5" noValidate>
        <input type="hidden" name="track" value={track} />

        <div className="hidden" aria-hidden="true">
          <label htmlFor="website_url">Website</label>
          <input id="website_url" name="website_url" type="text" tabIndex={-1} autoComplete="off" />
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-slate-200">
              Full Name <span className="text-sky-400">*</span>
            </label>
            <input
              id="name"
              name="name"
              type="text"
              required
              placeholder="Rahul Sharma"
              className="mt-1.5 w-full rounded-lg border border-slate-700 bg-slate-950 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-sky-400 focus:outline-none"
            />
            {state.fieldErrors?.name && (
              <p className="mt-1 text-xs text-rose-400">{state.fieldErrors.name}</p>
            )}
          </div>

          <div>
            <label htmlFor="email" className="block text-sm font-medium text-slate-200">
              {track === "B2B" ? "Work Email" : "Email Address"}{" "}
              <span className="text-sky-400">*</span>
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              placeholder={track === "B2B" ? "name@company.com" : "you@example.com"}
              className="mt-1.5 w-full rounded-lg border border-slate-700 bg-slate-950 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-sky-400 focus:outline-none"
            />
            {state.fieldErrors?.email && (
              <p className="mt-1 text-xs text-rose-400">{state.fieldErrors.email}</p>
            )}
          </div>
        </div>

        {track === "B2B" ? (
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="company" className="block text-sm font-medium text-slate-200">
                Company / Organization <span className="text-sky-400">*</span>
              </label>
              <input
                id="company"
                name="company"
                type="text"
                required
                placeholder="Acme Enterprise Pvt. Ltd."
                className="mt-1.5 w-full rounded-lg border border-slate-700 bg-slate-950 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-sky-400 focus:outline-none"
              />
              {state.fieldErrors?.company && (
                <p className="mt-1 text-xs text-rose-400">{state.fieldErrors.company}</p>
              )}
            </div>

            <div>
              <label htmlFor="topic" className="block text-sm font-medium text-slate-200">
                Solution Area
              </label>
              <select
                id="topic"
                name="topic"
                className="mt-1.5 w-full rounded-lg border border-slate-700 bg-slate-950 px-3.5 py-2.5 text-sm text-white focus:border-sky-400 focus:outline-none"
              >
                {B2B_SOLUTIONS.map((sol) => (
                  <option key={sol.slug} value={sol.title}>
                    {sol.title}
                  </option>
                ))}
                <option value="Custom Architecture / Dedicated Pod">
                  Custom Architecture / Dedicated Pod
                </option>
              </select>
            </div>
          </div>
        ) : (
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="topic" className="block text-sm font-medium text-slate-200">
                Delivered Platform
              </label>
              <select
                id="topic"
                name="topic"
                className="mt-1.5 w-full rounded-lg border border-slate-700 bg-slate-950 px-3.5 py-2.5 text-sm text-white focus:border-emerald-400 focus:outline-none"
              >
                {B2C_PRODUCTS.map((prod) => (
                  <option key={prod.slug} value={prod.name}>
                    {prod.name} ({prod.segment})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="budgetOrPlan" className="block text-sm font-medium text-slate-200">
                Request Type
              </label>
              <select
                id="budgetOrPlan"
                name="budgetOrPlan"
                className="mt-1.5 w-full rounded-lg border border-slate-700 bg-slate-950 px-3.5 py-2.5 text-sm text-white focus:border-emerald-400 focus:outline-none"
              >
                <option value="Build Similar Platform">Build a Similar Platform</option>
                <option value="Product Demo & Walkthrough">Product Demo &amp; Walkthrough</option>
                <option value="Partnership / Support">Partnership / Support</option>
              </select>
            </div>
          </div>
        )}

        {track === "B2B" && (
          <div>
            <label htmlFor="budgetOrPlan" className="block text-sm font-medium text-slate-200">
              Engagement Model
            </label>
            <select
              id="budgetOrPlan"
              name="budgetOrPlan"
              className="mt-1.5 w-full rounded-lg border border-slate-700 bg-slate-950 px-3.5 py-2.5 text-sm text-white focus:border-sky-400 focus:outline-none"
            >
              <option value="Fixed-Price MVP / Build">Fixed-Price MVP or Build</option>
              <option value="2-Week Architecture Discovery Sprint">
                2-Week Architecture Discovery Sprint
              </option>
              <option value="Dedicated Engineering Pod">Dedicated Engineering Pod</option>
              <option value="SEO & Digital Growth Retainer">SEO &amp; Digital Growth Retainer</option>
            </select>
          </div>
        )}

        <div>
          <label htmlFor="details" className="block text-sm font-medium text-slate-200">
            {track === "B2B" ? "Project Scope & Timeline" : "How can we help?"}{" "}
            <span className="text-sky-400">*</span>
          </label>
          <textarea
            id="details"
            name="details"
            rows={4}
            required
            placeholder={
              track === "B2B"
                ? "Describe your target system, stack requirements, or timeline..."
                : "Tell us which platform capabilities you want to explore..."
            }
            className="mt-1.5 w-full rounded-lg border border-slate-700 bg-slate-950 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-sky-400 focus:outline-none"
          />
          {state.fieldErrors?.details && (
            <p className="mt-1 text-xs text-rose-400">{state.fieldErrors.details}</p>
          )}
        </div>

        {state.status === "error" && (
          <p className="rounded-lg border border-rose-500/40 bg-rose-950/30 px-4 py-2.5 text-sm text-rose-300">
            {state.message}
          </p>
        )}

        <button
          type="submit"
          disabled={isPending}
          className={`w-full rounded-lg px-5 py-3 text-sm font-semibold text-slate-950 transition disabled:opacity-60 ${
            track === "B2B"
              ? "bg-sky-500 hover:bg-sky-400"
              : "bg-emerald-500 hover:bg-emerald-400"
          }`}
        >
          {isPending
            ? "Submitting..."
            : track === "B2B"
            ? "Request Architecture Consultation"
            : "Submit Inquiry"}
        </button>
      </form>
    </div>
  );
}
