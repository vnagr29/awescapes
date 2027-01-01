import Link from "next/link";
import { guides } from "@/data/content";
import { destinationMedia } from "@/data/homepage-media";
import { ConceptNotice, PlanningInvitation, TravelMasthead } from "@/components/discovery/TravelPageElements";
import styles from "@/components/discovery/Discovery.module.css";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("Nepal trek preparation & planning hub", "Start with five trek options, then plan seasonal conditions, permits, equipment, arrival logistics and the questions to ask an operator.", "/guides/nepal");
export default function NepalGuideHub(){
  const articles=guides.filter(item=>item.category!=="Outbound travel");
  return <div className={styles.page}><div className={styles.wrap}>
    <TravelMasthead title="Plan your Nepal journey." description="Make the big decisions before the small ones: where to go, how to travel, the pace that suits you and what to confirm before leaving." media={destinationMedia["everest-region"]} breadcrumbs={[{label:"Travel guides",href:"/guides"},{label:"Nepal"}]} actions={[{href:"#articles",label:"Browse planning guides"},{href:"/destinations/nepal",label:"Explore destinations",secondary:true}]}/>
    <ConceptNotice>Original editorial preview · Credited photograph of Namche Bazaar on the Everest approach, not an AweEscapes trip. Review all practical travel requirements and arrangements before booking.</ConceptNotice>
    <section id="articles" className={styles.section}><h2>Planning guides for Nepal</h2><div className={styles.grid}>
      <article className={styles.card}><Link href="/guides/one-week-nepal-trekking"><div className={styles.cardBody}><p className={styles.cardMeta}>One-week plan</p><h3>Seven days in Nepal? →</h3><p>Compare realistic calendar plans, transfers and time buffers.</p></div></Link></article>
      <article className={styles.card}><Link href="/guides/solo-or-group-trekking-nepal"><div className={styles.cardBody}><p className={styles.cardMeta}>Find your people</p><h3>Solo or small-group trekking →</h3><p>Compare guided travel styles, group pace, rooming and written costs.</p></div></Link></article>
      <article className={styles.card}><Link href="/guides/best-short-treks-nepal"><div className={styles.cardBody}><p className={styles.cardMeta}>First trek</p><h3>Best short treks for beginners →</h3><p>Choose a day hike or a longer trail by time, effort and access.</p></div></Link></article>
      <article className={styles.card}><Link href="/experiences/trekking#compare-treks"><div className={styles.cardBody}><p className={styles.cardMeta}>Route discovery</p><h3>Compare five Nepal treks <span className={styles.arrow} aria-hidden="true">→</span></h3><p>Filter real routes by effort and time, then read detailed trail guides before deciding.</p></div></Link></article>
      <article className={styles.card}><Link href="/guides/trekking-packing-checklist"><div className={styles.cardBody}><p className={styles.cardMeta}>Interactive field notes</p><h3>Nepal trekking packing checklist <span className={styles.arrow}>→</span></h3><p>Tick off trail layers, daypack essentials, permits and insurance. Print a copy for your trip.</p></div></Link></article>
      <article className={styles.card}><Link href="/guides/nepal-trekking-seasons-permits"><div className={styles.cardBody}><p className={styles.cardMeta}>Route planning</p><h3>When to trek &amp; permits <span className={styles.arrow} aria-hidden="true">→</span></h3><p>Compare seasonal trade-offs and the rules to check for each of five Nepal trails.</p></div></Link></article>
      <article className={styles.card}><Link href="/guides/nepal-trekking-arrival"><div className={styles.cardBody}><p className={styles.cardMeta}>Travel logistics</p><h3>From landing to trailhead <span className={styles.arrow} aria-hidden="true">→</span></h3><p>Plan arrival documents, road and mountain flight connections, and a realistic return buffer.</p></div></Link></article>
      <article className={styles.card}><Link href="/guides/trek-quote-worksheet"><div className={styles.cardBody}><p className={styles.cardMeta}>Printable field sheets</p><h3>Trek itinerary &amp; quote worksheet <span className={styles.arrow} aria-hidden="true">→</span></h3><p>Record your actual operator’s stages, overnight elevations and written terms before booking.</p></div></Link></article>
      <article className={styles.card}><Link href="/faqs"><div className={styles.cardBody}><p className={styles.cardMeta}>Start here</p><h3>Questions before you trek <span className={styles.arrow} aria-hidden="true">→</span></h3><p>Find quick answers about route choice, group travel, preparation and what to confirm in a quote.</p></div></Link></article>
      {articles.map(item=><article className={styles.card} key={item.slug}><Link href={`/guides/${item.slug}`}><div className={styles.cardBody}><p className={styles.cardMeta}>{item.category}</p><h3>{item.title}<span className={styles.arrow} aria-hidden="true">→</span></h3><p>{item.description}</p></div></Link></article>)}
    </div></section>
    <section className={styles.section}><h2>Official information to check</h2><p>Use authoritative sources to check the current requirements that apply to your own trip before making bookings.</p><ul className={styles.steps}><li><a className={styles.textLink} href="https://ntb.gov.np/">Nepal Tourism Board</a> — destination and visitor information.</li><li><a className={styles.textLink} href="https://www.immigration.gov.np/">Department of Immigration, Nepal</a> — current entry and immigration information.</li></ul></section>
    <PlanningInvitation/>
  </div></div>;
}
