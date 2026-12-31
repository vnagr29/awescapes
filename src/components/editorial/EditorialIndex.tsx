import Link from "next/link";
import type { Editorial } from "@/types/content";
import { homepageMedia, type TravelMedia } from "@/data/homepage-media";
import { TravelPhoto } from "@/components/ui/TravelPhoto";
import { ConceptNotice, PlanningInvitation, TravelMasthead } from "@/components/discovery/TravelPageElements";
import styles from "@/components/discovery/Discovery.module.css";

const editorialMedia: Record<string, TravelMedia> = {
  "the-space-between-plans": homepageMedia.lake,
  "a-journey-around-a-table": homepageMedia.pottery,
  "your-first-nepal-journey": homepageMedia.ridge,
  "choose-your-travel-pace": homepageMedia.lake,
  "before-you-pack": homepageMedia.trail,
  "choosing-a-nepal-trek": homepageMedia.trail,
  "nepal-itinerary-planning": homepageMedia.stupa,
  "planning-an-overseas-holiday": homepageMedia.outbound,
};
export function getEditorialMedia(slug: string) { return editorialMedia[slug] || homepageMedia.hero; }

export function EditorialIndex({ kind, title, description, items, base }: { kind: string; title: string; description: string; items: Editorial[]; base: "/guides" | "/stories" }) {
  return <div className={styles.page}><div className={styles.wrap}>
    <TravelMasthead title={title} description={description} media={base==="/guides" ? homepageMedia.hero : homepageMedia.pottery} breadcrumbs={[{label:kind}]} />
    <ConceptNotice>Original AweEscapes editorial preview with AI-generated concept imagery. Review content before launch.</ConceptNotice>
    {base==="/guides"&&<section className={styles.section} aria-labelledby="trek-planning"><div className={styles.headingRow}><h2 id="trek-planning">Start with the trek essentials</h2><Link className={styles.textLink} href="/guides/nepal">Full Nepal planning hub →</Link></div><div className={styles.grid}>
      {[
        {href:"/experiences/trekking#compare-treks", title:"Choose the right trail", description:"Compare five routes by time, effort, season and altitude landmarks."},
        {href:"/guides/nepal-trekking-seasons-permits", title:"Seasons & permit checks", description:"Understand route-specific permission and guide requirements before choosing dates."},
        {href:"/guides/nepal-trekking-arrival", title:"From landing to trailhead", description:"Plan entry documents, transfers, Lukla access and return buffers."},
        {href:"/guides/trekking-packing-checklist", title:"Printable packing checklist", description:"Check off layers, equipment and documents for your chosen route."},
        {href:"/faqs", title:"Questions before you trek", description:"Find practical answers about group styles, safety, preparation and what to verify."},
      ].map(link=><article key={link.href} className={styles.card}><Link href={link.href} prefetch={false}><div className={styles.cardBody}><p className={styles.cardMeta}>Trekking essentials</p><h3>{link.title}<span className={styles.arrow} aria-hidden="true">→</span></h3><p>{link.description}</p></div></Link></article>)}
    </div></section>}
    <section className={styles.section}><div className={styles.headingRow}><h2>{base==="/guides" ? "More travel planning advice" : "Travel stories"}</h2>{base==="/guides"&&<Link className={styles.textLink} href="/guides/nepal">Nepal guide hub →</Link>}</div><div className={styles.grid}>{items.map(item=><article id={item.slug} className={styles.card} key={item.slug}>
      <Link href={`${base}/${item.slug}`} prefetch={false}>
        <TravelPhoto media={getEditorialMedia(item.slug)} decorative sizes="(max-width: 767px) calc(100vw - 32px), 48vw" />
        <div className={styles.cardBody}>
          <p className={styles.cardMeta}>{item.category}</p><h3>{item.title}<span className={styles.arrow} aria-hidden="true">→</span></h3><p>{item.description}</p>
        </div>
      </Link>
    </article>)}</div></section>
    <PlanningInvitation />
  </div></div>;
}
