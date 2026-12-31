"use client";

import Link from "next/link";
import { useState } from "react";
import { experiences } from "@/data/content";
import { experienceMedia, homepageMedia } from "@/data/homepage-media";
import { TravelPhoto } from "@/components/ui/TravelPhoto";
import { PhotoCredit } from "@/components/ui/PhotoCredit";
import styles from "@/app/home.module.css";

export function HeroDiscovery() {
  return (
    <nav className={`${styles.discoveryBar} ${styles.trekDiscovery}`} aria-label="Start planning a Nepal trek">
      <strong>Find your trail</strong>
      <Link className={styles.outline} href="/guides/choosing-a-nepal-trek">First time trekking?</Link>
      <Link className={styles.primary} href="/experiences/trekking">Explore treks <span aria-hidden="true">→</span></Link>
    </nav>
  );
}

const filters = [
  { label: "Trekking", category: "Trekking & Hiking" },
  { label: "All experiences", category: "all" },
  { label: "Culture", category: "Culture & Local Life" },
  { label: "Nature", category: "Nature & Wildlife" },
  { label: "Slow travel", category: "Slow Travel & Retreats" },
];
const order = [...experiences].sort((a, b) => Number(b.category === "Trekking & Hiking") - Number(a.category === "Trekking & Hiking"));
export function JourneyExplorer() {
  const [category, setCategory] = useState("Trekking & Hiking");
  const choices = order.filter(experience => category === "all" || experience.category === category);
  const visible = category === "all" ? choices.slice(0, 3) : choices;
  // Match the two-card layout as well as the three-card layout at desktop widths.
  const photoSizes = visible.length === 2
    ? "(max-width: 479px) calc(100vw - 34px), (max-width: 767px) calc((100vw - 48px) / 2), (max-width: 1023px) calc((100vw - 70px) / 2), (max-width: 1351px) calc((100vw - 94px) / 2), 629px"
    : "(max-width: 479px) calc(100vw - 34px), (max-width: 767px) calc((100vw - 48px) / 2), (max-width: 1023px) calc((100vw - 90px) / 3), (max-width: 1351px) calc((100vw - 114px) / 3), 413px";
  return (
    <>
      <div className={styles.explorerHeading}>
        <h2 id="journeys-heading">Sample journey ideas</h2>
        <div className={styles.filters} role="group" aria-label="Filter sample journey concepts">
          {filters.map(filter => <button key={filter.category} type="button" aria-pressed={filter.category === category} onClick={() => setCategory(filter.category)}>{filter.label}</button>)}
        </div>
      </div>
      <p className={styles.explorerIntro}>These illustrative itineraries are separate from the real route guides. They are planning concepts, not confirmed packages.</p>
      <div className={`${styles.tripGrid} ${visible.length === 2 ? styles.twoCards : ""}`} aria-live="polite">
        {visible.map(experience => { const media = experienceMedia[experience.slug] || homepageMedia.hero; return (
          <article key={experience.slug} className={styles.tripCard}>
            <Link href={`/experiences/${experience.slug}`} prefetch={false}>
              <TravelPhoto media={media} ratio="wide" sizes={photoSizes} decorative />
              <div className={styles.tripBody}>
                <h3>{experience.title}</h3>
                <p>{experience.duration} <span aria-hidden="true">·</span> {experience.category}</p>
                <p className={styles.tripSuitability}>{experience.suitability}</p>
                <div className={styles.tripEnd}><span>Sample itinerary</span><span className={styles.tripAction}>Explore journey <span aria-hidden="true">→</span></span></div>
              </div>
            </Link>
            <div className={styles.tripCredit}>{media.attribution ? <PhotoCredit media={media}/> : <small>AI-generated concept illustration.</small>}</div>
          </article>
        ); })}
      </div>
      <div className={styles.allTrips}><Link href={category === "Trekking & Hiking" ? "/experiences/trekking" : "/experiences"} className={styles.outline}>{category === "Trekking & Hiking" ? "Explore all treks" : "View all experiences"} <span aria-hidden="true">→</span></Link></div>
    </>
  );
}
