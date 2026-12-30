import Link from "next/link";
import { destinations } from "@/data/content";
import { homepageMedia } from "@/data/homepage-media";
import { DestinationCard } from "@/components/discovery/DestinationCard";
import { ConceptNotice, TravelMasthead, PlanningInvitation } from "@/components/discovery/TravelPageElements";
import styles from "@/components/discovery/Discovery.module.css";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("Travel destinations in Nepal and beyond", "Explore Nepal's destinations and overseas holiday planning ideas from AweEscapes.", "/destinations");
export default function DestinationsPage() {
  return <div className={styles.page}><div className={styles.wrap}>
    <TravelMasthead title="Begin with a place." description="Travel through Nepal’s cities, mountains and natural landscapes, or start thinking about an escape abroad." breadcrumbs={[{label:"Destinations"}]} media={homepageMedia.hero} actions={[{href:"/destinations/nepal",label:"Explore Nepal"},{href:"/travel-abroad",label:"Travel abroad",secondary:true}]} />
    <ConceptNotice>Website preview · Credited location photos show real places; other AI-generated concept imagery is illustrative. Journey details, prices and availability are not confirmed.</ConceptNotice>
    <section className={styles.section}><div className={styles.headingRow}><h2>Discover Nepal</h2><Link className={styles.textLink} href="/destinations/nepal">Explore Nepal →</Link></div><div className={styles.grid}>{destinations.map(destination=><DestinationCard key={destination.slug} destination={destination} />)}</div></section>
    <PlanningInvitation />
  </div></div>;
}
