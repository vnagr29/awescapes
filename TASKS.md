# AweEscapes tasks

Source: [AweEscapes website plan](AWESCAPES_WEBSITE_PLAN.md), especially sections 16 and 17. Updated: 2026-10-09.

## Latest owner direction — 2026-12-30

AweEscapes is an independent premium Nepal trekking and adventure brand for young Gen Z travelers. Prioritize trekking-first mobile discovery, original visuals and credible practical trip information. Keep the approved modern discovery palette/architecture; existing general holiday routes are secondary. [Trekking launch roadmap](docs/TREKKING-LAUNCH-ROADMAP.md) is the current priority and acceptance plan. Public discovery is limited to the owner-approved editorial allowlist on aweescapes.com; staging and unverified commercial content remain noindex, and hosted enquiry delivery remains disabled.

## Scope and status

Deliver the journey: discover an experience, assess suitability, verify the service, and submit an inquiry. Nepal and English are the initial scope; qualified inquiries are the primary outcome.

An existing local Next.js implementation is documented in [README.md](README.md) and [implementation notes](docs/IMPLEMENTATION.md). It uses typed local content, illustrations, and local test inquiry storage. Sanity is a proposal in the original plan, not an installed dependency or a requirement for this local phase. Existing implementation and prior test results are not evidence of production readiness.

Use unchecked tasks as remaining work or verification needs. Complete tasks only with supporting evidence, and record changes and checks in [WORKLOG.md](WORKLOG.md). This backlog does not authorize deployment or external account changes.

## Owner-approved trip-discovery visual revision — 2026-12-18

- [x] Implement approved original discovery homepage, new hero concept, destination selector and functional collection filters.
- [x] Apply new shared palette, typography and discovery cards while preserving page architecture.
- [x] Verify production build, all route smoke checks and desktop/mobile browser interactions; final CSS refinements verified on staging.
- [x] Deploy and verify only the approved temporary Hostinger staging site.
- [ ] Confirm genuine brand identity, photo permissions, package data, operating details, launch domain and production enquiry service before live launch.

## Documentation baseline

- [x] Read and preserve the existing AGENTS.md instructions.
- [x] Create TASKS.md, DESIGN.md, SEO.md, and WORKLOG.md from the plan and current implementation context.

## Requested Phase 1 - Homepage visual upgrade (2026-10-09)

This scoped design phase follows the user's explicit request. It is separate from the original plan's numbered business-validation phase below; those business tasks remain pending.

- [x] Upgrade the homepage hero, typography, spacing, category links, journey and destination cards, editorial feature, planning cards, and final inquiry invitation.
- [x] Scope page-content styles to the homepage and retain local content, existing routes, visible concept labels, and original illustration attribution.
- [x] Polish the shared header, native mobile navigation, and footer as explicitly requested; verify the shared layout on the experience listing as well as the homepage.
- [x] Pass TypeScript, production build, and existing local smoke checks.
- [x] Review desktop/mobile screenshots and check production layouts at 320, 390, 768, 1024, and 1440 pixels, including image loading, overflow, anchor targets, reduced motion, and keyboard menu operation.
- [x] Record changes, verification, and limitations in WORKLOG.md.

Complete for the homepage-only scope. This does not complete the broader site, launch-content, accessibility audit, or business-verification tasks below.

The expanded Phase 1 pass also covers original category line icons, clearer proposed service cues, framed experience cards, the approach panel, story and guide details, preview-aware inquiry wording, and footer touch targets. See the latest WORKLOG.md entry for changed files and current validation.

## 1. Business and content validation

- [ ] Confirm final brand spelling, assets, audience, and service positioning.
- [ ] Verify launch experiences, destinations, durations, suitability, operating limits, and prices or quotation rules.
- [ ] Obtain business identity, contact details, team biographies, credentials, and evidence for operating claims.
- [ ] Confirm photography rights, captions, credits, and review permissions.
- [ ] Assign inquiry follow-up and content maintenance owners; establish a realistic response process.
- [ ] Obtain approved privacy, terms, and booking conditions.

Completion: a verified launch inventory and named owners; concept content is not treated as an available offer.

## 2. Architecture and content model

- [ ] Reconcile existing routes with the plan and map each launch page to one purpose.
- [ ] Reserve experience collection slugs to prevent conflicts with detail slugs.
- [ ] Record relationships among experiences, categories, destinations, stories, and guides.
- [ ] Define content owner, reviewer, review date, publication status, image rights, and operational approval fields.
- [ ] Decide whether and when to move beyond local content; document CMS and hosting decisions before implementation.

Completion: no route collisions or duplicate page purposes; launch and deferred routes are explicit.

## 3. Design and core experience

- [ ] Review existing templates against DESIGN.md using representative real content.
- [ ] Review homepage, listing, detail, editorial, and inquiry layouts at phone, tablet, and desktop widths.
- [ ] Replace illustration placeholders with authorized travel photography when available.
- [ ] Verify navigation, breadcrumbs, section anchors, disclosures, and editable inquiry prefilling.
- [ ] Check keyboard operation, visible focus, zoom, contrast, screen readers, and reduced motion.

Completion: visitors can evaluate a journey and reach the inquiry form comfortably across devices.

## 4. Production inquiry handling

- [ ] Choose and implement durable production storage; keep inquiry data out of public assets and content datasets.
- [ ] Validate server-side and verify spam controls, rate limits, retry behavior, and duplicate protection.
- [ ] Show success only after storage completes; preserve user input after errors.
- [ ] Add team notification, traveler acknowledgment, observable failures, and recovery.
- [ ] Confirm data retention, access, privacy messaging, and follow-up ownership.

