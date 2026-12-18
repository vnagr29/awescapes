"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { experiences } from "@/data/content";
import { experienceMedia, homepageMedia } from "@/data/homepage-media";
import { TravelPhoto } from "@/components/ui/TravelPhoto";
import styles from "@/app/home.module.css";

export function HeroDiscovery() {
  const [direction, setDirection] = useState("nepal");
  const router = useRouter();
  const target = direction === "nepal" ? "/destinations/nepal" : "/travel-abroad";
  return (
    <form className={styles.discoveryBar} action={target} onSubmit={event => {
      event.preventDefault();
      router.push(target);
    }}>
      <fieldset>
        <legend>Where do you want to go?</legend>
        <div className={styles.directionChoices}>
          <label><input type="radio" name="direction" value="nepal" checked={direction === "nepal"} onChange={() => setDirection("nepal")} /> Explore Nepal</label>
          <label><input type="radio" name="direction" value="abroad" checked={direction === "abroad"} onChange={() => setDirection("abroad")} /> Travel abroad</label>
        </div>
      </fieldset>
      <button type="submit" className={styles.primary}>Find trips <span aria-hidden="true">→</span></button>
    </form>
  );
}

const filters = [
  { label: "All experiences", category: "all" },
  { label: "Trekking", category: "Trekking & Hiking" },
  { label: "Culture", category: "Culture & Local Life" },
  { label: "Nature", category: "Nature & Wildlife" },
  { label: "Slow travel", category: "Slow Travel & Retreats" },
  { label: "Overseas", category: "abroad" },
];
const order = [2, 0, 1, 4, 3, 5, 6, 7];
export function JourneyExplorer() {
  const [category, setCategory] = useState("all");
  const choices = order.map(index => experiences[index]).filter(experience => category === "all" || experience.category === category);
  const visible = category === "all" ? choices.slice(0, 3) : choices;
  return (
    <>
      <div className={styles.explorerHeading}>
        <h2 id="journeys-heading">Travel your way</h2>
        <div className={styles.filters} role="group" aria-label="Filter journey concepts">
          {filters.map(filter => <button key={filter.category} type="button" aria-pressed={filter.category === category} onClick={() => setCategory(filter.category)}>{filter.label}</button>)}
        </div>
      </div>
      <div className={styles.tripGrid} aria-live="polite">
        {category === "abroad" ? (
          <article className={styles.tripCard}>
            <Link href="/travel-abroad" prefetch={false}>
              <TravelPhoto media={homepageMedia.outbound} sizes="(max-width: 600px) 94vw, 35vw" decorative />
              <div className={styles.tripBody}>
                <h3>Overseas holiday ideas</h3>
                <p>Travel styles from Nepal</p>
                <span className={styles.tripAction}>Explore holidays <span aria-hidden="true">→</span></span>
              </div>
            </Link>
          </article>
        ) : visible.map(experience => (
          <article key={experience.slug} className={styles.tripCard}>
            <Link href={`/experiences/${experience.slug}`} prefetch={false}>
              <TravelPhoto media={experienceMedia[experience.slug]} ratio="wide" sizes="(max-width: 599px) 92vw, (max-width: 900px) 46vw, 400px" decorative />
              <div className={styles.tripBody}>
                <h3>{experience.title}</h3>
                <p>{experience.duration} <span aria-hidden="true">·</span> {experience.category}</p>
                <div className={styles.tripEnd}><span>Sample itinerary</span><span className={styles.tripAction}>Explore journey <span aria-hidden="true">→</span></span></div>
              </div>
            </Link>
          </article>
        ))}
      </div>
      <div className={styles.allTrips}><Link href="/experiences" className={styles.outline}>View all experiences <span aria-hidden="true">→</span></Link></div>
    </>
  );
}
