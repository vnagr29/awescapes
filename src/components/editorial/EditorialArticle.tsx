import Link from "next/link";
import type { Editorial } from "@/types/content";
import { ConceptNotice, PlanningInvitation, TravelMasthead } from "@/components/discovery/TravelPageElements";
import { getEditorialMedia } from "./EditorialIndex";
import styles from "@/components/discovery/Discovery.module.css";

const nextSteps: Record<string, {href:string;label:string}[]> = {
  "your-first-nepal-journey": [{href:"/guides/nepal-trekking-arrival",label:"Plan your arrival and trail access"},{href:"/destinations/nepal",label:"Explore regions and gateways"}],
  "choose-your-travel-pace": [{href:"/experiences/trekking#compare-treks",label:"Compare routes by effort and time"},{href:"/faqs#choosing",label:"Questions about choosing a trek"}],
  "before-you-pack": [{href:"/guides/trekking-packing-checklist",label:"Use the printable trekking checklist"},{href:"/guides/nepal-trekking-seasons-permits",label:"Check seasons and permits"}],
  "choosing-a-nepal-trek": [{href:"/experiences/trekking#compare-treks",label:"Compare five Nepal trekking routes"},{href:"/guides/nepal-trekking-seasons-permits",label:"Check seasons and route-specific permits"},{href:"/guides/nepal-trekking-arrival",label:"Plan trail access and return buffers"}],
  "nepal-itinerary-planning": [{href:"/guides/nepal-trekking-arrival",label:"Plan transfers and arrival"},{href:"/destinations/nepal",label:"Build a journey around your trek"},{href:"/faqs#arrangements",label:"What to confirm in a quote"}],
  "the-space-between-plans": [{href:"/destinations/nepal/pokhara",label:"Explore Pokhara before or after a trek"},{href:"/guides/choose-your-travel-pace",label:"Find your travel pace"}],
  "a-journey-around-a-table": [{href:"/responsible-travel",label:"Plan respectful local encounters"},{href:"/destinations/nepal/kathmandu-valley",label:"Explore Kathmandu Valley"},{href:"/faqs#arrangements",label:"Ask what meals and services are included"}],
};

export function EditorialArticle({ item, related, base, kind }: { item: Editorial; related: Editorial[]; base: "/guides" | "/stories"; kind: string }) {
  const media = getEditorialMedia(item.slug);
  const links = nextSteps[item.slug];
  return <div className={styles.page}><div className={styles.wrap}>
    <TravelMasthead title={item.title} description={item.description} media={media} breadcrumbs={[{label:kind,href:base},{label:item.title}]} />
    <ConceptNotice>Original editorial preview · {media.attribution ? "Credited documentary photograph, not a record of an AweEscapes trip." : "AI-generated concept illustration, not a verified place or experience."} Review the content before launch.</ConceptNotice>
    <div className={styles.detailLayout}>
      <article className={styles.article}><section><p className={styles.kicker}>{item.category}</p>{item.paragraphs.map(paragraph=><p key={paragraph}>{paragraph}</p>)}{links ? <><h2>Put this into practice</h2><ul>{links.map(link=><li key={link.href}><Link className={styles.textLink} href={link.href}>{link.label} →</Link></li>)}</ul></> : <Link className={styles.textLink} href="/experiences">Explore journey ideas →</Link>}</section></article>
      <aside className={styles.side}><h2>Keep exploring</h2><ul>{related.filter(entry=>entry.slug!==item.slug).map(entry=><li key={entry.slug}><Link className={styles.textLink} href={`${base}/${entry.slug}`}>{entry.title}</Link></li>)}</ul><Link href={base} className={styles.secondary}>Browse all {kind.toLowerCase()}</Link>{base==="/guides"&&<Link href="/guides/nepal" className={styles.textLink}>Nepal planning hub →</Link>}</aside>
    </div>
    <PlanningInvitation />
  </div></div>;
}
