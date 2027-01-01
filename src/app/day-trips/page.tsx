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
export default function DayTripsPage(){
 return <div className={shared.page}><div className={shared.wrap}>
 <TravelBreadcrumbs items={[{label:"Experiences",href:"/experiences"},{label:"Day trips"}]}/>
 <header className={styles.hero}>
  <div><p className={styles.tag}>NEPAL · ONE DAY AT A TIME</p><h1>One day. A world away.</h1><p>Only have a morning or a spare day? Discover nearby Himalayan foothills, forest walks and scenic moments around Kathmandu and Pokhara. No overnight trek required.</p>
  <div className={styles.heroActions}><a href="#kathmandu" className={shared.primary}>From Kathmandu ↓</a><a href="#pokhara" className={shared.secondary}>From Pokhara ↓</a></div></div>
  <figure><TravelPhoto media={dayTripPhotos["australian-camp"]} ratio="landscape" sizes="(max-width: 767px) calc(100vw - 32px), 48vw" priority/><figcaption><PhotoCredit media={dayTripPhotos["australian-camp"]}/></figcaption></figure>
 </header>
 <p className={shared.notice}>Six editorial day-trip ideas, not confirmed packages. Time and effort labels are planning estimates including flexible access; actual schedule, availability, permits, licensed guidance and price must be confirmed. Photos show real locations, not current conditions or hosted trips.</p>
 {["Kathmandu","Pokhara"].map(city=><section className={styles.city} key={city} id={city.toLowerCase()}><p className={styles.tag}>START FROM {city.toUpperCase()}</p><h2>Day trips around {city}</h2><DayTripCards trips={dayTrips.filter(t=>t.city===city)}/></section>)}
 <section className={styles.next}><h2>More than a day to spare?</h2><p>Compare multi-day trekking routes if you have the time for a longer mountain journey.</p><Link className={shared.primary} href="/experiences/trekking">Explore Nepal treks →</Link></section>
 </div></div>;
}
