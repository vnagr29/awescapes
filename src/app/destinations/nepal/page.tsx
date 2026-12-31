import Link from "next/link";
import { destinations, experiences } from "@/data/content";
import { homepageMedia } from "@/data/homepage-media";
import { RegionalTrekRoutes } from "@/components/discovery/RegionalTrekRoutes";
import { DestinationCard } from "@/components/discovery/DestinationCard";
import { ExperienceCard } from "@/components/discovery/ExperienceCard";
import { ConceptNotice, TravelMasthead, PlanningInvitation } from "@/components/discovery/TravelPageElements";
import styles from "@/components/discovery/Discovery.module.css";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("Plan a Nepal trek: regions & gateways", "Find five trekking route guides and plan the days around your trek in Kathmandu, Pokhara, Annapurna, Everest and Chitwan.", "/destinations/nepal");
export default function NepalPage() {
  return <div className={styles.page}><div className={styles.wrap}>
    <TravelMasthead title="Nepal, beyond the trail." description="Choose a Himalayan trek, then shape the journey around it: Kathmandu heritage, an Annapurna gateway in Pokhara or a lowland wildlife chapter." breadcrumbs={[{label:"Destinations",href:"/destinations"},{label:"Nepal"}]} media={homepageMedia.nepal} actions={[{href:"#trek-routes",label:"Find your trek"},{href:"#places",label:"Explore places",secondary:true}]} />
    <ConceptNotice>Website preview · Credited location photos show real places; other AI-generated concept imagery is illustrative. Journey details, prices and availability are not confirmed.</ConceptNotice>
    <RegionalTrekRoutes />
    <section className={styles.section} id="journey"><h2>Build a journey around your trek</h2><p>Keep the walking itinerary at the center. Use the surrounding days for preparation, rest and optional experiences rather than sacrificing safe ascent or your return buffer.</p><div className={styles.destinationSteps}>
      <article className={styles.destinationStep}><p className={styles.kicker}>01 · ARRIVE</p><h3>Start in Kathmandu</h3><p>Prepare for the trail and explore the historic valley at an unhurried pace.</p><Link href="/destinations/nepal/kathmandu-valley" className={styles.textLink}>Kathmandu Valley →</Link><Link href="/guides/nepal-trekking-arrival" className={styles.textLink}>Arrival and access guide →</Link></article>
      <article className={styles.destinationStep}><p className={styles.kicker}>02 · WALK</p><h3>Choose your mountain region</h3><p>Pokhara is a gateway to Annapurna; Everest requires a different access and high-altitude plan. Compare Langtang and Manaslu as alternatives.</p><Link href="/destinations/nepal/annapurna-region" className={styles.textLink}>Annapurna →</Link><Link href="/destinations/nepal/everest-region" className={styles.textLink}>Everest →</Link><Link href="/experiences/trekking#compare-treks" className={styles.textLink}>All five routes →</Link></article>
      <article className={styles.destinationStep}><p className={styles.kicker}>03 · UNWIND</p><h3>Slow the pace</h3><p>Allow time for recovery in a city or a separate nature chapter, only if onward transport and buffers fit.</p><Link href="/destinations/nepal/pokhara" className={styles.textLink}>Pokhara →</Link><Link href="/destinations/nepal/chitwan" className={styles.textLink}>Chitwan →</Link></article>
    </div></section>
    <section className={styles.section} id="places"><h2>Places to discover in Nepal</h2><div className={styles.grid}>{destinations.map(destination=><DestinationCard key={destination.slug} destination={destination} />)}</div></section>
    <section className={styles.section}><div className={styles.headingRow}><h2>Sample journey ideas through Nepal</h2><Link href="/experiences" className={styles.textLink}>All journey ideas →</Link></div><div className={styles.grid}>{experiences.map(experience=><ExperienceCard key={experience.slug} experience={experience} />)}</div></section>
    <section className={styles.section}><h2>Plan before you book</h2><p>Check your actual walking itinerary, access, current entry requirements and seasonal conditions. These guides help you ask the right questions.</p><ul className={styles.destinationLinks}><li><Link href="/guides/nepal-trekking-seasons-permits" className={styles.textLink}>Seasons and route-specific permit checks</Link></li><li><Link href="/guides/nepal-trekking-arrival" className={styles.textLink}>From landing to trailhead</Link></li><li><Link href="/guides/trekking-packing-checklist" className={styles.textLink}>Printable packing checklist</Link></li><li><Link href="/guides/nepal" className={styles.textLink}>All Nepal planning guides</Link></li></ul></section>
    <PlanningInvitation />
  </div></div>;
}
