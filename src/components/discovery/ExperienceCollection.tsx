import Link from "next/link";
import { experiences, guides } from "@/data/content";
import { collections } from "@/data/collections";
import { TrekRouteFinder } from "./TrekRouteFinder";
import { ExperienceCard } from "./ExperienceCard";
import { ConceptNotice, PlanningInvitation, TravelMasthead } from "./TravelPageElements";
import styles from "./Discovery.module.css";

export function ExperienceCollection({ collection }: {collection: (typeof collections)[number]}) {
  const guide = guides.find(item => item.slug === collection.guide);
  const journeys = experiences.filter(item => item.category === collection.name);
  return <div className={styles.page}><div className={styles.wrap}>
    <TravelMasthead title={collection.title} description={collection.description} media={collection.media}
      breadcrumbs={[{label:"Experiences",href:"/experiences"},{label:collection.name}]}
      actions={[{href:collection.slug==="trekking"?"#compare-treks":"#journeys",label:collection.slug==="trekking"?"Compare trekking routes":"Explore journey ideas"},{href:"/tailor-made",label:"Design your own journey",secondary:true}]} />
    {collection.slug==="trekking"?<ConceptNotice>Website preview · Masthead and sample journey imagery are AI-generated concepts. The five route comparison photographs below depict real locations and carry individual credits. Journey details, prices and availability are not confirmed.</ConceptNotice>:<ConceptNotice/>}
    <nav className={styles.categoryNav} aria-label="Experience categories">
      {collections.map(item=><Link key={item.slug} href={`/experiences/${item.slug}`} aria-current={item.slug===collection.slug?"page":undefined}>{item.name}</Link>)}
    </nav>
    {collection.slug==="trekking"&&<TrekRouteFinder />}
    <section className={styles.section} id="journeys"><div className={styles.headingRow}><h2>Journey ideas</h2><Link className={styles.textLink} href="/experiences">All experiences →</Link></div><div className={styles.grid}>{journeys.map(item=><ExperienceCard key={item.slug} experience={item}/>)}</div></section>
    <div className={styles.detailLayout}><article className={styles.article}><section><h2>What to consider when planning</h2><ul>{collection.considerations.map(text=><li key={text}>{text}</li>)}</ul><p>All itineraries, arrangements and suitability remain subject to confirmation before booking.</p></section></article>
      {guide&&<aside className={styles.side}><h2>Helpful reading</h2><p>{guide.description}</p>{collection.slug==="trekking"&&<Link className={styles.textLink} href="/guides/trekking-packing-checklist">Interactive trekking packing checklist →</Link>}<Link className={styles.textLink} href={`/guides/${guide.slug}`}>{guide.title} →</Link></aside>}
    </div>
    <PlanningInvitation href={`/plan-your-trip?experience=${encodeURIComponent(collection.name)}`} label="Plan a journey"/>
  </div></div>;
}
