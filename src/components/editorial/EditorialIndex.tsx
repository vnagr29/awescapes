import Link from "next/link";
import type { Editorial } from "@/types/content";
import { destinationMedia, editorialTrekMedia, homepageMedia, documentaryMedia, type TravelMedia } from "@/data/homepage-media";
import { PhotoCredit } from "@/components/ui/PhotoCredit";
import { TravelPhoto } from "@/components/ui/TravelPhoto";
import { ConceptNotice, PlanningInvitation, TravelMasthead } from "@/components/discovery/TravelPageElements";
import { TrekPlanningSections } from "./TrekPlanningSections";
import styles from "@/components/discovery/Discovery.module.css";

const editorialMedia: Record<string, TravelMedia> = {
  "the-space-between-plans": destinationMedia.pokhara,
  "a-journey-around-a-table": documentaryMedia.dalBhat,
  "your-first-nepal-journey": documentaryMedia.langtangTrekker,
  "choose-your-travel-pace": destinationMedia.pokhara,
  "before-you-pack": editorialTrekMedia.manaslu,
  "choosing-a-nepal-trek": editorialTrekMedia.langtang,
  "nepal-itinerary-planning": destinationMedia["kathmandu-valley"],
  "planning-an-overseas-holiday": homepageMedia.outbound,
};
export function getEditorialMedia(slug: string) { return editorialMedia[slug] || homepageMedia.hero; }

export function EditorialIndex({ kind, title, description, items, base }: { kind: string; title: string; description: string; items: Editorial[]; base: "/guides" | "/stories" }) {
  const cardSizes = base==="/stories"
    ? "(max-width: 767px) calc(100vw - 32px), (max-width: 1023px) calc((100vw - 88px) / 2), (max-width: 1295px) calc((100vw - 118px) / 2), 589px"
    : "(max-width: 767px) calc(100vw - 32px), (max-width: 1023px) calc((100vw - 88px) / 2), (max-width: 1295px) calc((100vw - 140px) / 3), 385px";
  return <div className={styles.page}><div className={styles.wrap}>
    <TravelMasthead title={title} description={description} media={base==="/guides" ? destinationMedia["annapurna-region"] : destinationMedia["kathmandu-valley"]} breadcrumbs={[{label:kind}]} />
    <ConceptNotice>Original AweEscapes editorial preview. Credited photographs show real places and cultural details, not AweEscapes trips. {base==="/guides" ? "The overseas concept illustration is labeled." : "The photographs are contextual illustrations of the stories."} Review content before launch.</ConceptNotice>
    {base==="/guides" && <TrekPlanningSections/>}
    <section className={styles.section}><div className={styles.headingRow}><h2>{base==="/guides" ? "More travel planning advice" : "Travel stories"}</h2>{base==="/guides"&&<Link className={styles.textLink} href="/guides/nepal">Nepal guide hub →</Link>}</div><div className={styles.grid}>{items.map(item=>{const media=getEditorialMedia(item.slug); return <article id={item.slug} className={`${styles.card} ${styles.creditedCard}`} key={item.slug}>
      <Link href={`${base}/${item.slug}`} prefetch={false}>
        <TravelPhoto media={media} decorative sizes={cardSizes} />
        <div className={styles.cardBody}>
          <p className={styles.cardMeta}>{item.category}</p><h3>{item.title}<span className={styles.arrow} aria-hidden="true">→</span></h3><p>{item.description}</p>
        </div>
      </Link>
      <div className={styles.cardCredit}>{media.attribution ? <PhotoCredit media={media}/> : <span className={styles.small}>AI-generated concept illustration · Not a verified location or experience.</span>}</div>
    </article>})}</div></section>
    <PlanningInvitation />
  </div></div>;
}
