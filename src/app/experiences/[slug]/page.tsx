import Link from "next/link";
import { notFound } from "next/navigation";
import { destinations, experiences, faqs, guides } from "@/data/content";
import { collections } from "@/data/collections";
import { ExperienceCollection } from "@/components/discovery/ExperienceCollection";
import { experienceMedia, homepageMedia } from "@/data/homepage-media";
import { PhotoCredit } from "@/components/ui/PhotoCredit";
import { TravelPhoto } from "@/components/ui/TravelPhoto";
import { FAQAccordion } from "@/components/ui/FAQAccordion";
import { ExperienceCard } from "@/components/discovery/ExperienceCard";
import { ConceptNotice, PlanningInvitation, TravelBreadcrumbs } from "@/components/discovery/TravelPageElements";
import styles from "@/components/discovery/Discovery.module.css";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() { return [...experiences, ...collections].map(item => ({ slug: item.slug })); }
export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const collection = collections.find(item => item.slug === slug);
  if (collection) return pageMetadata(collection.title,collection.description,`/experiences/${slug}`);
  const item = experiences.find(item => item.slug === slug);
  return item ? pageMetadata(item.title, item.description, `/experiences/${slug}`) : {};
}
const sections = [{id:"overview",label:"Overview"},{id:"itinerary",label:"Itinerary"},{id:"arrangements",label:"Arrangements to confirm"},{id:"preparation",label:"Preparation"},{id:"questions",label:"FAQs"}];

