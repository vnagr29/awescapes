import Link from "next/link";
import { homepageMedia } from "@/data/homepage-media";
import { ConceptNotice, TravelMasthead, PlanningInvitation } from "@/components/discovery/TravelPageElements";
import styles from "@/components/discovery/Discovery.module.css";
import { pageMetadata } from "@/lib/seo";

export const metadata = {
  ...pageMetadata("Travel abroad from Nepal", "Explore overseas holiday planning ideas for travelers departing Nepal. Outbound destinations and services are pending confirmation.", "/travel-abroad"),
  robots: { index: false, follow: true },
};
const travelStyles = [
  { title:"Beach and island escapes", description:"Think about relaxed coastal stays, time by the water and how much exploring you want to do." },
  { title:"City and cultural journeys", description:"Discover the kinds of architecture, food, neighborhoods and cultural experiences you would like to explore." },
  { title:"Family holidays", description:"Consider everyone’s interests, a comfortable pace, accommodation needs and time between activities." },
  { title:"Custom overseas journeys", description:"Choose your departure city, preferred dates, travel style, group size and interests." },
];
const planHref = "/plan-your-trip?experience=Outbound%20holiday%20from%20Nepal";
export default function TravelAbroadPage() {
  return <div className={styles.page}><div className={styles.wrap}>
    <TravelMasthead title="Explore the world from Nepal." description="A new destination, a different pace, or simply time away. Start with the kind of holiday you want to plan." breadcrumbs={[{label:"Travel abroad"}]} media={homepageMedia.outbound} actions={[{href:planHref,label:"Plan an overseas trip"},{href:"/destinations/nepal",label:"Explore Nepal instead",secondary:true}]} />
    <ConceptNotice>Planning preview only. AI-generated destination concept imagery. International destinations, routes, itineraries, prices and operating arrangements have not been confirmed. No bookings are open.</ConceptNotice>
    <section className={styles.section}><h2>What kind of holiday are you imagining?</h2><div className={styles.grid}>
      {travelStyles.map(style=><article key={style.title} className={styles.card}><div className={styles.cardBody}><h3>{style.title}</h3><p>{style.description}</p><Link className={styles.textLink} href={`/plan-your-trip?experience=${encodeURIComponent("Outbound: " + style.title)}`}>Discuss your ideas →</Link></div></article>)}
    </div></section>
    <section className={styles.section}><h2>What to prepare before traveling abroad</h2><p>Review current visa and entry requirements, passport validity, insurance, connecting flights, traveler needs and written inclusions with appropriate verified sources and your travel provider before confirming a holiday.</p><p>We have not published confirmed international destination packages yet.</p></section>
    <PlanningInvitation href={planHref} label="Plan an overseas trip" />
  </div></div>;
}
