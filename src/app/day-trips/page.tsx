import Link from "next/link";
import { dayTrips } from "@/data/day-trips";
import { dayTripPhotos } from "@/data/day-trip-photos";
import { DayTripCards } from "@/components/discovery/DayTripCards";
import { TravelPhoto } from "@/components/ui/TravelPhoto";
import { PhotoCredit } from "@/components/ui/PhotoCredit";
import { TravelBreadcrumbs } from "@/components/discovery/TravelPageElements";
import { pageMetadata } from "@/lib/seo";
import shared from "@/components/discovery/Discovery.module.css";
import styles from "./DayTrips.module.css";
export const metadata=pageMetadata("Kathmandu and Pokhara day trips & short hikes","Explore six short Nepal adventures, from Nagarjun Forest and Nagarkot to Sarangkot, the Peace Pagoda and Australian Camp. Plan a single day outdoors.","/day-trips");
const timeChoices = [
 {title:"A spare morning",time:"Half-day idea",detail:"Two Pokhara viewpoints with flexible walking. Confirm transfers, steps and return time."},
 {title:"A flexible forest outing",time:"Half or full day",detail:"Two Kathmandu forest walks. International visitors need a nature guide; verify park access first."},
 {title:"A whole day for the hills",time:"Full-day idea",detail:"A Kathmandu ridge walk or a Pokhara foothills hike. Allow time for uphill walking and return transport."},
] as const;
export default function DayTripsPage(){
 return <div className={shared.page}><div className={shared.wrap}>
 <TravelBreadcrumbs items={[{label:"Experiences",href:"/experiences"},{label:"Day trips"}]}/>
 <header className={styles.hero}>
  <div><p className={styles.tag}>NEPAL · ONE DAY AT A TIME</p><h1>Day trips from Kathmandu &amp; Pokhara</h1><p>Only have a morning or a spare day? Discover nearby Himalayan foothills, forest walks and scenic moments around Kathmandu and Pokhara. No overnight trek required.</p>
  <div className={styles.heroActions}><a href="#kathmandu" className={shared.primary}>From Kathmandu ↓</a><a href="#pokhara" className={shared.secondary}>From Pokhara ↓</a></div></div>
  <figure><TravelPhoto media={dayTripPhotos["australian-camp"]} ratio="landscape" sizes="(max-width: 767px) calc(100vw - 32px), 48vw" priority/><figcaption><PhotoCredit media={dayTripPhotos["australian-camp"]}/></figcaption></figure>
 </header>
 <p className={shared.notice}>Six editorial day-trip ideas, not confirmed packages. Time and effort labels are planning estimates including flexible access; actual schedule, availability, permits, licensed guidance and price must be confirmed. Photos show real locations, not current conditions or hosted trips.</p>
 <section className={styles.timeChoices} aria-labelledby="day-trip-time-heading">
  <p className={styles.tag}>CHOOSE BY TIME &amp; EFFORT</p>
  <h2 id="day-trip-time-heading">How much time do you have?</h2>
  <p>Start with a realistic time allowance, then read the route guide before finalizing your day. These are orientation labels, not guaranteed schedules.</p>
  <div className={styles.choiceGrid}>{timeChoices.map(choice=><div className={styles.choice} key={choice.time} data-time-choice={choice.time}>
    <h3>{choice.title}</h3><p>{choice.detail}</p>
    <ul>{dayTrips.filter(trip=>trip.time===choice.time).map(trip=><li key={trip.slug}><Link prefetch={false} href={`/day-trips/${trip.slug}`}><span>{trip.shortTitle}<small>{trip.city} · {trip.effort}</small></span><span aria-hidden="true">→</span></Link></li>)}</ul>
  </div>)}</div>
 </section>
 {["Kathmandu","Pokhara"].map(city=><section className={styles.city} key={city} id={city.toLowerCase()}><p className={styles.tag}>START FROM {city.toUpperCase()}</p><h2>Day trips around {city}</h2><DayTripCards trips={dayTrips.filter(t=>t.city===city)}/></section>)}
 <section className={styles.next}><h2>More than a day to spare?</h2><p>Compare multi-day trekking routes if you have the time for a longer mountain journey.</p><Link className={shared.primary} href="/experiences/trekking">Explore Nepal treks →</Link></section>
 </div></div>;
}
