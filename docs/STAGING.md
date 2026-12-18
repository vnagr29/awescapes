# AweEscapes review staging

The owner approved a new separate temporary Hostinger staging site on 2026-12-17. Do not deploy to Neved Holidays or Trinev, change either domain's DNS, or enable indexing on the preview.

Target: `https://graceful-chocolate-dog-54.hostingersite.com`. This is a temporary staging hostname, not the production domain. Use Node.js 24, Next.js 16.5.3, npm lockfile and `build` script. Set `NEXT_PUBLIC_SITE_URL` to the HTTPS temporary hostname at build time, keep `NEXT_PUBLIC_INDEXABLE=false` and `ENABLE_LOCAL_INQUIRIES=false`. No secret is committed. The production-mode API refuses writes when local enquiry saving is disabled; the form shows a disabled state. Local tests can opt in explicitly. No live CRM or email delivery is configured.

The content is a labeled design preview with AI-generated concept imagery and unconfirmed trips, business information and reviews. Do not treat it as operating inventory. Before public launch, verify authorized photography and logo, actual packages and rates, safety/operating details, business contacts, policy content, durable enquiry capture and delivery, analytics/privacy and accessibility/performance; then obtain explicit approval and configure the final domain.

Hostinger's initial Turbopack build encountered loopback TCP restrictions for PostCSS workers. The dedicated `build:hostinger` script uses Next.js's supported Webpack production bundler instead; the local Webpack build passed with all 32 generation steps. Keep the standard `build` script for local Turbopack builds.


Initial verified release: Hostinger build `01a28659-bef2-714f-88b7-2e72223955b9`, source branch commit `a5ec741fd46a6a1707154b3326c96fd503f442e3`. Verified 26 HTML routes, canonical/noindex, empty sitemap, disabled hosted enquiry API and optimized image service. The next source revision expands the site to 45 linked HTML pages, with the same staging safeguards; the development smoke tests passed. Deployment verification is recorded separately in WORKLOG.md.


Expanded verified release: build `01a287b7-ed8a-76a7-b645-1f018ce915c5`, source commit `1d392c9e27c1fb2af66ca375c6a7d7da5bb74739`, 45 HTML pages. Hostinger completed build, publication and app restart. To verify the hosted release, run `TEST_ORIGIN=https://graceful-chocolate-dog-54.hostingersite.com TEST_HOSTED=true npm run check:local` in the repository; this sends only a synthetic request that must be rejected by the disabled inquiry API. The temporary host is accessible to anyone with its URL and is noindex, not password-protected. No production site or enquiry connection has been changed.
