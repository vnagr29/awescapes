# AweEscapes SEO guidance

Source: [website plan](AWESCAPES_WEBSITE_PLAN.md), especially sections 3, 8, 9, 13, and 17. Updated: 2026-10-09. This document organizes the supplied plan; it is not a keyword study, crawl audit, or report of rankings.

## Latest owner direction — 2026-12-30

AweEscapes is an independent premium Nepal trekking and adventure brand for young Gen Z travelers. Prioritize trekking-first mobile discovery, original visuals and credible practical trip information. Keep the approved modern discovery palette/architecture; existing general holiday routes are secondary. [Trekking launch roadmap](docs/TREKKING-LAUNCH-ROADMAP.md) is the current priority and acceptance plan. Public discovery is limited to the owner-approved editorial allowlist on aweescapes.com; staging and unverified commercial content remain noindex, and hosted enquiry delivery remains disabled.

## Objective and page ownership

Connect useful traveler questions with destinations and verified experiences. Measure qualified inquiries and booking outcomes alongside search discovery. Proposed content clusters have not been validated for demand or competition; do not attach invented volume, difficulty, traffic, or ranking estimates.

| Visitor intent | Page owner | Planned route |
| --- | --- | --- |
| Evaluate a real trek | Route guide | /treks/[slug] |
| Explore sample journey ideas | Experience detail | /experiences/[slug] |
| Browse a type of available travel | Experience collection | /experiences/[collection-slug] |
| Understand a place | Destination | /destinations/nepal or /destinations/nepal/[slug] |
| Answer a planning question | Guide | /guides/[slug] and /guides/nepal |
| Read a personal or local perspective | Story | /stories/[slug] |
| Understand or contact the business | About / Contact | /about or /contact |

Maintain one purpose and canonical home per page. Reserve collection slugs to avoid collisions with experience details. Publish useful collections, not empty taxonomy pages. Stories and guides now have standalone detail routes, with the Nepal planning hub at /guides/nepal and five real trek guides under /treks. The guide index leads with the real preparation resources. No operating inventory is confirmed.

## Content priorities from the plan

Suggested hubs are Nepal travel planning, trekking, culture and local life, nature and wildlife, and individual destinations. Start with topics connected to verified offerings: planning a first Nepal trip, choosing a suitable trek, combining Kathmandu and Pokhara, accommodation expectations, packing, and seasonal tradeoffs.

Write original, specific content. Distinguish commercial experiences, destination orientation, practical guides, and narrative stories. Record author or owner, reviewer, authoritative sources where needed, and meaningful review dates. Verify health, permit, visa, fee, regulation, and other time-sensitive information before publishing. Do not update dates without substantive review.

Link experiences to their destinations, preparation guides, and suitable alternatives. Link guides to their parent hub, related guidance, and relevant experiences. Use descriptive anchors, crawlable links, breadcrumbs, and accessible pagination.

## Technical requirements

- Deliver essential headings, text, links, itineraries, and metadata in initial HTML.
- Provide a unique title, useful description, one clear H1, and logical heading order.
- Use stable canonicals with the real site origin and a consistent trailing-slash policy; the current implementation uses paths without trailing slashes.
- Return real 404 responses for unknown content and use intentional redirects when URLs change.
- Include only canonical, indexable, published pages in the XML sitemap.
- Exclude drafts, inquiry confirmations, and filter parameters from sitemaps and apply appropriate indexing rules.
- Allow crawlers to access pages whose noindex directives they need to read; robots blocking is not a replacement for noindex.
- Add only applicable structured data matching visible content: Organization, BreadcrumbList, Article, and supported business details.
- Never fabricate ratings or promise enhanced search results. FAQ markup is optional.

## Current preview safeguards

