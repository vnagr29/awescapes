import Link from "next/link";
import { notFound } from "next/navigation";
import { destinations, experiences } from "@/data/content";
import { destinationPlanning } from "@/data/destination-planning";
import { destinationMedia, homepageMedia } from "@/data/homepage-media";
import { RegionalTrekRoutes, regionalTreks } from "@/components/discovery/RegionalTrekRoutes";
import { ExperienceCard } from "@/components/discovery/ExperienceCard";
import { DestinationCard } from "@/components/discovery/DestinationCard";
import { FAQAccordion } from "@/components/ui/FAQAccordion";
import { ConceptNotice, TravelMasthead, PlanningInvitation } from "@/components/discovery/TravelPageElements";
import styles from "@/components/discovery/Discovery.module.css";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() { return destinations.map(item => ({ slug:item.slug })); }
export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const item = destinations.find(item => item.slug === slug);
  return item ? pageMetadata(`Explore ${item.title}, Nepal`, item.description, `/destinations/nepal/${slug}`) : {};
}
export default async function DestinationPage({ params }: Props) {
  const { slug } = await params;
  const item = destinations.find(item => item.slug === slug);
  if (!item) notFound();
  const planning = destinationPlanning[slug];
  if (!planning) notFound();
  const hasRoutes = regionalTreks(slug).length > 0;
  const planHref = `/plan-your-trip?experience=${encodeURIComponent(item.title)}`;
  return <div className={styles.page}><div className={styles.wrap}>
    <TravelMasthead title={item.title} description={item.subtitle + ". " + item.description} media={destinationMedia[item.slug] || homepageMedia.nepal} breadcrumbs={[{label:"Destinations",href:"/destinations"},{label:"Nepal",href:"/destinations/nepal"},{label:item.title}]} actions={[hasRoutes ? {href:"#trek-routes",label:"Explore trek routes"} : {href:"#overview",label:"Explore this place"},{href:planHref,label:"Plan your visit",secondary:true}]} />
    <ConceptNotice>Website preview · Credited location photos show real places, not hosted AweEscapes trips. Journey details, prices and availability are not confirmed.</ConceptNotice>
    <dl className={styles.factGrid + " " + styles.destinationFacts}><div><dt>Role in your journey</dt><dd>{planning.role}</dd></div><div><dt>Good fit for</dt><dd>{planning.bestFor}</dd></div></dl>
    {hasRoutes && <RegionalTrekRoutes destination={slug} title={item.title} />}
    {["kathmandu-valley","pokhara"].includes(slug)&&<p><Link className={styles.textLink} href={`/day-trips#${slug==="pokhara"?"pokhara":"kathmandu"}`}>Explore short hikes and day trips from {item.title} →</Link></p>}
    <div className={styles.detailLayout}>
      <div className={styles.article}>
        <nav className={styles.contents} aria-label="Destination sections"><a href="#overview">Overview</a><a href="#planning">Planning</a><a href="#experiences">Journey ideas</a><a href="#questions">FAQs</a></nav>
        <section id="overview"><h2>Why spend time here?</h2>{planning.overview.map(part=><div key={part.title}><h3>{part.title}</h3><p>{part.body}</p></div>)}</section>
        <section id="planning"><h2>Shape your time in {item.title}</h2><h3>Getting there</h3><p>{planning.access}</p><h3>When to go</h3><p>{planning.timing}</p><h3>Plan your next step</h3><ul className={styles.destinationLinks}>{planning.next.map(link=><li key={link.href}><Link className={styles.textLink} href={link.href}>{link.label} <span aria-hidden="true">→</span></Link></li>)}</ul></section>
        <section id="questions"><h2>Before you go</h2><FAQAccordion items={planning.questions} /><p><Link href="/faqs" className={styles.textLink}>More trekking questions →</Link></p></section>
        <section id="references"><h2>Destination references</h2><p>Geographic background reviewed 31 December 2026. Verify current access, conditions, permits and activity arrangements for your own dates.</p><ul className={styles.destinationLinks}>{planning.sources.map(source=><li key={source.href}><a className={styles.textLink} href={source.href}>{source.label}</a></li>)}</ul></section>
      </div>
      <aside className={styles.side}><h2>Plan your visit.</h2><p>Share your travel interests and preferred pace.</p><Link href={planHref} className={styles.primary}>Plan your visit</Link><p className={styles.small}>Preview only; no booking or team notification.</p></aside>
    </div>
    <section className={styles.section} id="experiences"><h2>Sample experience ideas in {item.title}</h2><div className={styles.grid}>{experiences.filter(experience=>experience.destination===slug).map(experience=><ExperienceCard key={experience.slug} experience={experience} />)}</div></section>
    <section className={styles.section}><div className={styles.headingRow}><h2>Where to go next</h2><Link className={styles.textLink} href="/destinations/nepal">All destinations →</Link></div><div className={styles.grid}>{planning.related.map(related=>destinations.find(destination=>destination.slug===related)!).map(destination=><DestinationCard key={destination.slug} destination={destination} />)}</div></section>
    <PlanningInvitation href={planHref} label="Plan your visit" />
  </div></div>;
}
