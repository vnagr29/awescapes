import Link from "next/link";
import { outboundStyles } from "@/data/outbound";
import { homepageMedia } from "@/data/homepage-media";
import { ConceptNotice, TravelMasthead, PlanningInvitation } from "@/components/discovery/TravelPageElements";
import styles from "@/components/discovery/Discovery.module.css";
import { pageMetadata } from "@/lib/seo";

export const metadata = {
  ...pageMetadata("Travel abroad from Nepal", "Explore overseas holiday planning ideas for travelers departing Nepal. Outbound destinations and services are pending confirmation.", "/travel-abroad"),
  robots: { index: false, follow: true },
};
const planHref = "/plan-your-trip?experience=Outbound%20holiday%20from%20Nepal";
export default function TravelAbroadPage() {
  return <div className={styles.page}><div className={styles.wrap}>
    <TravelMasthead title="Explore the world from Nepal." description="A new destination, a different pace, or simply time away. Start with the kind of holiday you want to plan." breadcrumbs={[{label:"Travel abroad"}]} media={homepageMedia.outbound} actions={[{href:planHref,label:"Plan an overseas trip"},{href:"/destinations/nepal",label:"Explore Nepal instead",secondary:true}]} />
    <ConceptNotice>Planning preview only. AI-generated destination concept imagery. International destinations, routes, itineraries, prices and operating arrangements have not been confirmed. No bookings are open.</ConceptNotice>
    <section className={styles.section}><h2>What kind of holiday are you imagining?</h2><div className={styles.grid}>
      {outboundStyles.map(style=><article key={style.slug} className={styles.card}><Link href={`/travel-abroad/${style.slug}`}><div className={styles.cardBody}><h3>{style.title}<span className={styles.arrow} aria-hidden="true">→</span></h3><p>{style.description}</p></div></Link></article>)}
    </div></section>
    <section className={styles.section}><h2>What to prepare before traveling abroad</h2><p>Review current visa and entry requirements, passport validity, insurance, connecting flights, traveler needs and written inclusions with appropriate verified sources and your travel provider before confirming a holiday.</p><p>We have not published confirmed international destination packages yet.</p><Link className={styles.textLink} href="/guides/planning-an-overseas-holiday">Read the overseas planning guide →</Link></section>
    <PlanningInvitation href={planHref} label="Plan an overseas trip" />
  </div></div>;
}