The metadata helper uses NEXT_PUBLIC_SITE_URL with a localhost fallback. The preview is fail-closed: NEXT_PUBLIC_INDEXABLE=true by itself cannot expose pages. The explicit approvedIndexablePaths list is sourced from src/data/indexable-paths.json and only applies to the exact authorized production origin with the flag enabled. The same list supplies page robots directives and sitemap URLs; the layout defaults to noindex. Staging remains noindex during development. Existing documentation records titles, descriptions, canonicals, Open Graph metadata, and breadcrumb structured data.

Keep the preview safeguards until content is approved and the real domain is configured. Review sitemap eligibility page by page before deliberately adding approved canonical paths or enabling the flag. Placeholder reviews, preview enquiries and sample offerings must remain excluded. The root and share metadata use matching branded titles and canonical URLs. Google may generate its own snippets and title links; concise lengths are editorial heuristics, not limits or ranking guarantees.

## Launch verification

Inspect representative initial HTML, metadata, canonical URLs, internal links, structured data, unknown-slug behavior, robots directives, and sitemap output. Confirm previews and inquiry confirmations remain excluded. Verify applicable social previews and measure mobile performance against DESIGN.md.

After authorized launch, verify the sitemap and indexing in Search Console, monitor real search queries, and use evidence to refine the page map and content priorities. Keep personal names, emails, phone numbers, and inquiry messages out of analytics events and URLs. Count successful inquiries only after confirmed storage; contact clicks are separate events.

## Repeatable preview crawl (31 December 2026)

With the production build running locally, run `python scripts/audit-preview-seo.py --origin http://localhost:3193 --expected-pages 54` (use `--canonical-origin` if the build has a different site origin). It checks initial HTML via ordinary anchor links, title/description uniqueness, canonicals and matching Open Graph data, one H1, noindex, duplicate IDs, internal fragments, click depth, query-prefilled form canonical and empty sitemap. It never fetches external URLs or submits forms. Only the deliberately unlinked, noindex feedback placeholder is separately seeded. Keep the expected route count current as intentional pages are added. This is a local technical check, not external indexation, demand, accessibility or SEO ranking measurement. Review [Google title links](https://developers.google.com/search/docs/appearance/title-link), [snippet guidance](https://developers.google.com/search/docs/appearance/snippet) and [crawlable links](https://developers.google.com/search/docs/crawling-indexing/links-crawlable).

### Social link previews (2026-12-31)

The centralized metadata helper assigns a 1200 × 630 JPEG and attributed alt
text to every preview page. Each of the five trekking guides uses its own
location-specific artwork; other preview pages use the independent brand's
general documentary card. Open Graph and Twitter card metadata share the same
canonical title, description, image and credit. The images are static files
rather than a runtime image service; assets are limited to 200 KB each and
are not loaded in the ordinary page body. See
[the original photo and derivative licenses](public/images/share/ATTRIBUTION.md).
The initial-HTML audit also checks expected card selection, metadata parity,
local HTTP content type, real JPEG dimensions and byte budget. Actual platform
rendering/cache behavior must be checked on reconnected staging before external
sharing. The noindex allowlist remains empty; these previews do not authorize
public indexing, social campaigns, or package sales.

### January 1, 2027 — public editorial indexing approved
For aweescapes.com only, the owner approved search discovery. The canonical allowlist in src/data/indexable-paths.json limits indexing and sitemap inclusion to reviewed trekking, hiking, geographic and planning pages. The site must be built with NEXT_PUBLIC_SITE_URL=https://aweescapes.com and NEXT_PUBLIC_INDEXABLE=true; a different origin remains noindex even if the flag is true. Review and extend the allowlist explicitly when additional factual content is ready. Illustrative/sample packages, outbound plans, review placeholder, forms, private or utility surfaces stay noindex. A sitemap is discovery guidance, not proof of indexing or ranking; no credentials, prices, dates, reviews or service claims are invented. Continue improving operator evidence, real response workflow, factual trek advice, performance and authority separately. Use scripts/audit-preview-seo.py --production-indexing --canonical-origin https://aweescapes.com for an indexable build, or the default preview check for staging.
