import Link from "next/link";
import type { Editorial } from "@/types/content";
import { destinationMedia, editorialTrekMedia, homepageMedia, documentaryMedia, type TravelMedia } from "@/data/homepage-media";
import { PhotoCredit } from "@/components/ui/PhotoCredit";
import { TravelPhoto } from "@/components/ui/TravelPhoto";
import { ConceptNotice, PlanningInvitation, TravelMasthead } from "@/components/discovery/TravelPageElements";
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
    {base==="/guides"&&<section className={styles.section} aria-labelledby="trek-planning"><div className={styles.headingRow}><h2 id="trek-planning">Start with the trek essentials</h2><Link className={styles.textLink} href="/guides/nepal">Full Nepal planning hub →</Link></div><div className={styles.grid}>
      {[
        {href:"/guides/one-week-nepal-trekking", title:"Seven days in Nepal", description:"Compare practical calendar plans, short walks, intercity transfers and time buffers."},
        {href:"/guides/solo-or-group-trekking-nepal", title:"Solo or small-group trekking", description:"Compare guided travel styles, rooming, pace and questions to ask before booking."},
        {href:"/guides/best-short-treks-nepal", title:"Best short treks for beginners", description:"Find one-day hikes and multi-day routes by time, effort and altitude."},
        {href:"/experiences/trekking#compare-treks", title:"Choose the right trail", description:"Compare five routes by time, effort, season and altitude landmarks."},
        {href:"/guides/nepal-trekking-seasons-permits", title:"Seasons & permit checks", description:"Understand route-specific permission and guide requirements before choosing dates."},
        {href:"/guides/nepal-trekking-arrival", title:"From landing to trailhead", description:"Plan entry documents, transfers, Lukla access and return buffers."},
        {href:"/guides/trekking-packing-checklist", title:"Printable packing checklist", description:"Check off layers, equipment and documents for your chosen route."},
        {href:"/guides/trek-quote-worksheet", title:"Printable trek quote worksheet", description:"Record daily stages, overnight heights, inclusions and operator questions on two printable sheets."},
        {href:"/faqs", title:"Questions before you trek", description:"Find practical answers about group styles, safety, preparation and what to verify."},
      ].map(link=><article key={link.href} className={styles.card}><Link href={link.href} prefetch={false}><div className={styles.cardBody}><p className={styles.cardMeta}>Trekking essentials</p><h3>{link.title}<span className={styles.arrow} aria-hidden="true">→</span></h3><p>{link.description}</p></div></Link></article>)}
    </div></section>}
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
