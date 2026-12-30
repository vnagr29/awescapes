import Link from "next/link";
import type { Destination } from "@/types/content";
import { destinationMedia, homepageMedia } from "@/data/homepage-media";
import { TravelPhoto } from "@/components/ui/TravelPhoto";
import { PhotoCredit } from "@/components/ui/PhotoCredit";
import styles from "./Discovery.module.css";

export function DestinationCard({ destination }: { destination: Destination }) {
  const media = destinationMedia[destination.slug] || homepageMedia.nepal;
  return <article className={`${styles.card} ${styles.creditedCard}`}>
    <Link href={`/destinations/nepal/${destination.slug}`} prefetch={false}>
      <TravelPhoto media={media} ratio="destination" sizes="(max-width: 767px) calc(100vw - 32px), (max-width: 1279px) 48vw, 584px" decorative />
      <div className={styles.cardBody}>
        <h3>{destination.title}<span className={styles.arrow} aria-hidden="true">→</span></h3>
        <p>{destination.subtitle}</p>
      </div>
    </Link>
    {media.attribution && <div className={styles.cardCredit}><PhotoCredit media={media}/></div>}
  </article>;
}
