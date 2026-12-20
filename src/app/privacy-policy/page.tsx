import type { Metadata } from "next";
import { SITE_CONFIG } from "@/data/catalog";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How TekPillars Services collects, uses, and protects inquiry and business contact information.",
};

export default function PrivacyPolicyPage() {
  return (
    <article className="mx-auto max-w-4xl px-6 py-20 text-slate-300">
      <p className="text-xs font-semibold uppercase tracking-widest text-emerald-400">
        Legal &amp; Data Protection
      </p>
      <h1 className="mt-3 text-4xl font-bold text-white">Privacy Policy</h1>
      <p className="mt-2 text-sm text-slate-400">Last updated: December 2026</p>

      <div className="mt-10 space-y-8 text-sm leading-relaxed">
        <section>
          <h2 className="text-lg font-semibold text-white">1. Information We Collect</h2>
          <p className="mt-2">
            When you submit an inquiry or consultation request through {SITE_CONFIG.primaryDomain},
            we collect the contact and project details you voluntarily provide—such as your name,
            work or personal email address, company name, and project scope.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-white">2. How We Use Information</h2>
          <p className="mt-2">
            We use submitted details strictly to respond to your consultation request, prepare
            technical proposals, provide product onboarding or support, and maintain business
            communications. We do not sell, rent, or trade your personal information to third
            parties.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-white">3. Data Processing &amp; Retention</h2>
          <p className="mt-2">
            Website inquiries are transmitted securely via TLS encryption to our internal engineering
            and support mailboxes. You may request access to, correction of, or deletion of your
            contact records at any time by emailing{" "}
            <a href={`mailto:${SITE_CONFIG.email}`} className="text-emerald-400 hover:underline">
              {SITE_CONFIG.email}
            </a>
            .
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-white">4. Contact</h2>
          <p className="mt-2">
            {SITE_CONFIG.name} • {SITE_CONFIG.location}
          </p>
        </section>
      </div>
    </article>
  );
}