export default async function ExperiencePage({ params }: Props) {
  const { slug } = await params;
  const collection = collections.find(item => item.slug === slug);
  if (collection) return <ExperienceCollection collection={collection}/>;
  const item = experiences.find(item => item.slug === slug);
  if (!item) notFound();
  const destination = destinations.find(place => place.slug === item.destination);
  if (!destination) notFound();
  const category = collections.find(entry=>entry.name===item.category);
  const media = experienceMedia[item.slug] || homepageMedia.hero;
  const planHref = `/plan-your-trip?experience=${encodeURIComponent(item.title)}`;
  return <div className={styles.page}><div className={styles.wrap}>
    <TravelBreadcrumbs items={[{label:"Experiences",href:"/experiences"},...(category?[{label:category.name,href:`/experiences/${category.slug}`}]:[]),{label:item.title}]} />
    <div className={styles.detailHead}><div className={styles.titleBlock}>
      <p className={styles.kicker}>{item.category} · {destination.title}</p>
      <h1>{item.title}</h1><p>{item.description}</p>
      <div className={styles.actions}><Link className={styles.primary} href={planHref}>Plan this journey</Link><a className={styles.secondary} href="#itinerary">See the itinerary idea</a></div>
    </div>
    <figure className={styles.detailPhoto}><TravelPhoto media={media} ratio="landscape" sizes="(max-width: 767px) calc(100vw - 32px), 52vw" priority />{media.attribution && <figcaption><PhotoCredit media={media}/></figcaption>}</figure></div>
    <ConceptNotice>Sample journey concept, not a confirmed offer. {media.attribution ? "The credited photo shows geographic context, not a hosted trip or promised sighting." : "AI-generated concept illustration."} Operational details, prices and availability are to be confirmed.</ConceptNotice>
    <dl className={styles.factGrid}>
      <div><dt>Proposed duration</dt><dd>{item.duration}</dd></div>
      <div><dt>Destination</dt><dd><Link href={`/destinations/nepal/${destination.slug}`}>{destination.title}</Link></dd></div>
      <div><dt>Who it may suit</dt><dd>{item.suitability}</dd></div>
      <div><dt>Price and departures</dt><dd>Not confirmed</dd></div>
    </dl>
    <div className={styles.detailLayout}>
      <div className={styles.article}>
        <nav className={styles.contents} aria-label="Journey sections">{sections.map(section => <a key={section.id} href={`#${section.id}`}>{section.label}</a>)}</nav>
        <section id="overview">
          <h2>Journey overview</h2><p>{item.description}</p>
          {item.category==="Trekking & Hiking" && <div className={styles.notice}><strong>Looking for a specific walking route?</strong><p>This concept is not a trekking itinerary. Read our independent route guides for terrain, timing, altitude landmarks and planning questions.</p><ul>{(item.slug==="annapurna-trail-days" ? [{href:"/treks/poon-hill",label:"Ghorepani & Poon Hill"},{href:"/treks/annapurna-base-camp",label:"Annapurna Base Camp"}] : [{href:"/treks/everest-base-camp",label:"Everest Base Camp"}]).map(route=><li key={route.href}><Link className={styles.textLink} href={route.href}>{route.label} →</Link></li>)}<li><Link className={styles.textLink} href="/experiences/trekking#compare-treks">Compare all five routes →</Link></li></ul></div>}
          <h3>Ideas to discuss</h3><ul>{item.highlights.map(highlight => <li key={highlight}>{highlight}</li>)}</ul>
          <h3>Is this idea right for you?</h3><p>{item.suitability}. Discuss your interests, activity preferences and comfort expectations before selecting a route.</p>
        </section>
        <section id="itinerary">
          <h2>An itinerary idea</h2>
          <p>This outline shows a possible rhythm, not a scheduled departure. Daily times, stops, meals, accommodation and transport are not confirmed.</p>
          <ol className={styles.itinerary}>{item.itinerary.map((step,index) => <li key={step.title}>
            <details open={index===0}><summary>{step.title}</summary><p>{step.description}</p></details>
          </li>)}</ol>
        </section>
        <section id="arrangements">
          <h2>Arrangements to confirm before booking</h2>
          <h3>Accommodation and transport</h3><p>Properties, room types, transport, facilities and accessibility are details to be confirmed.</p>
          <h3>Inclusions and exclusions</h3><p>Meals, activities, support, taxes, transport and any permits will require a written, verified inclusion list before booking.</p>
          <h3>Dates and pricing</h3><p>No departures or prices have been confirmed. Season, group size, route, start and end points and quotation conditions need review.</p>
        </section>
        <section id="preparation">
          <h2>Prepare for your journey</h2>
          <p>Discuss route suitability, daily effort, terrain, equipment, accessibility and support for the specific journey. Where altitude applies, appropriate qualified advice and an operational plan are necessary.</p>
          <p>Local hosts, guide details, credentials and emergency procedures have not yet been supplied. This sample is not a confirmed route or safety assessment.</p>
          <ul>{guides.map(guide=><li key={guide.slug}><Link className={styles.textLink} href={`/guides/${guide.slug}`}>{guide.title}</Link></li>)}</ul>
        </section>
        <section id="questions"><h2>Frequently asked questions</h2><FAQAccordion items={faqs.slice(0,3)} /></section>
      </div>
      <aside className={styles.side} aria-label="Plan this journey">
        <p className={styles.kicker}>{item.duration} · {destination.title}</p>
        <h2>Make it feel like you.</h2><p>Tell us your ideal dates, group size, and interests to start shaping a journey.</p>
        <Link href={planHref} className={styles.primary}>Plan this journey</Link>
        <p className={styles.small}>Preview only. The form is for local testing only; hosted submission is disabled. No booking is made.</p>
        <Link href={`/destinations/nepal/${destination.slug}`} className={styles.textLink}>Explore {destination.title}</Link>
      </aside>
    </div>
    <section className={styles.section} aria-labelledby="related"><div className={styles.headingRow}><h2 id="related">Other journeys to consider</h2><Link className={styles.textLink} href="/experiences">All experiences →</Link></div><div className={styles.grid}>{experiences.filter(experience=>experience.slug!==item.slug).sort((a,b)=>Number(b.category===item.category)-Number(a.category===item.category)).slice(0,2).map(experience=><ExperienceCard key={experience.slug} experience={experience} />)}</div></section>
    <PlanningInvitation href={planHref} label="Plan this journey" />
  </div></div>;
}