Completion: a received inquiry is durably stored and follow-up failures are visible. Current local file storage and ENABLE_LOCAL_INQUIRIES are for testing only.

## 5. Launch content

- [ ] Complete the homepage, experience index, two useful collections, and four to six verified experiences.
- [ ] Complete destination index, Nepal hub, and three destinations linked to real launch inventory.
- [ ] Publish two original stories and three reviewed guides with appropriate indexes and the Nepal guide hub.
- [ ] Add separate article routes when implementing the full plan; current samples live on the story and guide indexes.
- [ ] Complete tailor-made, About, responsible travel, Contact, FAQs, inquiry confirmation, and approved policy pages.
- [ ] Publish genuine reviews only when available; remove empty or placeholder launch pages.

Completion: original reviewed content and authorized imagery. Reduce page count if necessary to maintain quality.

## 6. Validation and launch preparation

- [ ] Run relevant TypeScript, production build, and local smoke checks after implementation changes.
- [ ] Check initial HTML, internal links, unknown-slug 404s, metadata, canonicals, structured data, and sitemap eligibility against SEO.md.
- [ ] Test inquiry success, validation, storage failure, retries, and notification failure with sample data.
- [ ] Measure representative mobile page performance against DESIGN.md budgets.
- [ ] Complete browser, real-device, keyboard, screen-reader, and reduced-motion checks.
- [ ] Configure the real site origin and review all content before enabling indexing.
- [ ] Set up essential analytics without personal data, error monitoring, and field performance monitoring.
- [ ] Confirm hosting, rollback, operations ownership, and launch authorization before publishing.

Completion: all applicable first-build acceptance criteria in plan section 17 have evidence; no fabricated claims or unresolved critical failures remain.

## 7. After launch

- [ ] Verify production inquiry storage and delivery, sitemap availability, and search indexing.
- [ ] Monitor qualified inquiries, completion, response time, booking outcomes, and field performance.
- [ ] Update content using actual traveler questions and search evidence.

## Deferred features

Payments, accounts, live booking inventory, advanced search and filters, saved trips, itinerary builders, multilingual publishing, chatbots, autoplay video, elaborate motion, and 3D effects remain outside the first build.

## Check commands

Use the existing package scripts: `npm run typecheck`, `npm run build`, and `npm run check:local`. The smoke check requires a running local server and writes a sample inquiry under `.local/inquiries/`. See README.md for the portable Node runtime and production-mode local testing setup. Documentation-only changes require document and diff review, not an application build.


## Photo-led inbound/outbound homepage preview (2026-12-17)

- [x] Implement the approved original photo-led composition and prominent links for Nepal inbound and outbound travel.
- [x] Add responsive local concept images, source disclosures, featured sample trips, destination discovery, guides and planning actions.
- [x] Implement a separate noindex outbound planning preview; preserve the existing inquiry backend and noindex defaults.
- [x] Verify TypeScript and local HTML, linked routes, missing-page handling, and test inquiry storage/validation/retries.
- [ ] Resolve Next.js security advisory reported by the build; repeat a clean successful production build.
- [ ] Review actual desktop/mobile screenshots, keyboard navigation, real devices, accessibility and performance before merge/launch (browser runtime unavailable in this workspace).
- [ ] Replace generated concepts with approved photography and the provisional wordmark with approved assets; verify trip inventory and business copy.
- [ ] Complete trip listing/details and verified outbound offerings, real enquiry delivery, hosting configuration, and owner launch approval.

## Complete design staging — 2026-12-17

- [x] Update Next.js from 16.4.0 to 16.5.3; production dependency audit reports zero known vulnerabilities; clean production build.
- [x] Apply consistent photo-led templates to experience index and all four experience pages, destination index and Nepal hub/four destination pages, outbound, guide/story indexes and five standalone articles, About, Contact, FAQs, responsible travel, review placeholder and planning form.
- [x] Review rendered desktop and mobile screenshots; browser checks at 390 and 1440px across all 26 HTML pages, plus core routes at 320, 375, 768 and 1024px. No overflow or broken images; tested local anchor links, mobile keyboard navigation, itinerary disclosures and inquiry prefill.
- [x] Automated axe WCAG 2.x A/AA checks on ten representative mobile pages: no violations reported. This is not a full accessibility audit.
- [x] Local smoke tests for 26 HTML pages, preview noindex/sitemap guards, unknown-slug 404s and test inquiry validation/storage/retries; hosted-mode form is disabled and API returns 503.
- [x] Owner approved separate temporary Hostinger staging and requested enquiries remain local; provision new staging domain without touching existing sites.
- [x] Verified first staged release: all 26 HTML pages returned HTTP 200, noindex, one H1 and correct canonicals; sitemap empty, hosted enquiry API 503 and optimized image loads.
- [ ] Before launch: obtain real assets and inventory, verified business details, production inquiry service, legal/policy approval, device/screen-reader and field performance review, final domain and approval.


## Expanded staging architecture — 2026-12-17

- [x] Four experience collections, eight Nepal journey concepts, five Nepal destination pages including Everest Region.
- [x] Nepal guide hub, three added planning articles, four outbound style detail templates, tailor-made planning page and staging privacy notice.
- [x] All 45 local production HTML pages, discovery links, unknown-route 404s, noindex and empty sitemap checked; local-only enquiry validation, storage and retry smoke tests passed.
- [x] Expanded release deployed and verified on dedicated staging: 45 hosted pages, canonical/noindex, linked routes, 404s, empty sitemap, optimized image delivery and disabled enquiries. Live desktop collection-to-trip navigation verified.
- [ ] Replace preview photos and provisional wordmark; confirm actual inbound and outbound inventory, details, operating and contact information; approve legal policies, production enquiry delivery and indexing before launch.
