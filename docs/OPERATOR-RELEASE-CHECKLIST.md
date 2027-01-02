# AweEscapes trekking operator and release acceptance checklist

Status: **public editorial site — not an operating approval**. The owner has authorized continuous independent development on the feature branch and the reviewed public editorial indexing policy for aweescapes.com. No bookings, payments, production enquiry activation, unverified commercial pages, staging indexing, or unrelated deployment are authorized. Do not use Neved Holidays identity, supplier agreements, customer records, rates, credentials, logos or contact information. Unknowns remain unknown; record evidence and an approver before marking any gate complete.

## 1. Operator and route evidence

For each proposed trekking product, complete the record below separately; a route guide or image is not a product. In particular, do not reuse editorial altitude landmarks as verified maximum or overnight altitudes.

| Field | Evidence to obtain | Status |
| --- | --- | --- |
| Contracting entity | Confirm exact trading and legal names, registration/authorized scope, verified business address, compliant contact information, bank/payment ownership and responsibility for delivery. Obtain owner/qualified operator sign-off. | Pending |
| Guides and support | Verify licensed guides, local partner roles, porter arrangements and workload limits, appropriate equipment, pay and insurance, emergency responsibilities. | Pending |
| Daily route | Confirm each day's start, destination, walking and transfer allowances, actual overnight elevation, optional detours, highest altitude, total days and acclimatization/rest strategy with qualified operator. | Pending for all five |
| Conditions and access | Verify seasonal constraints, transport points and connection buffers, trail access, plan changes, where/when to check official notices. | Pending for specific dates |
| Authorizations | Confirm nationality- and route-specific guide, TIMS, protected-area and restricted-access permissions with current official sources and qualified operator. Quote current fees only after verification. | Pending |
| Service and pricing | Verify date-specific capacity, group size, guide/porter ratio, lodging type and sharing, meals, drinking water, transport, equipment, taxes and fees, inclusions/exclusions, price/currency and any supplement. | Pending |
| Safety and insurance | Qualified review of altitude and physical suitability guidance; pre-trip safety brief, communication and contingency plan, evacuation responsibility, operator cover and traveler policy requirements. No guarantee or substitution for medical advice. | Pending |
| Booking and changes | Written deposit/balance terms, cancellations/refunds, altered routes, weather/access delays, complaints and refund responsibility; reviewed by appropriate professionals and approved. | Pending |

Five independent route records: Ghorepani & Poon Hill; Annapurna Base Camp; Langtang Valley; Everest Base Camp; Manaslu Circuit. For each, attach actual operator evidence, verification date and signer in the private operational workspace — **not in this public repo**. Public product data may be added only after clearance. Check [NTB TIMS](https://ntb.gov.np/en/plan-your-trip/before-you-come/tims-card), [Nepal Immigration trekking permits](https://immigration.gov.np/trekking-permit), [NTB travel updates](https://ntb.gov.np/latest-travel-updates), [NTB safety](https://ntb.gov.np/en/plan-your-trip/before-you-come/safety-in-the-mountains) and [NTB responsible tourism](https://trade.ntb.gov.np/travel-essentials/responsible-tourism/) for current requirements; these links are references, not evidence of AweEscapes' operator credentials.

## 2. Brand, content and legal readiness

- [ ] Owner confirms brand assets, scope, domain and the identity of the independent contracting business.
- [ ] Rights-cleared genuine route, host and people photos with accurate geographic captions and appropriate permission. Separate real route photos from concept imagery; remove provisional material or label explicitly where appropriate.
- [ ] All public information accurate, reviewed and attributable; no unverified testimonials, awards, affiliations, ratings, fees, availability, sustainability or support claims.
- [ ] Confirm all route and commercial information from section 1, including policy documents; review privacy notice, retention/deletion, terms and actual contact/address with qualified advisors.
- [ ] Confirm delivery ownership and escalation; test realistic response process without advertising an unsupported service-level promise.
- [ ] Determine necessary marketing/analytics consent and legal basis; no personal data in URLs, logs, analytics or public assets. No real customer data in local smoke tests.

## 3. Staging acceptance (authorized staging only)

- [ ] Confirm exact deployment target and branch/commit. Retain rollback path and prior staging release. Never modify unrelated sites, domains, payments or admin access.
- [ ] TypeScript, production build and all linked route checks pass. Unknown routes 404; one H1, correct canonical per route, no broken internal links, all images decoded and properly credited.
- [ ] Check primary journey at 320, 390, 768, 1024 and 1440 CSS px: home → comparison → route → preparation guide → planning form. Confirm keyboard/focus, sticky header anchors, native disclosures, no horizontal overflow, meaningful alt text and links, reduced-motion settings; manually test real mobile devices and assistive tech.
- [ ] Review lab performance of representative pages and optimized image delivery; record environment and results, do not confuse lab/field or staging/live performance.
- [ ] Preview robots remain noindex; sitemap empty; hosted form disabled and API 503. Test valid, invalid, retry, storage failure and recovery using fictitious information only in local opt-in execution.
- [ ] Owner reviews preview and remaining open gates. Reconnection of staging access and verified deployment are currently outstanding.

## 4. Commercial operation go/no-go — not authorized now

Approval of public editorial publishing and indexing is not approval of commercial activation. Preserve the reviewed production editorial allowlist, the separate staging noindex guard and the disabled hosted enquiry service. Proceed only when route/operator, brand/legal, privacy, payment and delivery gates above are verified. Obtain separate scope for deployment, enquiry activation, domain changes and indexing. Before opening real enquiries, test durable private storage, access restrictions, retries, validation/honeypot, notifications, backup/recovery, deletion and failure visibility. Review operational team responsibilities and confirm consumer-visible receipts describe what was actually received. Do not collect deposits or publish a price without verified terms and separate approval. Validate canonical HTTPS domains, sitemap and robots only after authorized production publication; check Search Console and genuine lead funnel outcomes without exposing personal data.


## 5. Editorial release checkpoint (January 2, 2027)

The last verified live editorial deployment contains 65 HTML pages and 31 sitemap-eligible editorial paths. The remaining 34 are deliberately excluded; the staging-origin build remains fully noindex. A submitted sitemap and successful live URL eligibility check are not evidence that Google has indexed or ranked the site. Published editorial content, the quote worksheet and the packing checklist are planning aids, not operating products. The latest feature-branch changes await renewed hosting access and a verified deploy; do not infer a live release from a GitHub commit. The operator, contact, privacy, service, emergency-response, pricing and booking gates above remain open.

### Full-site automated accessibility evidence (January 2, 11:00 Nepal)

Run `node scripts/check-site-accessibility-browser.cjs` against a local hosted-mode
production build (instructions in README). The first full sweep checked 65 pages
at 390 and 1440 CSS pixels, 130 page/viewport combinations, with no axe WCAG
2/2.1 A/AA violations, horizontal overflow, or runtime page errors. This evidence
does not check all manual WCAG criteria or prove real-device accessibility;
the remaining operational and publishing gates are unchanged.
