import Link from "next/link";
import { destinations, experiences, guides } from "@/data/content";
import { homepageMedia } from "@/data/homepage-media";
import { RegionalTrekRoutes } from "@/components/discovery/RegionalTrekRoutes";
import { DestinationCard } from "@/components/discovery/DestinationCard";
import { ExperienceCard } from "@/components/discovery/ExperienceCard";
import { ConceptNotice, TravelMasthead, PlanningInvitation } from "@/components/discovery/TravelPageElements";
import styles from "@/components/discovery/Discovery.module.css";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("Nepal travel: trekking, culture and nature", "Discover Kathmandu Valley, Pokhara, Annapurna, Everest and Chitwan, and find Nepal trekking and holiday ideas.", "/destinations/nepal");
export default function NepalPage() {
  return <div className={styles.page}><div className={styles.wrap}>
    <TravelMasthead title="Nepal, more than one kind of adventure." description="A Himalayan trail, a morning in Kathmandu, a lakeside pause or time in nature. Find the places and experiences that speak to you." breadcrumbs={[{label:"Destinations",href:"/destinations"},{label:"Nepal"}]} media={homepageMedia.nepal} actions={[{href:"#trek-routes",label:"Find your trek"},{href:"#places",label:"Explore places",secondary:true}]} />
    <ConceptNotice>Website preview · Credited location photos show real places; other AI-generated concept imagery is illustrative. Journey details, prices and availability are not confirmed.</ConceptNotice>
    <RegionalTrekRoutes />
    <section className={styles.section} id="places"><h2>Places to discover in Nepal</h2><div className={styles.grid}>{destinations.map(destination=><DestinationCard key={destination.slug} destination={destination} />)}</div></section>
    <section className={styles.section}><div className={styles.headingRow}><h2>Sample journey ideas through Nepal</h2><Link href="/experiences" className={styles.textLink}>All journey ideas →</Link></div><div className={styles.grid}>{experiences.map(experience=><ExperienceCard key={experience.slug} experience={experience} />)}</div></section>
    <section className={styles.section}><h2>Plan your Nepal journey</h2><p>Choose places around your available time, interests and pace. Confirm transfers, accommodation, current entry requirements and activity suitability before committing to a route.</p><ul>{guides.map(guide=><li key={guide.slug}><Link href={`/guides/${guide.slug}`} className={styles.textLink}>{guide.title}</Link></li>)}</ul></section>
    <PlanningInvitation />
  </div></div>;
}
