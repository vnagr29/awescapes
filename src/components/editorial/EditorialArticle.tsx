import Link from "next/link";
import type { Editorial } from "@/types/content";
import { ConceptNotice, PlanningInvitation, TravelMasthead } from "@/components/discovery/TravelPageElements";
import { getEditorialMedia } from "./EditorialIndex";
import styles from "@/components/discovery/Discovery.module.css";

export function EditorialArticle({ item, related, base, kind }: { item: Editorial; related: Editorial[]; base: "/guides" | "/stories"; kind: string }) {
  return <div className={styles.page}><div className={styles.wrap}>
    <TravelMasthead title={item.title} description={item.description} media={getEditorialMedia(item.slug)} breadcrumbs={[{label:kind,href:base},{label:item.title}]} />
    <ConceptNotice>Original editorial preview · AI-generated concept imagery. Review the content before launch.</ConceptNotice>
    <div className={styles.detailLayout}>
      <article className={styles.article}><section><p className={styles.kicker}>{item.category}</p>{item.paragraphs.map(paragraph=><p key={paragraph}>{paragraph}</p>)}<Link className={styles.textLink} href="/experiences">Explore journey ideas →</Link></section></article>
      <aside className={styles.side}><h2>Keep exploring</h2><ul>{related.filter(entry=>entry.slug!==item.slug).map(entry=><li key={entry.slug}><Link className={styles.textLink} href={`${base}/${entry.slug}`}>{entry.title}</Link></li>)}</ul><Link href={base} className={styles.secondary}>Browse all {kind.toLowerCase()}</Link>{base==="/guides"&&<Link href="/guides/nepal" className={styles.textLink}>Nepal planning hub →</Link>}</aside>
    </div>
    <PlanningInvitation />
  </div></div>;
}
