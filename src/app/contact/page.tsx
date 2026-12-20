import type { Metadata } from "next";
import { DualTrackInquiryForm } from "@/components/interactive/DualTrackInquiryForm";
import { SITE_CONFIG } from "@/data/catalog";
import type { InquiryTrack } from "@/app/actions/inquiry";

export const metadata: Metadata = {
  title: "Contact & Project Consultation",
  description:
    "Connect with TekPillars Services in Noida for B2B AI/cloud architecture or client product demos and support.",
};

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ track?: string }>;
}) {
  const { track } = await searchParams;
  const initialTrack: InquiryTrack = track === "B2C" ? "B2C" : "B2B";

  return (
    <section className="mx-auto max-w-6xl px-6 py-20">
      <div className="grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="text-xs font-semibold uppercase tracking-widest text-emerald-400">
            Start a Conversation
          </p>
          <h1 className="mt-3 text-3xl font-bold text-white sm:text-4xl">
            Build With TekPillars Services
          </h1>
          <p className="mt-4 text-slate-300">
            Whether you are scoping an enterprise AI/cloud platform or requesting a demo of one of
            our delivered products, select the appropriate track to reach our team directly.
          </p>

          <div className="mt-8 space-y-4 border-t border-slate-800 pt-8 text-sm text-slate-300">
            <div>
              <p className="font-semibold text-white">Engineering &amp; Delivery Hub</p>
              <p className="text-slate-400">{SITE_CONFIG.location}</p>
            </div>
            <div>
              <p className="font-semibold text-white">Direct Email</p>
              <p className="text-slate-400">{SITE_CONFIG.email}</p>
            </div>
            <div>
              <p className="font-semibold text-white">B2B Engagements</p>
              <p className="text-slate-400">
                2-week architecture discovery, fixed-price MVP builds, and dedicated engineering
                pods.
              </p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          <DualTrackInquiryForm defaultTrack={initialTrack} />
        </div>
      </div>
    </section>
  );
}
