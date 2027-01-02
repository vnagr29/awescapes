import Link from "next/link";
import { TravelBreadcrumbs, PlanningInvitation } from "@/components/discovery/TravelPageElements";
import shared from "@/components/discovery/Discovery.module.css";
import { pageMetadata } from "@/lib/seo";
import { PrintWorksheet } from "./PrintWorksheet";
import { CompareCosts } from "./CompareCosts";
import styles from "./Worksheet.module.css";

export const metadata = pageMetadata("Nepal trek itinerary and quote worksheet", "Compare two trek quotes with known extras and print a two-page worksheet for itinerary, sleeping elevations, permits, costs and contingencies.", "/guides/trek-quote-worksheet");

const questions = [
  ["Provider and crew", "Registered operator, licensed guide, porter arrangements, group size, guide language and responsibilities."],
  ["Route and pacing", "Daily walking plan, transfer days, overnight elevations, rest and acclimatization, alternatives and turnaround decisions."],
  ["Permits and access", "Required permits, who obtains them, entry points, transport and baggage arrangements."],
  ["Included and excluded", "Accommodation and room sharing, meals, water, equipment, transport, guide and porter services, taxes and itemized fees."],
  ["Full cost and payment", "Total per person in an agreed currency, deposit, balance date, extra charges and refund terms."],
  ["Changes and emergencies", "Weather delays, rerouting, cancellation, evacuation arrangements, insurance requirements and who pays additional costs."],
] as const;

export default function TrekQuoteWorksheet() {
  return <div className={`${shared.page} ${styles.printPage}`}><div className={shared.wrap}>
    <div className={styles.screenOnly}>
      <TravelBreadcrumbs items={[{label:"Travel guides",href:"/guides"},{label:"Nepal",href:"/guides/nepal"},{label:"Trek quote worksheet"}]}/>
      <p className={styles.kicker}>FIELD NOTES · BEFORE YOU BOOK</p>
    </div>
    <section className={styles.sheet} aria-labelledby="worksheet-title">
      <div className={styles.heading}>
        <div><p className={styles.sheetBrand}>AWEESCAPES · FIELD SHEET 01</p><h1 id="worksheet-title">Make your trek plan tangible.</h1><p className={styles.lede}>Ask for the details in writing. Use this blank worksheet to record an actual operator's proposal, not a suggested itinerary.</p></div>
        <div className={styles.screenOnly}><PrintWorksheet/><p><a className={shared.textLink} href="#compare-costs">Compare two quotes on screen →</a></p><p className={styles.note}>Print two pages or save as PDF using your browser. With JavaScript off, use the browser's Print command. Write on the printed copy. The separate calculator below stays in your browser; there are no accounts or saved entries.</p></div>
      </div>
      <p className={styles.notice}>Original editorial preview · Planning aid only. Do not use it to create an ascent schedule, determine fitness or establish that a trek is safe. Confirm the route and pacing with a qualified provider.</p>
      <h2>01 · Itinerary notes</h2>
      <dl className={styles.fields}>{["Route and proposed dates","Operator / quote reference","Total trip days and walking days","Gateway, trailhead and exit"].map(label=><div key={label}><dt>{label}</dt><dd><span className={styles.blank} aria-hidden="true"/></dd></div>)}</dl>
      <p className={styles.note}>Record the operator's actual walking or transfer stage, overnight place and sleeping elevation. A high viewpoint is not a sleeping elevation. Print extra copies of this first page for longer routes.</p>
      <div className={styles.stageGrid} role="group" aria-label="Six blank daily stage boxes">
        {Array.from({length:6},(_,i)=><div className={styles.stage} key={i}><h3>Stage <span className={styles.inlineBlank} aria-hidden="true"/></h3><dl><div><dt>Start → finish / activity</dt><dd><span className={styles.blank} aria-hidden="true"/></dd></div><div><dt>Overnight place / elevation (m)</dt><dd><span className={styles.blank} aria-hidden="true"/></dd></div><div><dt>Time, rest or contingency notes</dt><dd><span className={styles.blank} aria-hidden="true"/></dd></div></dl></div>)}
      </div>
      <p className={styles.note}>Do not compress rest or descent to make the dates fit. Confirm any changes with the operator.</p>
    </section>
    <section className={styles.sheet} aria-labelledby="quote-title">
      <p className={styles.sheetBrand}>AWEESCAPES · FIELD SHEET 02</p>
      <h2 id="quote-title">02 · Check the quote.</h2>
      <p>Record the answer or question that is still outstanding next to each item. A blank or a tick is not a guarantee of service.</p>
      <div className={styles.quoteGrid}>{questions.map(([title,description])=><article key={title} className={styles.question}><h3>{title}</h3><p>{description}</p><p className={styles.note}>Answer / follow-up</p><span className={styles.blank} aria-hidden="true"/><span className={styles.blank} aria-hidden="true"/></article>)}</div>
      <h3>Remaining questions before payment</h3>
      <div className={styles.notes} aria-hidden="true"><span className={styles.blank}/><span className={styles.blank}/></div>
      <p className={styles.note}>Keep written terms and verify current conditions and permissions separately. This is not a booking form, quote, confirmed AweEscapes inclusion or a safety assessment.</p>
    </section>
    <section id="compare-costs" className={`${styles.screenOnly} ${styles.costSection}`} aria-labelledby="compare-costs-heading"><p className={styles.kicker}>COMPARE BEFORE YOU COMMIT</p><h2 id="compare-costs-heading">Compare the whole trek, not just the quoted amount.</h2><p>Use two written quotes for the same route, dates and group size. Add only costs that the operator confirms are excluded, or your own known estimates. Ask for clarity on guide and porter arrangements, room sharing, meals, permits, luggage and insurance separately.</p><CompareCosts/><p>Check current <a href="https://ntb.gov.np/en/plan-your-trip/before-you-come/park-entry-fees">park entry fees</a>, <a href="https://ntb.gov.np/en/plan-your-trip/before-you-come/tims-card">TIMS requirements</a> and <a href="https://www.gov.uk/foreign-travel-advice/nepal/safety-and-security">mountain rescue and insurance considerations</a>. The lowest amount is not necessarily the right trek.</p></section>
    <section className={styles.screenOnly}>
      <h2>Useful checks before you complete the sheets</h2>
      <ul className={styles.links}><li><Link href="/experiences/trekking#compare-treks">Compare the five Nepal trek guides</Link> for route orientation.</li><li><Link href="/guides/nepal-trekking-arrival">Plan arrivals and transfers</Link> and leave a realistic return buffer.</li><li><Link href="/guides/nepal-trekking-seasons-permits">Check season and permit requirements</Link> against current guidance.</li><li><Link href="/responsible-travel#porter-welfare">Check guide and porter welfare</Link> when comparing arrangements.</li><li><Link href="/guides/trekking-packing-checklist">Prepare equipment and documents</Link> for your confirmed route.</li><li><a href="https://ntb.gov.np/en/plan-your-trip/before-you-come/safety-in-the-mountains">Nepal Tourism Board mountain safety</a> and <a href="https://wwwnc.cdc.gov/travel/page/travel-to-high-altitudes">CDC high-altitude guidance</a> for general safety reading.</li></ul>
      <PlanningInvitation title="Still choosing your route?" description="Browse the route guides for planning context before requesting a detailed written itinerary." href="/experiences/trekking#compare-treks" label="Compare Nepal treks"/>
    </section>
  </div></div>;
}
