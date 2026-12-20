# Production Deployment Checklist — TekPillars Services

## 1. Staging vs. Production Canonical & Indexing Control
- **Staging (`tekpillars.netlify.app`):** Set `NEXT_PUBLIC_SITE_URL=https://tekpillars.netlify.app`. The app automatically emits `noindex, nofollow` in `<meta name="robots">`, `X-Robots-Tag`, and `robots.txt` (`Disallow: /`) so Google never flags staging as duplicate content.
- **Production (`tekpillars.com`):** Set `NEXT_PUBLIC_SITE_URL=https://tekpillars.com`. Canonical URLs, `og:url`, `sitemap.xml`, and `robots.txt` automatically switch to `https://tekpillars.com` with indexing enabled.
- Once `tekpillars.com` is live, configure a `301` redirect from `tekpillars.netlify.app/*` → `https://tekpillars.com/:splat` in `netlify.toml`.

## 2. Pre-Build & Code Quality
- [ ] Run `npm run typecheck` (`tsc --noEmit`) with zero TypeScript errors.
- [ ] Run `npm run lint` (`next lint`) and resolve any warnings.
- [ ] Run `npm run build` and verify all `/solutions/[slug]` and `/products/[slug]` routes compile as static (`●` SSG).

## 3. Replace Metric Placeholders Before Public Launch
- Review `src/data/catalog.ts` (`PROOF_METRICS`, `TESTIMONIALS`, and client `outcomeMetric` lines) to confirm exact client numbers are approved for public display.

## 4. Resend Email Deliverability
- [ ] Verify `tekpillars.in` in Resend and publish **SPF**, **DKIM**, and **DMARC** DNS records.
- [ ] Set `RESEND_API_KEY`, `RESEND_FROM_EMAIL` (`TekPillars Services <notifications@tekpillars.in>`), `B2B_INBOX_EMAIL` (`solutions@tekpillars.in`), and `B2C_INBOX_EMAIL` (`support@tekpillars.in`) in hosting environment variables.
