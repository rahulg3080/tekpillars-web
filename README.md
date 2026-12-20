# TekPillars Services — Next.js Web Application (v1.2)

Official website for **TekPillars Services** (`tekpillars.com`), built with **Next.js App Router**, **TypeScript**, **Tailwind CSS**, and **Resend**.

## Key Updates in v1.2
- **Bespoke Technical Illustrations (`public/images/`):**
  - `hero/architecture-blueprint.svg`: Interactive-style topology visual showing Enterprise Data & Omnichannel Apps routed through TekPillars' AI + Cloud Core Engine (`99.9% SLA`).
  - `solutions/ai-ml-engineering.svg`, `cloud-enterprise-architecture.svg`, `web-mobile-growth.svg`: Practice-area architecture diagrams featured on the homepage cards, `/solutions`, and `/solutions/[slug]`.
  - `about/engineering-hub.svg`: 4-stage delivery lifecycle diagram (`01 Discover` → `02 Engineer` → `03 Harden` → `04 Scale`) on `/about`.
- **Updated `@tekpillars.in` Email Routing:** Configured `solutions@tekpillars.in`, `support@tekpillars.in`, and `notifications@tekpillars.in` across the footer, Contact page, Privacy Policy, and Resend Server Action.
- **Environment-Aware Canonical & Indexing (`NEXT_PUBLIC_SITE_URL`):** Automatically sets `noindex, nofollow` on `tekpillars.netlify.app` staging previews and switches to `https://tekpillars.com` in production.
