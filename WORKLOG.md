# AweEscapes work log

Record the date, requested scope, files changed, validation actually performed, and outstanding work. Distinguish historical documentation from checks performed in the current session.

## 2026-10-09 - Project guidance baseline

Request: follow existing AGENTS.md and TASKS.md and create missing project guidance using the AweEscapes plan.

Reviewed the existing AGENTS.md, AWESCAPES_WEBSITE_PLAN.md, README.md, docs/IMPLEMENTATION.md, docs/DESIGN_UPGRADE.md, package scripts, route inventory, current design tokens, and metadata/sitemap helpers. The workspace was clean before this documentation task.

AGENTS.md already existed and was preserved unchanged, including its requirement to consult installed Next.js documentation before writing code. TASKS.md, DESIGN.md, SEO.md, and WORKLOG.md were absent and were created:

- TASKS.md: phased backlog, dependencies, completion criteria, deferred features, and existing verification commands.
- DESIGN.md: editorial direction, current visual foundations, page patterns, inquiry states, accessibility, motion, and performance targets.
- SEO.md: page intent ownership, proposed content hubs, internal links, indexing safeguards, metadata, and launch checks.
- WORKLOG.md: this record and guidance for future entries.

The original plan remains the planning reference. The documents also preserve the local implementation's documented scope: typed local content, illustration placeholders, local test inquiry storage, and indexing disabled by default. Proposed CMS integration and unimplemented routes are not presented as completed work.

Validation: reviewed the new documents against the source plan and implementation context, checked local Markdown links and the resulting file changes, and ran git diff --check. No application code, dependencies, environment settings, or deployment configuration changed. No application tests were run for this documentation-only task; historical README test results were not rerun or newly certified.

Outstanding work: see TASKS.md. Verified business content, authorized photography, production inquiry delivery, launch configuration, and measured browser/accessibility/performance checks remain pending.

## 2026-10-09 - Requested Phase 1: homepage visual upgrade

Scope: the user's explicit homepage visual-design phase. TASKS.md originally calls its first numbered phase business and content validation; this entry and its separate task checklist record the requested design phase without marking those business inputs complete.

Read AGENTS.md, TASKS.md, DESIGN.md, the homepage upgrade brief, the website plan, and relevant installed Next.js guides for CSS, images, and server/client components before implementation.

### Changes

- src/app/page.tsx: add a homepage wrapper and scoped stylesheet; retain the existing section order and page metadata.
- src/app/home.module.css: add homepage-specific layout, typography, spacing, responsive rules, hover/focus treatment, and reduced-motion rules. Existing shared cards retain their styles on other routes.
- src/components/home/HeroSection.tsx: replace the split hero with a wide illustrated landscape, legible forest overlay, large cream/rose headline, clear actions, illustration caption, and a working anchor to experience categories. Keep the requested headline and subheadline and preload the existing local SVG.
- src/components/home/ExperienceCategories.tsx: add the anchor target and an editorial heading; present four category links with restrained numbered accents.
- src/components/home/FeaturedExperiences.tsx: introduce a clearer editorial heading and roomier journey-card presentation while preserving the sample-concept notice and practical facts.
- src/components/home/EditorialFeature.tsx: use a square illustration, visible caption, and distinct italic heading treatment.
- src/components/home/PlanningGuides.tsx: update the section heading; scoped styles align guide content and actions and adapt cards into rows at smaller widths.
- Homepage styles also refine the existing service cues, destination cards with captions below arched artwork, approach section, honest traveler-feedback placeholder, and final inquiry invitation.
- TASKS.md: record completion of this requested homepage-only phase.

No dependencies, new client components, remote assets, routes, content inventory, inquiry handling, indexing settings, or deployment changes were introduced. Existing illustrations remain explicitly identified; verified photography and business proof are still pending.

### Verification

- `npm.cmd run typecheck`: passed.
- `npm.cmd run build`: passed; homepage remains statically rendered.
- `npm.cmd run check:local`: passed against the running development server, covering 20 HTML pages, linked routes, one H1 and metadata per page, detail 404s, and inquiry validation/storage/retries. The script wrote a sample record under ignored .local/inquiries/ and sent no notifications.
- Local headless Chrome review of the production build at 320, 390, 768, 1024, and 1440 CSS pixels: no horizontal page overflow; images loaded; one H1; same-page anchors resolved.
- Production browser checks: reduced-motion styles disable card transitions; Enter opens the mobile menu, Escape closes it, and focus returns to its trigger.
- Visually reviewed full-page and hero screenshots at desktop and phone widths. Local review artifacts are under ignored .local/home-1440.png and .local/home-390.png. The in-app browser execution tool was unavailable, so review used a separate hidden local Chrome instance.
- `git diff --check`: passed.

Review at http://localhost:3000 using the existing development server. These checks do not constitute a full accessibility audit, real-device testing, or measured Core Web Vitals verification. Broader validation and launch requirements remain in TASKS.md.

## 2026-10-09 - Phase 1 refinement: complete homepage and shared shell

Followed the expanded request to inspect before editing, identify exact files, and cover the header, navigation, homepage sections, and footer. Read all five project guidance files and the installed Next.js CSS guidance. Inspected the homepage composition, styles, local content components, and shared layout. The earlier Phase 1 edits were already uncommitted; this pass builds on them. The file list below was communicated before editing.

### Files changed in this pass

| File | Change |
| --- | --- |
| src/app/home.module.css | Refine hero spacing, service-cue layout, pastel category cards, framed experience cards, destination caption legibility, approach panel, editorial details, guide actions, final CTA, and responsive layouts. |
| src/components/layout/Header.tsx | Give the brand, navigation, and planning action a clearer layout using scoped styles. |
| src/components/layout/MobileNavigation.tsx | Add a short menu introduction, aligned arrows, and current-page indication while preserving native disclosure, Escape, and focus return. |
| src/components/layout/Footer.tsx | Add an editorial closing statement, clearer link groups, and a separated preview notice. |
| src/components/layout/SiteChrome.module.css | New shared header/footer styles, tablet navigation breakpoint, visible focus, reduced-motion treatment, and footer links at least 44px tall. |
| src/components/home/HeroSection.tsx | Preserve the headline and image behavior; add word separation across the headline line break for text extraction. |
| src/components/home/ConfidenceStrip.tsx | Present three cues as a semantic list with concise supporting copy and an explicit proposed-service label. |
| src/components/home/ExperienceCategories.tsx | Add four original decorative SVG line icons without an icon library or asset download. |
| src/components/home/ApproachSection.tsx | Introduce a warm editorial panel and three clearly numbered planning steps with a labeled section. |
| src/components/home/EditorialFeature.tsx | Improve semantic labeling and text spacing; visibly identify the sample journal. |
| src/components/home/PlanningGuides.tsx | Add a restrained decorative arrow to each guide card; keep the existing guide links and content. |
| src/components/home/InquiryCTA.tsx | Label the section and explain that the preview saves locally without contacting the team. |
| TASKS.md | Record the expanded shared-shell scope and completion. |
| WORKLOG.md | Record this pass, checks, and remaining limitations. |

The homepage sequence, single H1, Next.js route structure, local content model, metadata, noindex safeguard, and inquiry implementation remain intact. Header/footer changes appear across routes because they are shared. No packages, CMS, remote media, web fonts, or additional client components were added. Artwork stays labeled as illustration; no review, price, award, membership, permit, credential, or operating proof was fabricated, and no benchmark content or design was copied.

### Checks performed

- `npm.cmd run typecheck`: passed.
- `npm.cmd run build`: passed, including a fresh production build after resolving a footer CSS specificity issue. The homepage remains static.
- `npm.cmd run check:local`: passed against localhost:3000; 20 HTML pages, metadata/H1 presence, linked routes, detail 404s, and inquiry validation/storage/retries. The existing script created sample record .local/inquiries/bfc27be6-4352-4714-882f-0991eea7a2de.json; no notifications were sent.
- Reviewed production screenshots at 1440px and 390px. Browser checks at 1440, 1024, 768, 390, and 320px confirmed no horizontal page overflow, loaded images, one H1, and valid same-page anchors.
- Reduced-motion and native-menu keyboard checks passed: Enter opens the menu; Escape closes it and returns focus.
- Shared header/footer checks on /experiences at 1440, 768, and 320px passed: correct desktop/mobile navigation visibility, no overflow, and footer navigation links at least 44px tall. This check caught an inherited rule reducing target heights; the scoped selector was fixed and rechecked in production.
- `git diff --check`: passed. Build-generated next-env.d.ts changes were restored to the existing development-path baseline.

Browser review used the separate hidden local Chrome fallback because the in-app browser execution tool remains unavailable. Screenshots and the review harness are local artifacts under ignored .local/. The temporary production review server and review browser were closed; the existing development server remains available at http://localhost:3000.

Pending: authorized destination photography, verified business/inventory content, production inquiry delivery, real-device and screen-reader testing, a comprehensive accessibility/contrast audit, and measured performance budgets. These are broader validation or launch dependencies, not completed by this visual phase. No deployment, commit, or push was performed.


## 2026-12-17 — Photo-led home and outbound discovery preview

Implemented the original owner-approved homepage direction in `PhotoHomepage.tsx` and `home.module.css`, local optimized concept imagery under `public/images/home/`, responsive `TravelPhoto` component, shared navigation/footer, and a noindex `/travel-abroad` entry point. The homepage is server rendered, uses the existing four sample experiences and three destination pages, and retains the existing inquiry service. The generated visual assets are explicitly preview only; no competitor assets/text, verified-price claims or synthetic reviews are included. No dependency, production inquiry backend, hosting, or indexing change was made. The scoped design decision is recorded in `design-system/awescapes/MASTER.md`.

Validation: production compilation, TypeScript processing and all 27 static-generation steps completed; the build command then exited with a Next.js security advisory, so it is not a clean build pass. Independently run `npm run typecheck` completed. A production-mode local server on localhost:3184 passed `npm run check:local` for 21 HTML pages including metadata/H1, linked routes, missing-detail 404s and local inquiry validation, storage and retries. The test created an ignored `.local/inquiries/` fixture; no email was sent. The initial numeric-host test encountered the existing origin guard; localhost testing succeeded. The local Chromium launcher could not find its executable; actual rendered desktop/mobile visual, keyboard, accessibility and performance checks remain pending. Prior historical screenshots/checks are not evidence for this revision. Resolve the security advisory and complete those reviews before merge or launch.

## 2026-12-17 — Complete design staging phase

The owner asked to keep working toward finishing today. Extended the same editorial photo-led design to all public routes, with shared discovery and editorial components, four complete sample journey templates (overview, facts, expandable itinerary, inclusions-to-confirm, preparation, FAQs, related journeys, planning action), destination hub and four templates, overseas entry, five standalone guide/story routes, and consistent business and form pages. Information architecture is inspired by Ace the Himalaya's trip discovery and practical information hierarchy, without reusing its design, text, photography or operator facts. The four original journey concepts and AI-generated media remain illustrative. An attempt to retrieve the previously uploaded brand identity PDF returned content_missing; the typeset wordmark is provisional.

Updated Next.js to 16.5.3 with npm lockfile; `npm audit --omit=dev` returned zero detected vulnerabilities. Both TypeScript and production build completed successfully; all 32 generation steps finished with no prior security advisory. `npm run check:local` passed 26 HTML routes, preview noindex/empty sitemap, links, 404s and local inquiry validation/storage/retries. Chromium 158 via a temporary browser-only tool (no application dependency added) passed 26 routes each at 390 and 1440px, 5 core routes each at 320, 375, 768 and 1024px; all inspected images loaded and no horizontal overflow/broken anchors/page errors. Mobile menu Enter/Escape/focus return, outbound and trip prefill, and native itinerary disclosure passed. Axe A/AA automated checks on ten representative 390px pages found no violations. Reviewed actual representative desktop/mobile screenshots; refined detail masthead crop and editorial image position. Full real-device, manual accessibility, screen-reader and field performance checks remain pending.

