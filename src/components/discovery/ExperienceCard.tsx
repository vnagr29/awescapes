import Link from "next/link";
import type { Experience } from "@/types/content";
import { destinations } from "@/data/content";
import { experienceMedia, homepageMedia } from "@/data/homepage-media";
import { TravelPhoto } from "@/components/ui/TravelPhoto";
import { PhotoCredit } from "@/components/ui/PhotoCredit";
import styles from "./Discovery.module.css";

export function ExperienceCard({ experience }: { experience: Experience }) {
  const destination = destinations.find(item => item.slug === experience.destination);
  const media = experienceMedia[experience.slug] || homepageMedia.hero;
  return <article className={`${styles.card} ${styles.creditedCard}`}>
    <Link href={`/experiences/${experience.slug}`} prefetch={false}>
      <TravelPhoto media={media} sizes="(max-width: 767px) calc(100vw - 32px), (max-width: 1023px) calc((100vw - 88px) / 2), (max-width: 1295px) calc((100vw - 140px) / 3), 385px" decorative />
      <div className={styles.cardBody}>
        <p className={styles.cardMeta}>{destination?.title} · {experience.duration}</p>
        <h3>{experience.title}<span className={styles.arrow} aria-hidden="true">→</span></h3>
        <p>{experience.description}</p>
        <p className={styles.cardSuitability}>{experience.suitability}</p>
      </div>
    </Link>
    <div className={styles.cardCredit}>{media.attribution ? <PhotoCredit media={media}/> : <span className={styles.small}>AI-generated concept illustration.</span>}</div>
  </article>;
}
