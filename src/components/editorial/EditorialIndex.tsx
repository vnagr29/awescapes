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
    <section className={styles.section}><div className={styles.headingRow}><h2>{base==="/guides" ? "Planning advice" : "Travel stories"}</h2>{base==="/guides"&&<Link className={styles.textLink} href="/guides/nepal">Nepal guide hub →</Link>}</div><div className={styles.grid}>{items.map(item=><article id={item.slug} className={styles.card} key={item.slug}>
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