The owner approved a new separate temporary Hostinger staging site and selected local-only inquiry testing. Provisioned `graceful-chocolate-dog-54.hostingersite.com` on the active plan, not Neved Holidays or Trinev; set staging origin, noindex and disable local writes. Local hosted-mode test confirmed disabled form, API 503 and correct canonical/noindex. See docs/STAGING.md. No production form integration or purchase is authorized. Remote build and live-site checks will be recorded after verification.

Hostinger's initial build installed dependencies with zero detected vulnerabilities, but Turbopack's PostCSS worker connection was refused by the hosting build sandbox. Added a dedicated `build:hostinger` script using the documented `next build --webpack` option. Local Webpack compilation, TypeScript, all 32 generation steps and build traces completed. Retrying the new staging site only.


## Staging expansion — 2026-12-17

The previously approved Hostinger staging domain was successfully deployed using Webpack (build UUID 01a28659-bef2-714f-88b7-2e72223955b9); all 26 hosted HTML routes served 200, contained one H1, canonical and noindex; sitemap empty, invalid slug 404, hosted enquiry API 503, optimized hero image served. Neved Holidays and Trinev were excluded.

Expanded existing photo-led design without a new visual system. Added dedicated Trekking, Culture, Wildlife and Slow Travel collections (reserved slugs) and four additional sample Nepal trips, including an Everest region concept and destination page. The latter uses general destination context from Nepal Tourism Board (https://ntb.gov.np/en/everest); no specific route, departure, price, altitude profile or safety plan is published. Added the Nepal guide hub and three practical original planning articles, a four-style outbound detail system, tailor-made planning, staging privacy notice, related links and a more usable catalogue grouping. New and existing concepts remain clearly labeled and not verified inventory. Existing image assets are reused as preview concepts. Existing guide detail URLs are preserved; the hub links to them. Privacy notice describes the preview only, not a production policy.

TypeScript and Webpack production build passed (51 generation steps). The local production smoke script passed all 45 HTML pages, linked paths, detail 404s, preview noindex/sitemap guards and test inquiry validation, local storage, duplicate/retry handling. Initial local start required --hostname localhost in this environment; this matches Next request origin validation. Updated smoke route assertions for collections and hub. No live enquiry, indexing, domain or other-site changes authorized.


Expanded staging deployed successfully on the existing approved temporary site. Remote build UUID 01a287b7-ed8a-76a7-b645-1f018ce915c5 (archive awescapes_20261217_235500.zip, GitHub source commit 1d392c9e27c1fb2af66ca375c6a7d7da5bb74739): Node 24, Next 16.5.3, Webpack. Hostinger reported zero vulnerabilities on installation, successful build (51 generation steps), publication and application restart. Hosted smoke test verified all 45 HTML pages, correct canonical, noindex, all discovered internal routes, unknown slug 404, no sitemap entries, optimized hero image and disabled form/API (503). Live browser showed all three collection images loaded and correct current-category navigation, with no horizontal overflow at 1348px; clicking Everest successfully opened the intended trip and exposed the correct inquiry prefill link. Live screenshot capture timed out; new-page mobile visual, real-device, manual accessibility and field performance checks remain pending. Smoke script now supports TEST_HOSTED=true for safe read-only checks plus an intentionally rejected synthetic inquiry. The documentation/test-only follow-up is not redeployed because app source is unchanged.

## 2026-12-18 — Owner-approved commercial discovery revision

After the owner rejected the editorial look and cited Capture a Trip as a functional inspiration, created an original visual concept, received approval, and implemented it in the existing Next.js/Node.js app. The new homepage uses an original people-led Himalayan concept photograph (optimized 163 KB WebP), bold navy sans headings, white surfaces, coral actions, yellow title accents, an interactive two-direction trip selector, photo destination tiles and accessible filter buttons. The mock's unconfirmed overseas country products were replaced with the existing beach/island holiday style and Pokhara; no fabricated price, departure, credential, testimony or operational commitment. Brand wordmark is provisional. Shared discovery/detail/guide/form and site navigation/footer styling are coordinated; 45 existing page routes are preserved. No new runtime dependency. Owner-approved revision recorded in MASTER and DESIGN.

Initial local production build passed (51 generation steps), typecheck passed, and smoke check passed for 45 HTML routes, links, metadata/noindex, 404s, preview sitemap, and local test enquiry validation/storage/retries. A temporary standalone Chromium installation (not an app dependency) rendered home at 320, 390, 768, 1024 and 1440px with all images loaded, zero horizontal overflow and no page errors. Verified interactive Trekking/Overseas/All filters and travel-abroad selector navigation at each width; checked six inner route templates at 390 and 1440px. Actual desktop and mobile screenshots reviewed; refined mobile headline and two-result card alignment. Final build and staging verification recorded separately after completion. Real-device, manual assistive-technology and launch performance review remain pending.

Final local production Webpack build passed with 51 generation steps. A committed source archive (local d2c59cd, matching GitHub review commit 6dbc1bfa3d5379dcf2cd456c744638527f3058fa; no environment files) was uploaded only to the existing approved temporary Hostinger domain. Deployment 01a28ae1-a67b-7b33-bdc6-6f0c5fb4534b completed using Node 24, Next 16.5.3 and Webpack; Hostinger reported zero dependency vulnerabilities, 51 generation steps, publication and application restart. Hosted smoke test passed all 45 pages, canonicals, noindex, linked routes, 404s, optimized new hero and disabled hosted enquiries. Live cloud browser confirmed the new H1, loaded hero image, no horizontal overflow at the observed desktop viewport, functional Trekking filter and return to All experiences. The local standalone browser could not connect directly to hosted origin, but cloud browser and hosted HTTP smoke independently verified publication. Neved Holidays, Trinev, DNS and production forms were untouched. This documentation-only follow-up does not require redeployment.

## 2026-12-30 — Trekking-first independent-brand pass

Owner resumed autonomous development with a premium Nepal trekking/adventure brief for Gen Z, independent of any other business. Reviewed the existing PR and approved discovery design, then added the trekking launch roadmap and competitor/official SEO reference points. Homepage now leads with Nepal trails, trek-first navigation and catalogue, two ordinary-link routes for first-time trekkers and browsing treks, direct Everest and Annapurna concepts and practical preparation guides. Existing experience and overseas routes remain accessible; overseas is secondary in the footer. The current visual system and preview imagery are preserved. Homepage metadata and global brand description now prioritize Nepal trekking; all claims remain explicitly concept/preview and hosted enquiries/indexing are not enabled.

Checks: dependency install succeeded with a writable temporary npm cache; `npm run typecheck` passed; `npm run build:hostinger` completed all 51 generation steps; production-mode local `npm run check:local` passed all 45 HTML pages, metadata, linked routes, 404s, noindex/empty sitemap and test-only enquiry validation/storage/retry. Browser interaction/visual testing attempted but the installed Chromium launcher lacks its executable; no new screenshot or browser pass is claimed. Recheck using a working temporary browser in the next development pass. No deploy, live form, domain, or public indexing changes. Next: source route facts and design a structured trek comparison with practical decision information; improve mobile and detail pages based on the roadmap.

## 2026-12-30 — Five-route trek discovery pass (05:00 Nepal)

Built an original responsive route comparison on the trekking collection. Five real route orientations (Ghorepani/Poon Hill, Annapurna Base Camp, Langtang Valley, Everest Base Camp, Manaslu Circuit) provide broad time allowances, effort categories, landmark altitude where verified, season prompts, route highlights and preparation considerations. Sources are linked in the UI and roadmap; route guidance remains distinct from the existing illustrative sample trips, with no price, fixed operating timetable, claim of safety or booking availability. Two combinable filters, readable result count, empty state/reset and route-specific planning form prefill work without a new runtime dependency; all five routes are available in initial HTML. Added official permit and altitude-travel links.

Verified TypeScript and two Webpack production builds (51 generation steps); final local smoke check passed all 45 HTML pages, including initial comparison content, selected route prefill, metadata, noindex/empty sitemap, internal links, 404s and local enquiry validation/storage/retries. Installed temporary standalone Chromium under ignored local test directory, not a project dependency. Browser tests at 320, 390, 768 and 1440 CSS pixels passed: initial display, combined filters, empty/reset states, route-prefill navigation, no horizontal overflow and no page errors. Inspected screenshots at 390 and 1440; corrected sticky-navigation anchor offset and reran checks. This is not a full accessibility, real-device or performance audit. No deployment, live enquiry, domain or indexing changes. Next: richer individual editorial route pages, including source-verified physical landmarks, variations and realistic route planning guidance, then genuine image and operational inventory review.

## 2026-12-30 — Individual trek route guides (07:00 Nepal)

Built five new original, linked route guides at /treks/poon-hill, /treks/annapurna-base-camp, /treks/langtang-valley, /treks/everest-base-camp and /treks/manaslu-circuit, with fast static pages, individual canonical/description metadata, structured breadcrumbs, readable landmark/time/effort/season panels, geographic route stages, fitness and access considerations, preparation checklist, permit and medical safety links, related routes and prefilled planning actions. Sources were reviewed and linked, including NTB and the Department of Immigration. Updated comparison links from direct planning to guide detail. The route pages are editorial, not bookable inventory, with no fabricated inclusions/price/departure or fixed overnight-altitude schedule. The detail design uses an original typography-led layout; authentic geography-specific imagery remains to be licensed or approved rather than presenting synthetic images as the actual trail.

TypeScript and Webpack production build passed (56 generation steps); all 50 reachable HTML pages passed smoke tests, including route-guide metadata, noindex, empty sitemap, route links, unknown slug 404 and test local enquiry validation/storage/retries. Temporary standalone Chromium verified all five detail pages at 320, 390, 768 and 1440 CSS px: comparison filter to detail, one H1 and main landmark, anchored route section not obscured by sticky header, selected route exact enquiry prefill, no horizontal overflow and no page errors. Reviewed actual 390 and 1440 EBC screenshots. No new dependency, deployment, domain, live enquiries, indexing or payment changes. Next: strengthen mobile visual discovery with authenticated/licensed photography, route comparison SEO/internal link architecture, verified packing and practical guide material; do not promise operations until operator/brand details verified.

## 2026-12-30 — Trekking packing and preparation guide (09:00 Nepal)

Created a source-backed interactive and printable packing guide at /guides/trekking-packing-checklist, linked from the Nepal guide hub, trekking collection and every route detail. Nineteen checklist rows cover clothing, daypack, nights and pre-departure preparations, with clear progress and reset controls. Ticks remain in browser component memory while the page is open; no personal data, storage or network submit. Seasonal prompts, insurance, permits and safety source links are explicit, with no operational readiness guarantee. A compact print layout retains tick states and hides navigation, controls and marketing actions. Reviewed NTB's trekking booklet, climate, TIMS and safety information and CDC altitude guidance; equipment still requires route-specific professional confirmation.

Both TypeScript and final Webpack production build passed (57 generation steps). All 51 reachable HTML pages passed local smoke checks including checklist content, 19 server-rendered checkboxes, metadata, noindex, empty preview sitemap, link/404 checks, and local enquiry validation/storage/retries. Chromium verified all four widths (320, 390, 768, 1440): guide link, heading anchor, keyboard check, mouse check, progress, reset, no horizontal overflow and no page errors. Reviewed mobile and desktop screen captures and both pages of the final two-page A4 PDF, including preserved ticks; improved progress styling and print layout after first review. No new runtime dependencies, deployment, domain, live enquiries or indexing changes. Next: authentic photo sourcing/licensing, route-specific visual storytelling and launch gate inventory.

## 2026-12-30 — Authentic trek photography (11:00 Nepal)

Added five real, geographically captioned Wikimedia Commons photographs to the five route guides and comparison cards. Poon Hill, Annapurna Base Camp and Langtang Himal are CC0 1.0; the EBC guide uses a clearly labelled Namche Bazaar approach photo (CC BY 4.0); the Manaslu guide uses the Shyala–Samagaun bridge trail (CC BY-SA 4.0). Source, creator, license and modification information are visible with every image and recorded in public/images/treks/ATTRIBUTION.md. Five 1100 px WebP assets total about 752 KB; the share-alike license applies to the adapted Manaslu photograph. Existing concept imagery remains distinguished from real route photography. No claim that these photographs depict AweEscapes guests or operations.

TypeScript and Webpack production build passed (57 generation steps). All 51 HTML routes passed production-mode local smoke checks, including photograph markup, rights links, noindex, empty sitemap, links, 404s and local-only enquiry validation. Chromium verified image decoding, alt text, visible captions and attribution, filter-to-detail navigation, detail anchors, enquiry prefill, no horizontal overflow or page errors at 320, 390, 768 and 1440 CSS px. Reviewed the five-image montage plus mobile comparison and mobile/desktop detail screenshots. No new runtime dependencies, deployment, domain, live enquiry, indexing or operational commitments. Next: extend real-route discovery and imagery to the homepage and other relevant discovery pages; continue launch gate inventory.

## 2026-12-30 — Real route homepage discovery (13:00 Nepal)

Brought the five documented trek routes into the homepage immediately after the hero, ahead of destination tiles and illustrative sample journeys. Three credited photo cards introduce shorter (Poon Hill), multi-day (Langtang), and longer high-altitude (Everest) options using the existing route data and authentic licensed photographs; two direct text cards link to Annapurna Base Camp and Manaslu. All five guide links, time/effort guidance and photo rights are in initial HTML, with a direct comparison action, distinct sample-itinerary heading and the printable packing guide now featured. Existing hero visual, palette, general experiences filters and all routes remain. Route photographs are clearly distinct from AI-generated concept imagery and do not represent guests, operations or bookable packages. No new dependencies/assets or operational commitments.

TypeScript and Webpack production build passed all 57 generation steps. Local smoke test passed 51 HTML routes including five homepage route links, three credited photos, noindex/empty sitemap, unknown-slug 404, and local-only enquiry validation/storage/retries. The first test invocation with numerical loopback was correctly rejected by the existing origin check; rerunning with the matching localhost host and Origin passed without changing the safeguard. Chromium at 320, 390, 768, 1024 and 1440 CSS pixels verified actual image decode and credits, all five guide links, keyboard navigation, comparison anchor and time filter, sample category filter, packing checklist, no overflow and no page errors. With JavaScript disabled all five real guide links remained available and Manaslu navigation worked. Reviewed mobile and desktop viewport and full card screenshots. No deployment, indexability, live inquiry or domain change. Next: connect authentic route guide links to regional destinations and provide transparent trek season/permit planning information; continue launch gate inventory.

## 2026-12-30 — Regional trek discovery and internal links (15:00 Nepal)

Reconnected the existing Nepal destination hub and Annapurna/Everest destination pages to the five real trek guides, with a dedicated photographic route section, time allowances, effort and altitude landmarks, source credits, and native links. Regional pages show only relevant trails (Poon Hill and ABC for Annapurna, EBC for Everest), and their primary masthead actions jump to those sections. Nepal hub links all five, including Langtang and Manaslu. Each route guide links back to its existing region or Nepal hub; the Nepal planning hub links directly to the filterable comparison. Sample experience ideas stay separate and retain their original URLs. Reused verified route facts and licensed images, with explicit distinction from operating inventory. Reviewed NTB trek and EBC references and Google Search Central crawlable link guidance. No new dependencies or assets.

TypeScript and Webpack production build passed all 57 generation steps; production local smoke test passed 51 HTML routes, including route links/region assignments, source/image markup, noindex, empty sitemap, detail 404s and local-only enquiry validation/storage/retries. Chromium at 320, 390, 768, 1024 and 1440 CSS pixels verified all three destination route sections, anchor navigation, decoded images and credit links, keyboard entry into guides and return to the correct region, no trek section on Chitwan, the Nepal planning comparison link and zero horizontal overflow or page errors. With JavaScript disabled all destination links remained present and EBC navigation worked. Reviewed rendered desktop and mobile Annapurna route section screenshots. No new deployment, indexing, live enquiry, billing or domain change. Next: a clear, source-backed season and permit planning guide that ties directly to route choice, with current-date review and no invented fees or operating promises.

## 2026-12-30 — Seasonal and route-specific permit guide (17:00 Nepal)

Added an original Nepal trekking seasons and permits guide at /guides/nepal-trekking-seasons-permits. Four seasonal cards help travelers ask about access, weather, trail conditions, equipment and contingency time; five route-specific cards distinguish protected-area entry, guide/TIMS and extra restricted-area or municipal checks. The NTB list explicitly names the combined Poon Hill–ABC route, Langtang, Everest Base Camp and Manaslu Circuit; do not infer the exact rules for a Poon Hill-only variation. Khumbu's official Trek-Card page is referenced without asserting an exemption from NTB rules. Manaslu's separate Immigration permit and conservation areas are clearly identified. Current official NTB climate, TIMS and park entry, NTNC conservation guidance, Immigration process/fee schedule, Khumbu municipality and DHM references reviewed on 30 December; no fee quote, group-size rule, local enforcement claim, opening guarantee or operating commitment. Linked from Nepal guide hub, route comparison, packing checklist and individual route detail to matching anchors. Existing palette and preview boundaries retained.

TypeScript and Webpack production build passed (58 generation steps). Production local smoke passed all 52 HTML pages, new guide content and reciprocal anchor URLs, noindex, empty sitemap, detail 404s and local-only inquiry validation/storage/retries. Chromium at 320, 390, 768, 1024 and 1440 CSS px verified all four seasons, five route cards, keyboard navigation to permits, every route-to-permit anchor unobscured beneath the header, no horizontal overflow or page errors. JavaScript-disabled guide retained all five route cards and route navigation. Reviewed mobile and desktop hero and permit section screenshots. No new dependencies, assets, staging deployment, indexing, live inquiry, billing or domain change. Next: a source-grounded preparation and arrival logistics guide or trip-specific enquiry readiness audit, and a documented comparison of remaining launch requirements.

## 2026-12-30 — Arrival and trek access planning (19:00 Nepal)

Added /guides/nepal-trekking-arrival, a practical original guide with four stages around the trek, nationality-specific entry checks, five trail-access cards, Lukla departure airport and weather contingency prompts, and an itemized pre-quote checklist. Reviewed Nepal Immigration visa/entry and Kathmandu airport arrival guidance, NTB trekking/region references and Tara Air's current Kathmandu versus Ramechhap explanation. No fixed transit time, flight promise, visa fee, universal buffer, confirmed service or operational commitment. The guide is linked from Nepal planning, trekking comparison, seasons/permits and each individual route via its matching access anchor; it returns readers to the route and relevant permit checks. Existing palette and preview boundaries retained. Added a six-area benchmark/launch gate checkpoint to the roadmap, separating true editorial and engineering progress from outstanding operator, legal, visual, deployment and live conversion requirements.

TypeScript and Webpack production build passed (59 generation steps). Production-mode local smoke passed all 53 HTML routes including new guide content, reciprocal anchors, noindex, empty sitemap, detail 404s and local-only inquiry validation/storage/retries. Chromium at widths 320, 390, 768, 1024 and 1440 CSS pixels verified four arrival stages, five access cards, keyboard arrival anchor, each route-to-access anchor unobscured beneath header (25 links), no overflow or page errors. JavaScript-disabled guide retained all route cards and Everest navigation worked. Reviewed mobile/desktop hero and access screenshots. No new runtime dependencies or assets, deployment, live enquiries, indexing, billing or domain changes. Next: improve practical route-prefilled enquiry UX with optional useful information, verify data boundaries, and continue the launch gate checklist.

## 2026-12-30 — Route-prefilled planning enquiry (21:00 Nepal)

Restructured the existing planning form into trip details, optional trek preferences and sample contact details. A server-rendered starting-point card appears only for an exact match to one of the five editorial routes, with the existing effort/time guidance and matching route, access and permit links; it explicitly leaves the input editable and is not an operating itinerary. All five actual route names now appear alongside previous experience ideas. Optional categorical trekking experience and trip-style choices are validated on the server, saved only to the existing local test record and checked on idempotent retries; existing blank/older missing options remain compatible. No fitness scoring, group availability, medical/identity details, live delivery, payments or additional tracking. Updated preview privacy notice and added a visible link to it. Required information remains unchanged. No dependency or asset changes.

TypeScript and Webpack production build passed (59 generation steps). Local smoke passed all 53 HTML routes, five route-prefill contexts, editable custom prefill, invalid optional fields, identical and changed retries, stored preferences, noindex/empty sitemap and existing safeguards. Production-mode local test with local saving disabled verified disabled controls, visible editorial context and API 503. Chromium with normal browser security enabled verified all five route-to-form links at 320, 390, 768, 1024 and 1440 CSS pixels, prefill, editable route, optional selects, keyboard submit, local receipt and reset, no horizontal overflow or page errors. Initial standalone Chromium default included disabled web security and failed the existing origin guard; removing that browser flag (not changing the guarded application) allowed normal POSTs. A separate JavaScript-disabled check confirmed native disabled controls and a working route guide link. Reviewed mobile and desktop screenshots. No staging deployment, production enquiries, indexing, billing or domain change. Next: audit navigation and content for preview/operational ambiguity; create an explicit operator validation and release acceptance checklist.

## 2026-12-30 — Trek FAQs, responsible travel and release gates (23:00 Nepal)

Made the previously generic FAQ a trekking-first planning resource: ten original route, time, solo/group, season, arrival, equipment, altitude/insurance, quote, accommodation and responsible-travel questions, grouped into three native disclosure sections plus the existing five preview-status questions. Ordinary anchor links connect the route finder, Nepal guide hub, planning form and relevant route and safety sources. Reframed About, Contact and Tailor-made around independent Nepal trekking without removing other sample journey URLs. Responsible travel now contains five traveler principles and corresponding operator verification questions, clearly not claims of established business practices. Reviewed NTB mountain safety, current trek/permit guidance, climate, latest travel updates and responsible tourism references; no new medical, operational or commercial guarantee. Added docs/OPERATOR-RELEASE-CHECKLIST.md with per-route evidence and owner/qualified-operator sign-offs, staged acceptance, private data boundaries and separate go/no-go criteria. Preserve existing design authority and preview protections.

TypeScript and Webpack production build passed (59 generation steps); local production smoke passed all 53 HTML routes including ten FAQ disclosures and all four topic anchors, links from route finder/guide hub/planning form, five responsible-travel questions, noindex/empty sitemap, 404s, local inquiry validation/storage/retries. Chromium at 320, 390, 768, 1024 and 1440 CSS px verified four topic anchors unobscured by the header, keyboard disclosure, route navigation, eight relevant pages at five widths without horizontal overflow or page errors; no-JavaScript disclosure and route link also passed. Reviewed FAQ collapsed/expanded and responsible-travel screenshots at phone and desktop widths. Initial smoke count matched both HTML and the serialized React payload; scoped to the actual strong tag and reran successfully. No new assets/dependencies, deployment, live enquiries, indexing, billing or domain changes. Next: performance and accessibility audit of representative pages and highest-impact reversible fixes, then continue image and factual consistency review.

## 2026-12-31 — Responsive image delivery and accessibility (01:00 Nepal)

Audited nine representative pages (home, comparison, Everest guide, FAQ, prefilled enquiry, packing, Annapurna destination, arrival and season/permit guides) at 390 CSS px / DPR 2 and 1440 CSS px / DPR 1 in standalone Chromium against the local production build. Fresh browser contexts, reduced motion, unthrottled localhost, sampled 800 ms after load; axe-core WCAG 2/2.1 A/AA and 2.2 AA tags, PerformanceObserver LCP and layout shift, resource transfer sizes, overflow and page errors. Baseline: zero automated violations, zero observed CLS, 128–740 ms sampled LCP. Photo-background contrast and a generic labelled div required manual review. These are single local lab observations, not real-user metrics, Lighthouse scores, network-throttled benchmarks or WCAG certification.

Added responsive candidates for common card and capped hero widths; refined sizes for actual route, destination and two/three-card sample layouts. Desktop home hero now selects 1440 instead of 1920 px, three 385 px featured photos select 400 instead of 640 px; retained 640 px sample images at 629 px width after detecting a possible under-sized intermediate candidate. Mobile hero selects 750 instead of 828 px; the full-width Chitwan tile now chooses 750 instead of the blurry 384 px candidate, intentionally increasing its transfer. The 1440 px homepage image transfer sample dropped from 383006 to 288028 bytes (~25%); 390 px increased from 291950 to 312500 bytes due to correcting the wide tile. Observed homepage LCP 680 to 440 ms (390) and 740 to 336 ms (1440), timing varies with local cache/CPU; no promise of field improvement. Retained eager/high priority on the hero and lazy loading elsewhere. Strengthened navy image scrim, limited hero paragraph width, increased small mobile section-link target to 44 px; keyboard skip now focuses main with sticky-header offset, and route content uses a valid named region. No new runtime dependencies, photos or brand changes.

TypeScript and Webpack production build passed (59 generation steps); all 53 HTML routes passed production smoke including native skip target, optimized responsive candidates, route landmark, noindex, empty sitemap, unknown-slug 404 and local-only enquiry tests. The same eighteen axe page/viewport observations passed after the fixes (no automated violations, CLS 0, no overflow/errors; LCP 100–596 ms); rechecked both home viewports after final sample-card sizes correction, no automated violations or layout shifts. Reviewed phone and desktop hero screenshots; text over imagery is visually readable, still requires manual contrast/assistive technology and real-device assessment. Chromium at 320, 390, 768, 1024 and 1440 CSS px verified keyboard skip focus and first content link, sample filtering, real route selection/landmark and navigation; JavaScript-disabled discovery links worked. No staging deployment, domain, indexing, live enquiries or billing changes. Next: replace remaining illustrative discovery photos with geographically accurate, rights-cleared photography where useful, record captions/credits and audit editorial text and image labels; operator/commercial/legal and release gates remain open.

## 2026-12-31 — Authentic regional discovery photography (03:00 Nepal)

Replaced all five Nepal destination discovery tiles, cards and detail mastheads with geographically specific documentary photography, distinct from the approved people-led AI concept hero and remaining sample journey imagery. Existing credited Namche Bazaar and Annapurna Base Camp photos are reused for Everest and Annapurna; new Boudhanath stupa (Deepacee), Phewa Lake boats (Innertruth108), and Chitwan rhinoceros (Gerd Eichmann) photographs came from their original Wikimedia Commons file pages and are CC BY-SA 4.0, with derivative image files under the same license. Reviewed source descriptions, creator, own-work attribution and license; downloaded originals and visually checked candidate photos. The three 1100 px WebP assets total 218054 bytes. New typed photo-credit component renders caption, source, license and resize/display-crop disclosure adjacent to each photo and outside primary navigation links; full records at public/images/regions/ATTRIBUTION.md. No claims of AweEscapes guests, staff, itineraries, wildlife sightings or operating services. Clarified regional heading to include non-mountain places, retained preview notice and owner review requirement, no brand palette or architecture change.

TypeScript and Webpack production build passed (59 steps). All 53 HTML routes passed smoke checks, including the five destination credits on home and hubs, three credits per destination detail, source/label, previous noindex/empty sitemap, linked routes and inquiry storage safeguards. Standalone Chromium at 320, 390, 768, 1024 and 1440 CSS px verified eight pages at each width (home, two destination hubs and five individual destinations): correct credited local images decoded, source/license links outside navigation, matching region masthead, keyboard Everest navigation, no overflow or page errors; with JavaScript disabled home credits and Pokhara link worked. Reviewed mobile and desktop regional tiles and Kathmandu masthead screenshots; proper focal crops and readable captions. No new runtime dependency, deployment, domain, indexing, billing or live enquiry changes. Next: targeted editorial content consistency (destination descriptions and planning links, credible geographic context and specific visitor choices); reserve final hero and other concept-image replacement for matched rights-cleared photos and owner review.

## 2026-12-31 — Place-specific trekking journey orientation (05:00 Nepal)

Replaced repeated sample destination prose with five source-backed regional orientation pages and a trek-centered Nepal hub. Kathmandu Valley is arrival/preparation/heritage, Pokhara is the Annapurna gateway/rest base, Annapurna compares Poon Hill and ABC, Everest explains Namche/Khumbu/base camp and variable Lukla access, and Chitwan is a distinct lowland wildlife chapter. Each destination has three specific points of interest, access and timing considerations, two native FAQ disclosures, relevant permit/access/packing or responsible-travel links, two purposeful related-place links, and visible source references with an actual review date. The Nepal hub adds an arrive/walk/unwind planning sequence, while keeping all five real trek guides ahead of illustrative sample experiences. Reviewed official NTB Kathmandu Valley, heritage walks, Pokhara, Annapurna, Everest, Chitwan and birdwatching sources; current Tara Air and CDC planning references reused. No fixed travel times, sighting promises, confirmed inventory or operating arrangements. Existing location photo credits, preview notice and approved style intact.

TypeScript and Webpack production build passed (59 generation steps); all 53 HTML pages passed smoke with ten destination-specific FAQs, three-stage Nepal hub, region-specific references and links, existing photo credits/noindex/empty sitemap/404/inquiry safeguards. Standalone Chromium verified six pages at 320, 390, 768, 1024 and 1440 CSS px (30 observations), keyboard opening/closing of FAQ, sticky-header-safe overview anchor, no overflow or page errors. A JavaScript-disabled Pokhara check confirmed native FAQ and route-specific access link. Reviewed four mobile/desktop orientation and hub screenshots. No new dependencies or imagery; no deployment, live enquiries, domain, billing or indexing changes. Next: run a sitewide SEO metadata and internal-link audit, improve weak editorial preview titles/descriptions and navigation while preserving all URLs and indexing safeguards, then identify remaining highest-impact launch gaps.

## 2026-12-31 — Full preview crawl, metadata and indexing safety (07:00 Nepal)

Reviewed Google Search Central title, snippet and crawlable-link guidance plus the pinned Next.js metadata and sitemap docs. Baseline crawl via normal initial-HTML anchors: 53 pages including the intentionally unlinked review placeholder, 52 reachable from home within two links, 2532 anchors, no broken internal paths/fragments or duplicate titles/descriptions/IDs found. The root title lacked its brand suffix compared with Open Graph; the audit initially treated equivalent origin and origin-slash URLs as different, corrected that normalization. Five route guide titles were 68–74 characters and two destination/sample descriptions were 182–250 characters. Lengths are editorial heuristics, not Google limits.

Centralized absolute branded titles and canonical/Open Graph URL generation; concise route titles, distinct destination and guide hub intents, clearer travel concept and preview metadata. General Travel guides page now leads with five direct practical trekking links (comparison, seasons/permits, arrival, packing and FAQ) ahead of older sample articles, with all existing URLs unchanged. The preview indexability gate is now fail-closed: environment flag alone cannot publish anything, because approvedIndexablePaths is empty and shared by page metadata and sitemap. Layout defaults to noindex. Only a separate authorized page-by-page launch review can populate this list; no actual indexability, domain or external deployment changes. Existing preview query-form canonical remains the base URL. Added repeatable scripts/audit-preview-seo.py (standard-library Python, read-only locally, no external fetch or form submission) and documentation.

TypeScript and Webpack production build passed (59 generation steps). A separate local build with the indexing flag deliberately set true still returned noindex on all 53 HTML pages, empty sitemap and no robots sitemap advertisement. Final ordinary build passed all 53 HTML smoke, linked routes, 404 and synthetic local inquiry tests. Repeatable crawl: 2538 anchors, 52 reachable within two clicks (30 one-click, 21 two-click plus home), 53 unique titles/descriptions/canonicals, title lengths 28–60 and description lengths 53–156, zero audit errors, all Open Graph title/description/URL pairs match, no missing internal fragments or empty link labels; noindex and sitemap safeguards verified including the prefilled form URL. Chromium at 320, 390, 768, 1024 and 1440 CSS px confirmed five essentials cards, keyboard link and correct title, no overflow/errors, no-JS packing link; reviewed phone and desktop screenshots. No runtime dependency, public ranking, or field performance claims. Morning progress sent before this pass. Next: improve authored social share previews with rights-cleared real route photography and explicit credit, then review remaining illustrative assets and operator-release gaps.

## 2026-12-31 — Credited social-link preview artwork (09:00 Nepal)

Created six original 1200 × 630 editorial share cards: one default documentary
Annapurna image and five individually matched trek guides. Used only locally
reviewed third-party route photographs; the layout is navy, white and yellow
with bold sans type, an accurate location caption and full visible creator,
source, license and resize/crop/composition disclosure. Namche is explicitly
the Everest approach, not base camp. The complete Manaslu derivative JPEG is
CC BY-SA 4.0; all original and derivative credits are recorded in the new
share attribution manifest. Cards identify the website as a preview, not a
booking or operating trip. Added optional offline Pillow generator, no site
runtime dependence or font files. Assets range from 108321 to 149595 bytes
(816731 bytes total); they are metadata-only, not extra page body imagery.
Visually reviewed all six cards in a half-size contact sheet, including
credit/license lines, and confirmed exact dimensions.

Central metadata now yields route-specific or default Open Graph image with
dimensions, JPEG type, attributed alt and matching Twitter large-image card.
Reviewed pinned Next.js 16.5.3 metadata docs. Extended read-only audit to
verify the expected image on every page, matching social titles/descriptions,
alt and card type, six actual local HTTP JPEGs, their dimensions and <= 200 KB
budget. TypeScript and Webpack build passed (59 generation steps); production
smoke passed all 53 pages, links, detail 404s and synthetic local enquiry
validation/storage/retries. Initial-HTML audit passed 53 pages, 2538 links,
52 home-reachable, all six share photos and zero errors; noindex and empty
sitemap preserved. Real social platform cropping and cache behavior have
not been tested on staging. No external promotional posts, deployment,
indexing, live enquiry delivery, billing or domain change. Next: review
remaining illustrative guide and discovery imagery and clarify unsupported
concept experiences, keeping route access and all release gates intact.

## 2026-12-31 — Documentary editorial imagery and concrete planning paths (11:00 Nepal)

Replaced generic concept photography on both guide hubs and the stories hub,
five Nepal planning articles and the slow-travel story with existing,
geographically accurate documentary photos. The selected imagery depicts
Annapurna, Poon Hill, Phewa Lake, the Shyala–Samagaun trail, Langtang, Namche
and Boudhanath; all sources, authors, original licenses and display-crop
disclosures remain visible next to each use, with source/license links
outside the main navigation link. No new assets or rights claims; the
underlying attribution manifests remain the source of truth. Two remaining
story/overseas illustrations are explicitly labeled on their cards and
details, not represented as verified places or operating experiences.
Card source sizes follow the two/three-column layout. The approved
photography-led hierarchy and mastheads are preserved.

Seven original editorial articles now connect readers directly to their
relevant route comparison, packing, access, permits, responsible-travel or
regional reference. Both older trek concept details distinguish the concept
from real route guides and give direct route links; replaced the
misleading "What's included" navigation with arrangements to confirm and
"ideas to discuss". No itinerary, availability, service or commercial claim
was invented; the existing route and staging architecture is unchanged.

TypeScript and Webpack production build passed (59 steps). All 53 HTML
pages passed smoke, including photo-credit counts, explicitly labeled
illustrations, article links, sample route links, unknown detail 404s and
synthetic local inquiries. Preview SEO crawl: 2581 links, 52 reachable
within two clicks, 53 unique canonicals/titles/descriptions, all six social
images, zero errors, noindex and empty sitemap preserved. Standalone
Chromium checked eight pages at 320, 390, 768, 1024 and 1440 CSS px (40
observations), correct local credited photos decoded, independent source
and license anchors, no horizontal overflow or page errors. JavaScript-
disabled route navigation worked. Reviewed guide index, Nepal hub, trek
choice and story screenshots at phone/desktop sizes. No deployment,
billing, indexing, domain, live enquiry or main merge. Next: replace
remaining Nepal sample experience and collection photography with accurately
captioned documentary assets, ensuring every shared card use has an adjacent
credit; retain clearly marked, unverified concepts and operator release gates.

## 2026-12-31 — Documentary journey discovery and collection photography (13:00 Nepal)

Replaced all eight Nepal sample journey image mappings and four experience
collection mastheads with location-specific documentary photography already
licensed and credited in the route and region manifests. Every current
experience card (including the dynamic homepage filters, destination
discovery, collections and related concepts), detail masthead and supporting
homepage tile now has its own caption, source, license and resize/display-crop
disclosure alongside the image, outside the navigation link. Updated
experience, destination and Nepal hubs, tailor-made and about mastheads,
and the homepage editorial feature (Phewa Lake, linking to the slow-travel
story). Credits describe actual places rather than implying a confirmed
workshop, trek itinerary, hosted trip or promised sighting; sample journey
details remain explicitly unconfirmed. Reused the already-reviewed photo
assets without new asset or licensing claims. The approved people-led hero
remains labeled AI-generated concept imagery; the overseas concept and
food story remain separately labeled illustrations pending suitable
documentary replacements. All existing routes and visual hierarchy intact.

TypeScript and Webpack production build passed (59 generation steps).
Production smoke passed 53 HTML pages, with specific per-page photo credit
counts, link navigation, 404s and synthetic local enquiry validation and
storage. Initial-HTML SEO crawl passed 53 pages, 2721 links, 52 reachable
within two clicks, six social images and zero errors; noindex and empty sitemap
remain. Chromium validated 23 affected routes at 320, 390, 768, 1024 and
1440 CSS px (115 observations), every local photo decoded and matched its
credit, separate source and license links, no nested links or horizontal
overflow or page errors. Ten filter transitions, keyboard activation and
no-JavaScript journey navigation passed. Visually reviewed phone/desktop
homepage, Annapurna concept and culture collection screenshots. No runtime
dependencies, deployment, indexing, domain, live enquiry or billing changes.
Next: review the remaining people-led/food concept photo gaps with carefully
matched rights-cleared documentary sources and explicit context; keep the
owner-approved hero composition unless an authentic, suitable replacement
is established. Continue launch-readiness testing and practical trek content.

## 2026-12-31 — Human-scale trail documentation and food editorial (15:00 Nepal)

Reviewed original Wikimedia Commons photo pages and compared five actual
documentary photographs for accurate subject, visual quality, license and
appropriateness. Selected three own-work CC BY-SA 4.0 photographs: Gaurav
Dhwaj Khadka's dal bhat, Mohan K. Duwal's distant trekker overlooking
Langtang, and Dixyant's two distant trekkers on the Annapurna Base Camp
approach after snowfall in April 2017. Converted originals to local
WebP derivatives, dimensions 1100×825, 1350×894 and 960×1200 respectively,
214290 bytes total. No image content added or removed; visible credit,
source and license remain adjacent to each image. Attribution manifest
records original source, author, license, adaptation and context. The
Langtang photograph is an independent trekker, not a guest or employee;
the snow photo shows historic conditions rather than a current trail report.
Updated About and first-Nepal planning article, both food story surfaces,
and added snow context to the Annapurna Base Camp editorial route guide.
Expanded original food story with practical meal/inclusion and dietary
questions, respectful photography and relevant Kathmandu/travel links.
The food image depicts a real dish, not a specific restaurant or arranged
meal. The approved smiling-group hero remains a concept because the reviewed
real images did not match its composition and no suitable identifiable-person
permissions are established; added an adjacent, visible concept disclosure
at all widths. Overseas concepts remain labeled.

TypeScript and Webpack build passed (59 generation steps), all 53 HTML
pages passed smoke including exact editorial photo-credit checks and
synthetic local enquiry/404 checks. Preview SEO crawl passed all 53 pages,
2729 HTML links, six social images and zero errors; noindex and empty sitemap
preserved. Chromium checked seven affected routes across five widths from
320 to 1440 CSS px (35 observations). Each photo decoded and matched its
credit and linked license; no overflow or page errors, the adjacent hero
label was visible, and no-JS story navigation passed. Visually reviewed
mobile hero/Annapurna snow and desktop food/trekker screenshots. No runtime
dependency or live deployment, indexing, billing, domain or enquiry changes.
Next: improve route comparison and trip planning interaction, with a
lightweight shareable/printable shortlist or journey summary that is
usable without a live service and independently tested; preserve the
current filtered and no-JS paths. Final operator identity, real hero
photography, prices/itineraries, legally approved terms and live enquiry
delivery remain launch gates.

### 31 December 2026, 16:39 Kathmandu — owner-approved staging refresh

- Verified the existing temporary Hostinger site, then deployed the exact tested source `abc4a61dbc2c4213e8bde5763552e6fc9b35cbe5` as a clean source ZIP (3,123,997 bytes). Build `01a2cbb9-add5-70e9-959a-e1c6fca7ca62` completed using Node 24, npm, Next.js and `build:hostinger` (Webpack), including publication and app restart.
- Hosted smoke test verified all 53 HTML pages, canonical URLs, noindex, internal links, 404s, image optimization and disabled enquiries. Home, Everest route, empty sitemap and enquiry 503 were independently verified; opened and visually reviewed the updated homepage in a browser. Googlebot user agent requests returned 403, so full dedicated hosted crawler audit remains unverified. Full local SEO audit and five-width responsive verification passed in previous source iteration; hosted viewport sweep was not completed.
- No production changes, live enquiry delivery, search indexing, billing, DNS, Neved or other site changes. Continue development on the feature branch, with route comparison/shortlist remaining the next priority.

## 2026-12-31 — Shareable route shortlist and print comparison (17:00 Nepal)

The trekking collection now offers a client-side, temporary shortlist of up
to three of the five editorial route guides. A clear selection count,
pressed-state buttons, remove/clear actions and links back to the shortlist
make it usable while changing time or effort filters. Selection is not a
booking or saved account feature. Compact comparison cards reuse the
existing route facts, time allowances, effort, altitude landmarks, seasons
and route-specific caveats. On desktop they sit side by side; phones stack
them without sideways scrolling. The summary links to the existing route,
permit and access guidance rather than inventing new safety or itinerary
claims. A copyable URL contains only allowlisted route slugs; unknown,
duplicate and excess values are discarded, and unrelated URL parameters
are not propagated. Clipboard failure leaves a selectable text field.
No tracking, storage, personal data, external service, or network write
was added. A share URL canonicalizes to the base collection and remains
noindex. The initial HTML contains the shortlist target and all five route
links; with JavaScript disabled, the explanatory status remains visible.

TypeScript and Webpack build passed (59 generation steps), all 53 local
HTML pages passed smoke with new initial-HTML/shared URL assertions, and
the preview SEO crawl passed 2729 links, six share images, zero distinct
errors and empty sitemap. Chromium verified the selected state, keyboard
toggle, maximum, filter/no-results preservation, remove/clear, link
rehydration, allowlist sanitization and no overflow/page errors at 320,
390, 768, 1024 and 1440 CSS px. Clipboard success or visible fallback was
tested at phone/desktop, and an explicitly rejected clipboard write
produced actionable manual-copy guidance. Native print action and print
CSS were checked; a one-page A4 PDF contains the three chosen routes,
planning caveats and share link without navigation, unsaved route cards
or controls. Visually inspected the phone/desktop comparison and printed
page. No-JS navigation checked all five route-guide links; two selected-state
axe WCAG 2.x A/AA checks at 390 and 1440 reported zero violations.
No runtime dependencies, staging deployment, public indexing, live enquiry,
domain or billing changes. The prior 53-page staging release remains live.

Next: strengthen route-detail planning and mobile orientation with a
clear, source-backed way to compare daily ascent/overnight stages without
inventing precise itineraries or implying a confirmed commercial route;
use existing route-specific reference links and check what evidence
actually supports. Continue toward qualified operator, approved business/
legal details, final hero photography and production enquiry gates.

## December 31, 2026 — selected altitude landmarks and operator questions

Built on the tested three-route shortlist branch without changing the public
release or DNS. All five actual trek guides now have an initial-HTML,
mobile-friendly altitude orientation section, with a common 0–6,000 m scale,
explicit values/landmark kinds, original planning copy and direct source links.
The bars are independent place elevations, not a connected profile, fixed
itinerary, daily gains, sleeping elevations, measured distances, or safety
assessment. Added a distinct question for each route about itinerary pacing,
overnight elevations, weather and descent arrangements. The Manaslu section
discloses the differing NTB pass figures (5,160 m in the newer overview and
5,106 m in the older publication). Existing editorial labels and launch guard
remain intact.

References reviewed: NTB trekking overview; NTB rural tourism reference p.165;
NTNC Annapurna Conservation Area annual report 2024–25, route profile PDF p.103
(intermediate points approximate); NTB Natural Treasures of Nepal p.29 and
p.59; NTB Everest region, Tengboche and mountain safety pages; NTNC 2012
annual report Manaslu PDF p.15. Linked on relevant pages, no copied maps or
commercial itineraries. Reference elevations are approximate, not proof of
current route conditions, village amenities, or medical service availability.

Typecheck and Webpack build (59/59 generation), 53 HTML smoke pages, 2750
internal anchors, six social cards and zero distinct SEO errors passed.
Chromium checked all five routes at 320/390/768/1024/1440 widths, keyboard
anchor navigation, point counts, content/source visibility, overflow and
page errors; all five also worked without JavaScript. Two Everest-page axe
checks (390/1440, WCAG A/AA) found zero violations. Visually reviewed the
panel at those two widths. No additional runtime dependencies, public
indexing, inquiry delivery, booking, DNS or staging changes. Public-domain
deployment from the preceding release succeeded, but external DNS still
needs owner access and HTTPS verification; do not auto-deploy development
changes to either hosting target.

Next: use verified operator details to plan explicit enquiry readiness and
real commercial itinerary/availability fields; while blocked, prioritize
portable, accessible planning resources and navigation rather than fake
prices, dates, reviews or services.

## December 31, 2026 — printable itinerary and quote worksheet

Added the original two-sheet planning aid at /guides/trek-quote-worksheet:
four headline fields, six blank reusable daily stage boxes, six operator
questions on provider, route, permits, inclusions, itemized price and
emergency/change terms. The itinerary sheet can be reprinted for a longer
route. It is explicitly a record of the provider's proposal, not a planned
ascent, a quote, safety determination or confirmed service. A small client
print action has a plain browser-print fallback; there are no digital
input fields, accounts, personal-data collection or saved entries. Links
from both guide indexes, the arrival and permitting pages and all five
route guides integrate this resource within the original trekking-first
navigation and preserve the approved design.

The initial smoke correctly caught a missing preview notice; added that
label and rebuilt. Final typecheck and Webpack build (60/60 generation),
54 HTML pages, 2798 links, six share cards and zero distinct SEO errors
passed. Chromium checks at 320/390/768/1024/1440 verified no overflow,
six stage boxes, zero inputs and keyboard print action; no-JS content and
navigation checked. Two axe WCAG A/AA checks at 390 and 1440 returned zero
violations; reviewed corresponding screen captures. Chromium's actual
printed PDF was exactly two A4 portrait pages and both rendered sheets
were visually inspected, with clear writing lines and no clipped content
or extraneous site chrome. Added assertions to the local smoke and SEO
audit. No runtime dependencies, booking, indexing, inquiry or hosting
changes; the public domain still awaits DNS access and HTTPS validation.

Next: continue focused on independent launch readiness; verify practical
content links against real operating information when available, and
improve discoverability and mobile readability without adding unsupported
commercial details. No change to live staging or public deployment.

## January 1, 2027 — route-to-route comparison links

The five route guides now each have two original, deliberately contrasting
alternative-trail cards, with the route's existing verified orientation
facts (time allowance, effort, altitude landmark) and specific differences
in terrain goals, access, permit logistics or broad time commitment.
They do not make personalised safety or fitness recommendations or claim
bookable inventory. Two distinct accessible links let readers open the
individual guide or preselect the current and alternate route in the
existing shareable comparison experience. All other route links remain
available and the "Is this trek for you?" section links directly to the
alternatives. No new client state or data collection; query parameters
contain only the existing route slugs and canonical remains unfiltered.

Used the approved trekking-first layout, navy and coral design system.
Typecheck and final Webpack build (60/60 generation), 54 HTML smoke pages,
2823 internal anchors, six social cards and zero distinct SEO audit errors.
All five pages checked across 320/390/768/1024/1440, including anchor
clearance below the sticky header and 44px action height, plus ten actual
keyboard-activated route-pair navigations that selected the correct pair.
No-JS fallback preserved all five plain route-guide links and the explicit
selection limitation; all five origins tested. Initial axe check found
a visible/accessibility label mismatch on the pair action; corrected the
accessible name to include its visible label. Final axe A/AA checks on
Manaslu at 390 and 1440 were zero; both visual layouts inspected.
No runtime dependencies, deployment, indexing, enquiry or DNS changes.
Next: continued launch readiness, including a verified/licensed hero
photo alternative for consideration if a suitable original-source asset
is available; maintain concept disclosure until actual asset approval and
do not invent operator/service details.

## January 1, 2027 — documentary homepage hero candidate

For review under the trekking-first, people-led photographic direction,
the development homepage now uses Agnes Kwong's credited Wikimedia Commons
photograph, *Trekkers in the Everest region* (22 October 2014, CC BY-SA 4.0),
showing two trekkers from behind in a Himalayan landscape. Source and
license were verified on the author's file page. The image has not been
manipulated except resize, WebP compression, metadata removal and responsive
CSS cropping; the 1440 × 960 derivative is 229,134 bytes and retains the
original license. Source, credit, licence and date are visible adjacent to
the hero, with explicit historic documentary/non-operator disclosure. The
old AI-generated concepts remain preserved where used and labelled. Final
brand/photo approval and any necessary subject rights review are still
required: the original does not establish model releases.

Kept the approved navy/coral/yellow styling and two discovery actions;
adapted crop and gradient for the actual photo rather than placing text on
busy snow. Mobile prioritizes title, visible trekkers and two large actions.
The final desktop crop improves subject visibility above the discovery bar.
Typecheck and Webpack build passed (60/60 generation), all 54 HTML smoke pages,
2,825 links, six social images and zero distinct preview SEO errors. Chromium
320/390/768/1024/1440 checked loaded responsive hero, no horizontal overflow,
heading clear of controls, 44px actions and keyboard navigation to trekking;
credit and ordinary link also work without JS. Axe A/AA checks at 390/1440
returned zero violations. At 1× local viewport, the chosen image responses
were approximately 43 KB at 320/390, 71 KB at 768, 138 KB at 1024 and 159 KB
at 1440 (encoded response bytes, not field performance). Inspected mobile,
tablet and desktop screenshots. No runtime dependency, hosted deployment,
DNS, enquiry or indexing changes. Next: launch-critical UX and verified
operator-facing planning details; prepare accurate morning progress.

## January 1, 2027 — resilient local enquiry retries

Worked on the launch-critical enquiry path without enabling real collection.
The local-only handler now validates UUIDv4 format, data types and field limits
on the server. It writes a mode-0600 temporary file, flushes it, and publishes
the complete file atomically with a no-overwrite hard link. Concurrent retries
cannot read an incomplete final JSON file or replace the first saved version.
An identical retry returns the same reference; different data with the same
reference gets a specific conflict response without replacing the original.
Temporary files are removed after completed requests; a failed read/write
returns an explicit unconfirmed-save error. This is still a local filesystem
prototype, not a production database, queue, backup or delivery service.

The planning form keeps the entered values if the network response is lost,
and retries with the same reference. A changed-version conflict explains that
an earlier test was saved and the edits were not, and offers an explicit
choice to prepare a separate local enquiry (no automatic duplicate). Focus
returns to the save action and moves to the confirmation on successful save.
Only the matching 201 receipt is treated as success. All hosted and no-JS
form controls remain disabled.

Final typecheck and Webpack production build passed (60/60 generation).
All 54 HTML smoke pages, 2,825 links, six social previews and zero distinct
technical SEO errors passed. Expanded smoke verified malformed UUID,
non-string and excessive-length field rejection, eight simultaneous
identical submissions returning one reference, two simultaneous changed
submissions yielding exactly one save and one conflict, owner-only file
permissions, unreadable target handling and temporary file cleanup.
The optional repeatable `scripts/check-inquiry-browser.cjs` uses only
synthetic data against the two local servers (see script header). Chromium
at 320/390/768/1024/1440 verified an actual saved response deliberately
lost in transit, retry, preserved data, conflict with explicit separate
save at 320/390/1440, keyboard focus, receipt and no overflow. Axe A/AA
conflict checks at 320/390/1440 had zero reported violations; visually
reviewed mobile and desktop conflict screenshots. Hosted-mode controls
and API 503, and no-JS disabled controls, verified locally. No real
enquiry or notification was sent.

Separate pre-change homepage baseline on unthrottled localhost Chromium
with a fresh browser context at 390 × 844, DPR 1: initial transfer including
observed prefetches ~352 KB (164 KB scripts incl. headers; 161 KB encoded
script bodies); LCP observer last entry 808 ms; no observed layout shift.
At 1440 × 900 ~681 KB, 161 KB encoded scripts, LCP 484 ms, no observed
shift. These are single local observations, not representative field or
mobile-network measurements.

No production/staging deployment, DNS, indexing, asset or runtime-dependency
changes. Remaining gates: verified public domain/HTTPS, operator/asset/legal
approval, production enquiry storage, privacy, delivery and monitoring,
real-device/screen reader and field performance evidence.

## 2027-01-01 — Trek discovery by route character

Within the approved December 18 design and December 30 trekking-first
direction, add a route-character filter alongside time and effort: forest
and mountain views, villages and valleys, iconic base camps, remote high
passes. The labels summarize existing sourced route editorial descriptions;
they are non-exclusive browsing categories, not medical or fitness advice,
trail conditions, safe duration, or commercial inventory. Initial HTML
includes all five cards and labeled interest tags; filters remain visibly
disabled before hydration/without JavaScript. Combined filters can be reset
together without clearing the existing three-route shortlist. Empty results
explicitly warn against shortening a trek to fit a calendar.

Typecheck and Webpack build passed, 60/60 generation. Local production-mode
smoke passed 54 HTML pages including inquiry validation/storage/retries;
SEO crawl passed 2,825 links, six social images, zero distinct errors.
Repeatable optional local Chromium check in scripts/check-route-interest-browser.cjs
passed 320/390/768/1024/1440px combined filtering, empty-state reset,
retained hidden shortlist, native keyboard operation and no overflow.
Axe A/AA at 390 and 1440px found no violations; no-JS test verifies all
five guide links and tags and disabled selection. Initially the no-JS test
matched six elements by substring (the filter option plus five lists);
narrowed to an exact named list selector and reran successfully.
Reviewed 390/1440 screenshots of filters with shortlist, no visual issue.
No runtime dependencies or hosting, DNS, indexability, inquiry or live
commercial changes. Real-device and assistive technology testing and
operator/asset/production approvals remain necessary.

## 2027-01-01 — Explore route characters directly from trek guides

Build on approved December 18 design/December 30 trekking-first direction
and the previous route interest filter. Every route guide now links its
existing editorial interests to the discovery page with the chosen filter
preselected. Links are original, visible in initial HTML, keyboard and
touch accessible, and share the same established route-character labels.
Known interest values only are accepted; unknown and prototype-key
values fall back to all routes. No personal data or route safety assessment
is added. The existing three-route shortlist still works independently;
without JavaScript the discovery page shows all five routes and disables
the filter controls. No canonical, sitemap, indexability, live inquiry or
commercial change.

Typecheck and Webpack production build passed (60/60 generation). Local
smoke passed all 54 HTML pages including synthetic inquiry validation and
storage/retry checks; SEO audit passed 2,834 HTML links, six social
images, zero distinct errors. Optional local browser regression in
scripts/check-route-interest-links.cjs passed five route-guide keyboard
navigation paths at 320/390/768/1024/1440, correct initial category and
matching result counts, reset to five routes, 44px targets and no
horizontal overflow. Invalid values including constructor/__proto__
fell back correctly, valid interest and independent shortlist retained,
axe A/AA zero reported violations at 390px, no-JS navigation retained five
plain guide links with disabled filter. Real-device, screen-reader and
field-performance checks remain open; this is a local development
iteration only, not a hosting, DNS, or launch change.

## 2027-01-01 — Ace the Himalaya benchmark and attribution simplification
Owner requested cleaner photo presentation and direct benchmark improvements. See docs/ACE-HIMALAYA-BENCHMARK-2027-01-01.md for observed gaps and release boundary. Replaced long attribution copy with per-image compact credit links, added complete dedicated credit index and footer link, region filter and route-level quote checklist/FAQs. Existing photos and social card licensing records retained. No invented availability, prices, operating facts, reviews, or copied text. Public deployment requires confirmed target and tested archive; no changes to DNS, indexability or live enquiry flag.

Validation: typecheck and production Webpack 61/61 generation passed, smoke 55 HTML pages, SEO audit 2,834 HTML links, six share images and zero distinct errors. Chromium keyboard and region/shortlist, exact credit anchor, FAQs and quote checklist tested at 320, 390, 768, 1024 and 1440 CSS px; no-JS FAQ/credit links for all five routes, no reported axe A/AA violations on EBC detail at 390/1440. Real devices and commercial sign-off remain outstanding.

## 2027-01-01 — Day trips around Kathmandu and Pokhara
Owner requested day trips for short-stay guests, especially Nagarjun/Jamacho. Added /day-trips and six detail pages, primary navigation/footer, homepage discovery, destination and trekking collection cross-links, day-trip planning form context. The public park is controlled protected-area access, not an invitation to enter military facilities. Used official tourism and park sources on each route; no fixed dates, timings, commercial inclusions or rates. All six new location photographs are real documentary Wikimedia Commons CC BY-SA images, 1100×733 WebP, individual credits and adaptations on the existing photo credit page. Mobile enhancements: 44px+ tap targets on new trip controls, native same-page city links, no hover-only information, bottom quick actions and safe-area padding on day trip details, responsive grids. Keep existing Next.js/Node.js stack rather than introduce unnecessary API servers, Redis, sockets or service-worker caching before genuine transactional requirements. No live contact delivery or indexing changes.

Validation: typecheck, Webpack generation 68/68, smoke 62 HTML pages, 3,401 internal links, six static social images, zero distinct SEO errors; title and description ranges 28–60 and 53–165 chars. All six photos 1100×733. Browser tested home → day collection → city → Jamacho → prefilled planning across 320/390/768/1024/1440 CSS px, no overflow, thumb action sizes, keyboard, 390/1440 axe zero; no-JS city links and exact credit links for all six; mobile and desktop screenshots reviewed. No runtime dependencies added.

## 2027-01-01 — Trek guide touch navigation

Extend the approved mobile-first city/day-trip approach to all five long-form trek guides. Eight section links become a plainly labeled two-column touch grid on phones, retain native anchors without JavaScript, and have 44px minimum widths and 48px mobile heights. A fixed two-action dock offers immediate comparison and route-prefilled planning on comfortably tall phone viewports; it is hidden for short viewports and print, with bottom scroll clearance and safe-area padding. Desktop side panels, content, source credits, route comparisons and existing noindex / disabled hosted-enquiry boundary are unchanged. No additional runtime libraries or backend data collection.

Validation: typecheck and production Webpack build passed (68/68 generation); local smoke verified 62 HTML pages and synthetic-only enquiry validation/storage/retry. SEO audit verified 3,411 HTML links and all six social images, zero distinct errors. Local Chromium tested all five routes at 320/390/768/1024/1440 CSS pixels: eight valid anchor targets, 44px+ touch targets, no horizontal overflow, touch comparison, keyboard altitude jumps, and correct editable planning prefills; dock removed when leaving the route, hidden at 667×375, and native no-JS comparison and planning paths passed for all five. Axe A/AA produced no violations on Everest at 390/1440; screenshots visually checked. Optional regression script scripts/check-trek-mobile-browser.cjs. Initial npm cache access and OS Chromium dependency were unavailable; a writable temporary cache and optional local browser supplied valid testing without changing dependencies. No public/staging deploy, DNS, indexing, actual enquiries or payment changes. Field, real-device, screen-reader and operational checks remain open.

## 2027-01-01 — Protected park visitor requirements, verified and surfaced

The park's own [admission schedule](https://snnp.gov.np/pages/fees/) explicitly requires a nature guide for SAARC and other international visitors; current listed admission is NPR 100 for Nepali citizens, NPR 600 for SAARC visitors and NPR 1,000 for other international visitors, per person/day/entry. The official [contact page](https://snnp.gov.np/pages/contact/) provides office phone numbers for both Nagarjun and Sundarijal sectors. Both trail guides now show the rule on discovery cards and above the route outline, link to the detailed park fee breakdown and the park office, and preserve the rule in the prefilling plan's context. These are government admission charges, not an AweEscapes tour rate. Actual guide arrangements, hours, route access and guide cost remain to confirm. No restricted-facility access, operating promises or package pricing changes. Only the two park routes display these notices. Short landscape phone view hides the fixed toolbar, keeping the inline planning link accessible.

Validation: production Webpack 68/68, TypeScript, 62 local HTML pages and synthetic enquiry validation/storage/retries passed; SEO audit 3,423 HTML links, six share images, zero distinct errors. Browser regression passed 320/390/768/1024/1440 widths including both park fee panels, correct two-card notices, keyboard anchor and planning navigation, phone links, no horizontal overflow, 44px+ actions and prefill guide context; native no-JS rules and photo credit paths on six guides; short landscape 667×375 action fallback. Jamacho screenshots at 390/1440 reviewed; axe A/AA zero reported violations on both. No runtime dependencies, production/staging deployment, DNS, indexing, actual enquiry or payment changes.

## 2027-01-01 — Approved editorial indexing and SEO content
Owner approved public search indexing and the audit improvements. Production-only allowlist covers 29 substantive editorial pages. Noindex remains on sample packages, outbound, review placeholder, contact and planning forms. Both an exact public origin and explicit flag are required; staging remains fail-closed even if its flag is incorrectly set. Sitemap contains precisely the reviewed canonical URLs and robots.txt advertises it only in production. Added original short-trek comparison linking six day trips and three multi-day routes, direct references and planning cautions; strengthened homepage H1 and internal links. No invented inventory, prices, reviews, operating credentials, live enquiry delivery or booking features. Further search content, operational evidence and performance improvements remain ongoing.
Validation: production Webpack (69 generated steps), 63 HTML routes and 3,500 links, six social images, 29 sitemap entries and exactly 34 excluded routes with zero SEO audit errors. Full local production-mode hosted smoke passed, including form disabled and image optimization. A separate intentionally misconfigured staging build (true flag on staging canonical origin) yielded all 63 noindex with empty sitemap and zero audit errors. Existing park guidance and mobile navigation improvements are included. Public release verification is separate.

## 2027-01-01 — Solo and small-group trek planning
Added a source-reviewed, original guide comparing three guided travel arrangements, route-specific permit cautions, rooming, group pace, price questions and emergency planning. Linked from both guide hubs, beginner guide and FAQ, and added that reviewed canonical path to the production editorial allowlist. No claim of group departures, matching, prices, availability, actual guide or enquiry operation. Corrected stale SEO documentation about the noindex list. Build and full local hosted smoke: 64 pages, 3,551 links, six original share images, 30 indexable paths, 34 excluded, zero SEO errors. Staging-origin build with indexing flag true deliberately yielded all 64 noindex and empty sitemap; zero audit errors. Local browser checks at 320, 390, 768, 1024 and 1440 px, guide navigation, 3 comparison cards and 5 questions, no overflow or page errors; axe WCAG A/AA zero on 390/1440; no-JS link navigation passed. Google Search Console domain verified, sitemap accepted with earlier 29 discovered, homepage live test eligible and priority crawl requested; indexing itself not yet confirmed.

## 2027-01-01 — Seven calendar days in Nepal: realistic trek planning

- Added /guides/one-week-nepal-trekking, an original editorial guide for a full one-week holiday rather than seven walking days. It compares two worked calendar allocations (Kathmandu base and a Pokhara foothill week) with a separate multi-day trek planning window; route-stage details, permission, actual transport and acclimatization remain operator-confirmed. Links from the Nepal guide hub, global guide index, beginner guide and FAQ. No sold packages or service, prices, timing guarantees, weather promises or contact claims.
- Reference review: Nepal Tourism Board hiking near Kathmandu/Pokhara, trekking routes and revised TIMS requirements; UK Nepal travel advice on travel disruption and CDC high-altitude guidance. Existing Poon Hill, Langtang, ABC, EBC and Manaslu route records contextualize duration; no attempt to compress high-altitude ascents.
- Added reviewed canonical path to production-only editorial allowlist (31 eligible; 34 excluded). Production webpack build passed; local hosted-mode full smoke 65 pages, 404s, canonical/index policy, optimized images and disabled enquiry API; SEO crawl 65 pages/3,611 HTML links/6 share images, zero errors. Same true-flag staging-origin build: all 65 noindex, empty sitemap, zero errors. No Search Console resubmission required.
- Browser QA: 320, 390, 768, 1024 and 1440px, no horizontal overflow, three plan cards, five date checks, anchor navigation and no page errors. WCAG A/AA axe checks zero violations at 390 and 1440px; no-JavaScript route link passed. Mobile screenshot visually reviewed. Not a substitute for physical device or field performance testing.

## 2027-01-01 — Quote and cost clarity

- Improved the existing printable trek quote worksheet rather than adding a duplicative thin guide. Added screen-only comparison of two written per-person quotes in a single chosen currency, with explicit known excluded transport/accommodation, trail/permit, equipment/insurance and other costs. Unknown or invalid amounts remain incomplete, zero is explicitly only for confirmed included/not-applicable costs, and comparison appears only when all ten amounts are valid. No exchange conversion, provider prices, personal data, form submission, network writes, storage or booking claims.
- Linked the calculator from the worksheet header, solo/group guide and FAQ. Official NTB permit/park fees and UK travel safety/insurance references; no rates or insurance guarantees. Preserve original blank two-page field sheet and no-JS print fallback.
- Tested five viewport widths 320–1440px, no overflow and no page errors, integer-cent arithmetic with synthetic entries (including difference, incomplete and invalid amounts, explicit zero, currency switch reset, both clear, and no network writes), WCAG A/AA axe zero at 390/1440, mobile screenshot reviewed; no-JS disables input with visible fallback. Printed PDF exactly two A4 pages, quote calculator excluded.
- Production webpack and 65-route hosted-mode smoke passed, 31 reviewed sitemap URLs and 34 excluded, 3,616 HTML links and six share cards audited with zero errors. Separate staging-origin true-flag build all 65 noindex, empty sitemap and zero errors. No commercial or indexing scope expansion.

## 2027-01-02 — Reduce mobile transfer and preserve navigation

- Measured the prior and revised production builds with fresh Chromium contexts at DPR 1, network idle plus 1.8 seconds, on localhost, using Resource Timing transfer bytes (headers and compression included; not field Core Web Vitals). Kept the same photography, copy, routes and editorial indexing policy. Split the server-rendered hero and navigation data from client-only filters; passed the card fields the filter needs instead of loading the entire itinerary catalogue. Isolated compact photo-credit link generation. Turned off speculative link prefetch on the home/header/footer and the route-guide Next links while preserving ordinary client and no-JS navigation. Filter controls remain disabled until hydration, with an always-visible browse-all link.
- At 390px, homepage initial observed transfer 350,456 → 311,945 bytes (11.0% lower), JS 171,138 → 150,010 bytes (12.3% lower), background RSC requests 6 → 0. At 1440px homepage transfer 603,234 → 562,837 bytes (6.7% lower); 8 → 0 RSC requests. At 390px Everest route page total 259,164 → 235,856 bytes (9.0% lower), JS 171,618 → 159,908 bytes, RSC 9 → 4. Image transfer on home unchanged. Actual mobile data performance and field LCP/INP/CLS still require measurement. Repeatable local scripts: scripts/measure-initial-transfer.cjs and scripts/check-home-navigation-browser.cjs.
- Verified 320/390/768/1024/1440 widths, all filters, mobile menu/keyboard Escape/focus, desktop navigation, no horizontal overflow or page errors, no-JS filter fallback and native menu/navigation. Automated homepage axe WCAG A/AA zero at 390/1440; mobile screenshot reviewed. Production build and full 65-page hosted-mode smoke passed, 31 editorial URLs and 34 excluded; SEO crawl 3,617 links, six share images, zero errors. No changes to actual services, enquiry, payment, DNS or indexing scope.

- Separate staging-origin build with true flag: all 65 noindex, empty sitemap, zero SEO crawl errors.

## 2027-01-02 — Packing checklist for low-connectivity travel

- Extended the existing packing checklist with a local, downloadable plain-text copy of all 19 labelled items, item detail, current tick marks, safety note and reference links. No account, personal details, server request, browser storage or network write. All items remain readable before scripts execute; controls are disabled until hydration with a visible browser-print fallback. Added per-group progress and 44px+ touch labels/actions. Updated the preview privacy notice and page metadata; no new pages or indexing policy changes.
- Five widths (320/390/768/1024/1440), real downloaded filename and file content with two synthetic ticks and 17 unticked items, group counts, reset, reload, no network writes or localStorage, no overflow/page errors. Axe A/AA zero 390/1440 and mobile screenshot reviewed; no-JS full checklist and disabled interactive controls passed. The final print CSS produced two A4 pages both with and without JavaScript; reviewed each marked-up print page, all references retained. No new runtime dependency or external data collection.
- Production webpack build and full hosted-mode 65-page smoke, exact 31 reviewed URLs and 34 excluded; 3,617 links and six share cards audited, zero errors. Staging-origin true-flag build and crawl before the final print-only padding correction: all 65 noindex and empty sitemap, zero errors. No changes to operational enquiries, pricing, payment, domain, DNS or Google submission.

## 2027-01-02 05:00 Nepal — practical hosted planning journey
- Starting from c55510a, updated the existing noindex planning page so trek and day-trip visitors can actually use four context-relevant next steps before any commercial booking opens. Trekkers get route suitability, permits, packing/offline download and the quote comparator; day visitors get outline, access, preparation and nearby alternatives. Existing route selection and generic/local test contexts are retained.
- Hosted enquiry fields remain disabled and are now behind a keyboard-accessible native disclosure. The local test form remains expanded and retains its prior functionality; no API, data collection, booking, new operating claim, index policy or route changes. Updated trek CTA copy and preview privacy notice to distinguish public editorial content from the disabled enquiry prototype, including browser-local quote handling.
- Production and staging-origin webpack builds passed. Production smoke: all 65 pages, 31 editorial indexable/34 excluded, 3,621 internal links, six share assets, zero distinct errors. Staging-origin true-flag smoke: all 65 noindex and empty sitemap, 3,621 links, zero errors. New check-planning-hub-browser.cjs passed at 320/390/768/1024/1440 with native disclosure, still-disabled controls, route-specific links, actual quote navigation, no overflow, errors or mutations; axe WCAG A/AA zero findings at 390 and 1440. Both screenshots reviewed. No-JS day-trip and generic planning path passed.
- Existing public homepage HTTPS 200 index/follow, sitemap 31 and planning page noindex verified before publication. Hosting connector reauthentication required; these changes are tested source only until deployment is possible. No claim of public release.

## 2027-01-02 07:00 Nepal — guide discovery by planning stage
- Refactored the two existing guide hubs into a shared server-rendered three-stage planning sequence: choose your trail, prepare for the trail, and before you book. Ten compact resource links include direct access to the anonymous quote comparator and offline packing checklist. Existing guide URLs, homepage article anchors, photos and source credits are retained. Clear section jumps use ordinary HTML anchors, and resource links disable speculative prefetch; no client component or new dependency, no new business facts, no form or indexing scope changes.
- Both hubs passed keyboard jump visibility, touch target minimum 44px, all three section resource counts, actual quote link navigation, horizontal overflow and page error checks at 320/390/768/1024/1440px. Automated axe WCAG A/AA zero findings on both hubs at 390/1440; reviewed mobile and desktop full-page screenshots. No-JS stage navigation, packing checklist navigation and existing guide card anchor passed.
- Production and staging-origin webpack builds and full 65-page hosted smoke passed; 3,629 links and six share images, zero distinct SEO crawl errors. Production: 31 reviewed indexable and 34 excluded; staging true flag: all 65 excluded, empty sitemap. Hostinger authentication still unavailable; changes in source only, not published. Prior public sitemap independently confirmed 31 entries.

## 2027-01-02 09:00 Nepal — choose short outings by available time
- The existing day-trip index now has a descriptive H1, and a compact server-rendered quick chooser: spare morning, flexible forest outing, or a full day in the hills. Six direct linked routes reuse the existing city, effort and time data. International park-guide requirements are flagged before the visitor opens either forest route; no new location, route, price, inclusion or fixed timetable is claimed. Existing city jumps, photo cards, sources and route planning links remain.
- Production webpack build and hosted smoke passed all 65 pages, 31 reviewed indexable and 34 excluded paths; SEO crawl 3,635 links and six share images, zero distinct errors. Staging-origin true-flag build and smoke also passed, all 65 noindex and empty sitemap.
- Browser QA at 320/390/768/1024/1440px: all six chooser links, 44px minimum targets, keyboard navigation to Sarangkot, city jumps, Jamacho route/access/fees, prefilled planner, no overflow, and landscape toolbar fallback. Automated axe WCAG A/AA zero findings on the collection and Jamacho at 390/1440px, screenshots reviewed. No-JS chooser and all six route outlines and source credits passed.
- Reconciled the operator release checklist with the approved public editorial-only indexing scope. Actual legal/operating details, safety and commercial terms remain unverified; hosted enquiries disabled. Public sitemap confirmed 31 paths. Hostinger connector requires reauthentication: this is a tested source change, not a public deployment.

## 2027-01-02 — 11:00 Nepal, full-site accessibility release gate

Added a repeatable production-browser accessibility sweep that follows all local
HTML route links from the homepage, separately seeds the intentional noindex
reviews placeholder, and checks each discovered page at 390 and 1440 CSS px.
The sweep checks HTTP 200, main H1, WCAG 2/2.1 A/AA axe violations, page-level
horizontal overflow, runtime errors, and exactly 65 distinct pages. A fresh
production build of parent 0365414 completed; all 130 page/viewport checks
reported zero violations, overflow, or page errors. Production smoke checks
covered all 65 pages and disabled hosted enquiries; the SEO crawl checked
3,635 internal links, six social assets, 31 approved indexable paths and 34
deliberately excluded paths with zero distinct errors. These are automated
local Chromium observations, not a claim of complete WCAG conformance; real
devices, assistive technology, keyboard workflows, and manual visual review
remain distinct acceptance checks. No public-facing code, indexing scope,
commercial functions, or operating claims changed. Corrected outdated top-level
documentation to distinguish public editorial indexing from staging noindex
and commercial launch restrictions. Live sitemap returned HTTP 200 with 31
URLs; Hostinger reauthentication is still pending, so prior tested improvement
commits await publication. This test-only release does not change the existing
live site.

## 2027-01-02 15:00 Nepal — trek insurance and rescue planning
- Benchmarked published trek preparation and insurance guidance from Nepal Hiking Team, Ace the Himalaya and Intrepid. The existing seasons and permits guide now answers the insurance question using Nepal Tourism Board, CDC and UK government travel-health references; no named insurer, policy endorsement, price, provider promise or medical assessment. The checklist separates medical/evacuation benefits from non-medical delays and planned helicopter travel, emphasizes the route's maximum elevation and side trips, and asks about authorization, costs, offline information and local emergency arrangements.
- Four accessible server-rendered advice cards and direct links from all five trek details, route finder, FAQ and both guide hubs; existing indexing allowlist and disabled enquiry behavior unchanged. No new route or dependency.
- Final production build and hosted smoke passed all 65 pages; SEO crawl checked 3,649 HTML links and six share assets, zero errors, 31 indexable and 34 excluded. Both guide hubs passed link navigation, target and keyboard checks at 320/390/768/1024/1440px; screenshots reviewed for the insurance section at 390 and 1440; no-JS guide jumps and packing navigation passed. The preceding build passed 130 automated A/AA and overflow/runtime checks; subsequent edits were a single added route-finder link and title, with final browser guide tests repeated. No claim of full accessibility conformance.
- Existing public sitemap verified 31 URLs; authenticated Hostinger connector still requires reconnection. This is tested source only and is not a claim of publication.

- Staging-origin true-flag build and hosted smoke passed all 65 excluded pages with an empty sitemap.

## 2027-01-02 17:00 Nepal — practical teahouse accommodation questions

- Benchmark: Intrepid's youth-focused Everest and Langtang travel notes answer accommodation and connectivity questions; Nepal Tourism Board accommodation and trekking guides support the general distinction between lodges/teahouses and camping. Added original editorial section to the existing arrival guide covering rooms and warmth, food and safe-water arrangements, bathrooms, charging/connectivity and separate costs. Four concrete questions help compare actual overnight arrangements. No claimed AweEscapes accommodation, meals, facilities, prices, or inventory.
- Added direct links from the five trek details, both planning hubs and the FAQ, with an in-page jump; reused the approved existing responsive card system. No new page, dependency, indexing list or commercial behavior.
- Production build and hosted smoke passed all 65 pages; SEO audit 3,661 links and six share assets, zero errors, 31 reviewed eligible/34 excluded. True-flag staging build and 65-page hosted smoke passed all noindex/empty sitemap and zero SEO errors. Both guide hubs passed keyboard jumps, link/anchor navigation and no overflow/page errors at 320/390/768/1024/1440; accommodation cards, references and no-JS navigation verified, automated axe A/AA zero at 390/1440, mobile and desktop section screenshots reviewed. Not a full accessibility certification.
- Public sitemap remains 31; the Hostinger connector still requires reauthentication. This tested branch iteration is not a public release.

## 2027-01-02 19:00 Nepal — guide and porter welfare
- Benchmarked the public Ace the Himalaya and Nepal Hiking Team porter policies; original editorial advice draws from the International Porter Protection Group and Nepal Tourism Board responsible-tourism guidance. Four clear questions about total luggage load, shelter and equipment, fair pay/insurance, and medical support for crew now appear on the existing responsible-travel page with links from the FAQ, quote worksheet and both guide hubs. No assumed employment policy, numeric load limit, prices, service or certification.
- Refined the responsive section after reviewing its initial screenshots: two-column desktop cards, single column mobile, spacing, readable links and adequate source-link touch targets. Final keyboard jump, section links, no-JS access, overflow and page-error checks passed at 320/390/768/1024/1440px; automated axe A/AA zero at 390 and 1440; final screenshots reviewed.
- Production and staging-origin true-flag builds and hosted smoke checks passed all 65 pages. Both SEO crawls found zero errors across 3,670 HTML links and six static social assets. Production 31 reviewed indexable and 34 excluded, staging all 65 excluded with empty sitemap. Regression checks include four new welfare cards and eleven trekking FAQs. No new page, indexing scope or enquiry behavior. Public sitemap remains 31; Hostinger connector reauthentication is still pending, and this branch improvement is not yet live.

## 2027-01-02 — first trek preparation guidance

Compared Ace the Himalaya, Nepal Hiking Team and Intrepid's public guidance on hiking preparation. Added an original four-part preparation section to the existing short-treks guide, with NHS and CDC primary references, a clear distinction between fitness and altitude acclimatization, and practical questions for route choice. Linked from both guide hubs, the five trek details and a new native FAQ. No fixed training prescription, fitness clearance, operator claim, new commercial route or indexing expansion.

Verified production build and 65 hosted route smoke checks; SEO crawl 3,683 links, six share assets, zero errors, 31 eligible and 34 excluded pages. Rebuilt staging with production flag and verified all 65 excluded, empty sitemap and zero crawl errors. Browser keyboard navigation, FAQ disclosure, links, no horizontal overflow, no page errors at five widths (320/390/768/1024/1440); axe A/AA zero recorded at 390/1440; reviewed actual mobile and desktop screenshots. No-JS guide navigation passed. Prior deployment remains recoverable from exact source archive.
