import Link from "next/link";
import { type DayTrip } from "@/data/day-trips";
import { dayTripPhotos } from "@/data/day-trip-photos";
import { TravelPhoto } from "@/components/ui/TravelPhoto";
import { PhotoCredit } from "@/components/ui/PhotoCredit";
import styles from "@/app/day-trips/DayTrips.module.css";
export function DayTripCards({trips}:{trips:DayTrip[]}) {
 return <div className={styles.cards + (trips.length===2 ? " "+styles.twoCards : "")}>{trips.map(trip=>{
  const media=dayTripPhotos[trip.slug];
  return <article className={styles.card} key={trip.slug} data-day-trip={trip.slug}>
    <TravelPhoto media={media} ratio="landscape" sizes="(max-width: 767px) calc(100vw - 36px), (max-width: 1023px) 45vw, 375px"/>
    <PhotoCredit media={media}/>
    <div className={styles.cardBody}>
     <p className={styles.tag}>{trip.city} · {trip.time}</p><h3>{trip.shortTitle}</h3>
     <p className={styles.effort}><span>{trip.theme}</span><span>{trip.effort}</span></p>
     {trip.parkEntry&&<p className={styles.entryBadge}>Nature guide required for international visitors</p>}
     <p>{trip.intro}</p><Link href={`/day-trips/${trip.slug}`} className={styles.cardLink} aria-label={`Explore day trip: ${trip.shortTitle}`} prefetch={false}>Explore day trip →</Link>
    </div>
  </article>
 })}</div>;
}
