import Link from "next/link";
import { notFound } from "next/navigation";
import { destinations, experiences, faqs, guides } from "@/data/content";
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
  const hasRoutes = regionalTreks(slug).length > 0;
  const planHref = `/plan-your-trip?experience=${encodeURIComponent(item.title)}`;
  return <div className={styles.page}><div className={styles.wrap}>
    <TravelMasthead title={item.title} description={item.subtitle + ". " + item.description} media={destinationMedia[item.slug] || homepageMedia.nepal} breadcrumbs={[{label:"Destinations",href:"/destinations"},{label:"Nepal",href:"/destinations/nepal"},{label:item.title}]} actions={[hasRoutes ? {href:"#trek-routes",label:"Explore trek routes"} : {href:"#experiences",label:"Explore journey ideas"},{href:planHref,label:"Plan your visit",secondary:true}]} />
    <ConceptNotice>Website preview · Credited location photos show real places; other AI-generated concept imagery is illustrative. Journey details, prices and availability are not confirmed.</ConceptNotice>
    {hasRoutes && <RegionalTrekRoutes destination={slug} title={item.title} />}
    <div className={styles.detailLayout}>
      <div className={styles.article}>
        <nav className={styles.contents} aria-label="Destination sections"><a href="#overview">Overview</a><a href="#planning">Planning</a><a href="#experiences">Journey ideas</a><a href="#questions">FAQs</a></nav>
        <section id="overview"><h2>What might draw you here</h2><ul>{item.interests.map(interest=><li key={interest}>{interest}</li>)}</ul></section>
        <section id="planning"><h2>Shape your time in {item.title}</h2><p>{item.planning}</p>{item.source&&<p>Destination background: <a className={styles.textLink} href={item.source.href}>{item.source.label}</a>.</p>}<h3>Getting there and staying</h3><p>Travel time, access, accommodation styles and facilities need confirmation for the chosen itinerary.</p><h3>When to go</h3><p>Review current seasonal conditions and activity suitability before confirming dates.</p><ul>{guides.map(guide=><li key={guide.slug}><Link className={styles.textLink} href={`/guides/${guide.slug}`}>{guide.title}</Link></li>)}</ul></section>
        <section id="questions"><h2>Before you go</h2><FAQAccordion items={faqs.slice(0,3)} /></section>
      </div>
      <aside className={styles.side}><h2>Plan your visit.</h2><p>Share your travel interests and preferred pace.</p><Link href={planHref} className={styles.primary}>Plan your visit</Link><p className={styles.small}>Preview only; no booking or team notification.</p></aside>
    </div>
    <section className={styles.section} id="experiences"><h2>Sample experience ideas in {item.title}</h2><div className={styles.grid}>{experiences.filter(experience=>experience.destination===slug).map(experience=><ExperienceCard key={experience.slug} experience={experience} />)}</div></section>
    <section className={styles.section}><div className={styles.headingRow}><h2>More places in Nepal</h2><Link className={styles.textLink} href="/destinations/nepal">All destinations →</Link></div><div className={styles.grid}>{destinations.filter(destination=>destination.slug!==slug).slice(0,2).map(destination=><DestinationCard key={destination.slug} destination={destination} />)}</div></section>
    <PlanningInvitation href={planHref} label="Plan your visit" />
  </div></div>;
}
