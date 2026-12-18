import Link from "next/link";
import type { Experience } from "@/types/content";
import { destinations } from "@/data/content";
import { experienceMedia, homepageMedia } from "@/data/homepage-media";
import { TravelPhoto } from "@/components/ui/TravelPhoto";
import styles from "./Discovery.module.css";

export function ExperienceCard({ experience }: { experience: Experience }) {
  const destination = destinations.find(item => item.slug === experience.destination);
  return <article className={styles.card}>
    <Link href={`/experiences/${experience.slug}`} prefetch={false}>
      <TravelPhoto media={experienceMedia[experience.slug] || homepageMedia.hero} sizes="(max-width: 767px) calc(100vw - 32px), (max-width: 1279px) 48vw, 584px" decorative />
      <div className={styles.cardBody}>
        <p className={styles.cardMeta}>{destination?.title} · {experience.duration}</p>
        <h3>{experience.title}<span className={styles.arrow} aria-hidden="true">→</span></h3>
        <p>{experience.description}</p>
        <p className={styles.cardSuitability}>{experience.suitability}</p>
      </div>
    </Link>
  </article>;
}
