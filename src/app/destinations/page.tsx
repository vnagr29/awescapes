import Link from "next/link";
import { destinations } from "@/data/content";
import { homepageMedia } from "@/data/homepage-media";
import { DestinationCard } from "@/components/discovery/DestinationCard";
import { ConceptNotice, TravelMasthead, PlanningInvitation } from "@/components/discovery/TravelPageElements";
import styles from "@/components/discovery/Discovery.module.css";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("Nepal trekking regions & destinations", "Discover Kathmandu, Pokhara, Annapurna, Everest and Chitwan around a Nepal trek, with other holiday ideas as a secondary option.", "/destinations");
export default function DestinationsPage() {
  return <div className={styles.page}><div className={styles.wrap}>
    <TravelMasthead title="Explore Nepal, place by place." description="Discover Himalayan trekking regions and the places that help you prepare, rest and experience Nepal beyond the trail." breadcrumbs={[{label:"Destinations"}]} media={homepageMedia.hero} actions={[{href:"/destinations/nepal",label:"Explore Nepal"},{href:"/travel-abroad",label:"Travel abroad",secondary:true}]} />
    <ConceptNotice>Website preview · Credited location photos show real places; other AI-generated concept imagery is illustrative. Journey details, prices and availability are not confirmed.</ConceptNotice>
    <section className={styles.section}><div className={styles.headingRow}><h2>Discover Nepal</h2><Link className={styles.textLink} href="/destinations/nepal">Explore Nepal →</Link></div><div className={styles.grid}>{destinations.map(destination=><DestinationCard key={destination.slug} destination={destination} />)}</div></section>
    <PlanningInvitation />
  </div></div>;
}
