import Link from "next/link";
import { notFound } from "next/navigation";
import { dayTrips } from "@/data/day-trips";
import { dayTripPhotos } from "@/data/day-trip-photos";
import { TravelPhoto } from "@/components/ui/TravelPhoto";
import { PhotoCredit } from "@/components/ui/PhotoCredit";
import { DayTripCards } from "@/components/discovery/DayTripCards";
import { TravelBreadcrumbs } from "@/components/discovery/TravelPageElements";
import shared from "@/components/discovery/Discovery.module.css";
import styles from "../DayTrips.module.css";
import { pageMetadata } from "@/lib/seo";
const descriptions:Record<string,string>={
 "jamacho":"Plan a Nagarjun Forest and Jamacho day hike from Kathmandu, with official park guide rules, entry fees, walking effort and visitor contacts.",
 "sundarijal":"Discover a Sundarijal forest and waterfall day walk from Kathmandu. Review protected-area entry, guide rules, entry fees and return planning.",
 "nagarkot":"Plan a Nagarkot ridge day trip toward Changu Narayan from Kathmandu, with hill views, heritage stops and practical transfer guidance.",
 "sarangkot":"Explore a Sarangkot morning viewpoint and short hillside walk from Pokhara. Plan the approach, weather, walking effort and return.",
 "peace-pagoda":"Discover the World Peace Pagoda and Phewa Lake from Pokhara on a short day trip, with access, cultural etiquette and travel tips.",
 "australian-camp":"Explore a day hike to Australian Camp in the Annapurna foothills from Pokhara. Plan route access, uphill walking, weather and return.",
};
type Props={params:Promise<{slug:string}>};
export const dynamicParams=false;
export function generateStaticParams(){return dayTrips.map(t=>({slug:t.slug}));}
export async function generateMetadata({params}:Props){
 const {slug}=await params;const t=dayTrips.find(x=>x.slug===slug);
 return t?pageMetadata(t.shortTitle+" day trip, "+t.city,descriptions[slug],"/day-trips/"+slug):{};
}
export default async function DayTripPage({params}:Props){
 const {slug}=await params;const trip=dayTrips.find(t=>t.slug===slug);if(!trip)notFound();
 const media=dayTripPhotos[slug],region=trip.city.toLowerCase(), plan="/plan-your-trip?experience="+encodeURIComponent(trip.title);
 const related=dayTrips.filter(t=>t.city===trip.city&&t.slug!==slug);
 return <div className={`${shared.page} ${styles.detail}`}><div className={shared.wrap}>
  <TravelBreadcrumbs items={[{label:"Day trips",href:"/day-trips"},{label:trip.city,href:`/day-trips#${region}`},{label:trip.shortTitle}]}/>
  <header className={styles.hero}>
   <div><p className={styles.tag}>{trip.city.toUpperCase()} · DAY TRIP GUIDE</p><h1>{trip.title}</h1><p>{trip.intro}</p><div className={styles.heroActions}><a href="#day-outline" className={shared.primary}>Explore the day ↓</a><Link href={plan} className={shared.secondary}>Plan this outing →</Link></div></div>
   <figure><TravelPhoto media={media} ratio="landscape" sizes="(max-width: 767px) calc(100vw - 32px), 48vw" priority/><figcaption><PhotoCredit media={media}/></figcaption></figure>
  </header>
  <dl className={shared.factGrid}><div><dt>Based in</dt><dd>{trip.city}</dd></div><div><dt>Time to allow</dt><dd>{trip.time}</dd></div><div><dt>Effort</dt><dd>{trip.effort}</dd></div><div><dt>Theme</dt><dd>{trip.theme}</dd></div></dl>
  <p className={shared.notice}>An editorial planning guide, not a confirmed tour or bookable itinerary. The photo documents the location, not current conditions. Rates, access, route and arrangements must be confirmed.</p>
  {trip.parkEntry&&<div className={styles.entryAlert}><strong>Before you set off</strong><p>{trip.parkEntry.rule} <a href="#access" className={shared.textLink}>See entry fees and official contact</a></p></div>}
  <div className={shared.detailLayout}><div className={shared.article}>
   <nav className={shared.contents} aria-label="Day trip sections"><a href="#highlights">Highlights</a><a href="#day-outline">Day outline</a><a href="#access">Access &amp; permits</a><a href="#prepare">Prepare</a><a href="#references">Sources</a></nav>
   <section id="highlights"><h2>What makes this day special</h2><ul>{trip.highlights.map(h=><li key={h}>{h}</li>)}</ul></section>
   <section id="day-outline"><h2>How the day might unfold</h2><p>Broad planning stages, not a fixed departure time or exact walking schedule. Confirm the actual route with a qualified local operator.</p><ol className={styles.stages}>{trip.outline.map((s,i)=><li key={s.title}><b aria-hidden="true">{String(i+1).padStart(2,"0")}</b><div><h3>{s.title}</h3><p>{s.body}</p></div></li>)}</ol></section>
   <section id="access"><h2>Access, entry &amp; permissions</h2><p>{trip.access}</p>
    {trip.parkEntry&&<div className={styles.entryDetails}><h3>Park admission</h3><p>Official per-person fee for each day and entry, checked {trip.parkEntry.reviewed}. These are park charges, not an AweEscapes package price.</p><dl className={styles.entryRates}>{trip.parkEntry.rates.map(rate=><div key={rate.visitor}><dt>{rate.visitor}</dt><dd>{rate.fee}</dd></div>)}</dl><p>Guide costs, entrance hours, trail access and guide availability must be confirmed separately before the visit.</p><div className={styles.entryLinks}><a className={shared.textLink} href={trip.parkEntry.feeSource.href}>Official rates and guide rule</a><a className={shared.textLink} href={trip.parkEntry.contact.href}>Park contact page</a></div><h3>Contact the park office</h3><p>Confirm the authorized visitor entrance, required ID, guide arrangements and exit time with park staff.</p><div className={styles.entryLinks}>{trip.parkEntry.phones.map(phone=><a key={phone.href} className={shared.textLink} href={phone.href}>{phone.label}</a>)}</div></div>}
   </section>
   <section id="prepare"><h2>Before you go</h2><ul>{trip.cautions.map(c=><li key={c}>{c}</li>)}</ul><p>Confirm the pickup and return, guide requirements, transport, permits, any meals, equipment, full cost and weather cancellation plan. No inclusions or prices are confirmed by AweEscapes.</p></section>
   <section id="references"><h2>Official planning references</h2><p>Reviewed 1 January 2027; confirm access for your visit.</p><ul>{trip.sources.map(s=><li key={s.href}><a className={shared.textLink} href={s.href}>{s.label} ↗</a></li>)}</ul></section>
  </div><aside className={shared.side}><h2>Make a day of it.</h2><p>Start a trip outline with {trip.title} selected. No customer information is sent in this preview.</p><Link href={plan} className={shared.primary}>Plan this outing</Link><p><Link href={`/day-trips#${region}`} className={shared.textLink}>All day trips from {trip.city} →</Link></p></aside></div>
  <section className={styles.city}><h2>More from {trip.city}</h2><DayTripCards trips={related}/></section>
  <nav className={styles.mobileAction} aria-label="Quick day trip actions"><Link href={`/day-trips#${region}`} className={shared.secondary}>Other day trips</Link><Link href={plan} className={shared.primary}>Plan this outing</Link></nav>
 </div></div>
}
