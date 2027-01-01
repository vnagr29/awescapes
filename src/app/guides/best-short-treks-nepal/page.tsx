import Link from "next/link";
import { TravelBreadcrumbs, PlanningInvitation } from "@/components/discovery/TravelPageElements";
import shared from "@/components/discovery/Discovery.module.css";
import styles from "../nepal-trekking-seasons-permits/Seasons.module.css";
import { dayTrips } from "@/data/day-trips";
import { trekRoutes, trekSources } from "@/data/trek-routes";
import { pageMetadata } from "@/lib/seo";

const path = "/guides/best-short-treks-nepal";
export const metadata = pageMetadata("Best short treks in Nepal for beginners", "Compare day hikes near Kathmandu and Pokhara, Poon Hill and longer beginner options. Choose by time, effort, altitude, trail access and permits.", path);
const shortWalks = [
  { slug:"jamacho", reason:"Forest and a sustained uphill walk. Allow for controlled park access and a mandatory nature guide for international and SAARC visitors." },
  { slug:"sundarijal", reason:"Woodland and watercourses; confirm authorized public trails and the same park guide rule." },
  { slug:"nagarkot", reason:"A ridge and heritage walk; plan road transfers and allow for mixed walking surfaces." },
  { slug:"sarangkot", reason:"Flexible viewpoint visit or hillside walk; suited to a free morning, weather permitting." },
  { slug:"peace-pagoda", reason:"A flexible lakeside hill visit with steps, rather than a full trek." },
  { slug:"australian-camp", reason:"A foothill day hike near Pokhara; check exact approach, effort and any applicable permits." },
];
const multiDay = [
  { slug:"poon-hill", access:"Pokhara + road transfer", advice:"The first multi-day option to compare. Forest paths and mountain views, but substantial stairs and a 3,210 m landmark make preparation important." },
  { slug:"langtang-valley", access:"Kathmandu + road to Syabrubesi", advice:"A longer valley journey; a step up in effort and altitude. Keep separate road days and avoid adding high ridge walks without assessing suitability." },
  { slug:"annapurna-base-camp", access:"Pokhara + road transfer", advice:"A demanding ascent into the Annapurna Sanctuary, not a quick substitute for Poon Hill. Allow adequate walking days and gradual ascent." },
];

export default function BeginnerTreks() {
  return <div className={shared.page}><div className={shared.wrap}>
    <TravelBreadcrumbs items={[{label:"Travel guides",href:"/guides"},{label:"Nepal",href:"/guides/nepal"},{label:"Short treks for beginners"}]}/>
    <header className={styles.hero}><div><p className={styles.kicker}>FIELD NOTES · YOUR FIRST TREK</p><h1>Best short treks in Nepal for beginners</h1><p className={styles.lede}>If you have one free day, start with a hill walk near Kathmandu or Pokhara. For several walking days, compare Ghorepani and Poon Hill. Langtang and Annapurna Base Camp demand more time, effort and altitude preparation.</p><div className={shared.actions}><a className={shared.primary} href="#day-hikes">One-day hikes</a><a className={shared.secondary} href="#multi-day">Multi-day treks</a></div></div><aside className={styles.heroAside}><p className={styles.tag}>CHOOSE BY TIME</p><h2>Walking days ≠ total holiday days.</h2><p>Leave room for arrival, transfers, weather and recovery. A short holiday is not a reason to compress necessary rest or acclimatization.</p><Link href="/guides/nepal-trekking-arrival">Plan the travel days →</Link></aside></header>
    <p className={shared.notice}>Original editorial preview · Route references reviewed 1 January 2027. These are route ideas and comparison guidance, not bookable packages, verified departure dates or a fitness assessment.</p>
    <section id="day-hikes" className={styles.section}><p className={styles.kicker}>01 · ONE FREE DAY</p><h2>Six short walks near Kathmandu and Pokhara</h2><div className={styles.routeList}>{shortWalks.map(item=>{const trip=dayTrips.find(t=>t.slug===item.slug)!;return <article className={styles.route} key={item.slug}><div><p className={styles.kicker}>{trip.city} · {trip.time}</p><h3><Link href={`/day-trips/${trip.slug}`}>{trip.shortTitle} →</Link></h3><p>{trip.effort}</p></div><div><p>{item.reason}</p><p>{trip.access}</p></div><ul className={styles.refs}><li><a href={trip.sources[0].href}>Official visitor reference</a></li><li><Link href={`/day-trips/${trip.slug}`}>Plan the day</Link></li></ul></article>})}</div></section>
    <section id="multi-day" className={styles.section}><p className={styles.kicker}>02 · SEVERAL DAYS OR MORE</p><h2>Compare three multi-day options</h2><div className={styles.routeList}>{multiDay.map(item=>{const route=trekRoutes.find(t=>t.slug===item.slug)!;return <article className={styles.route} key={route.slug}><div><p className={styles.kicker}>{item.access}</p><h3><Link href={`/treks/${route.slug}`}>{route.name} →</Link></h3><p>{route.timeLabel}</p></div><div><p><strong>{route.landmark} · {route.effortLabel}</strong></p><p>{item.advice}</p></div><ul className={styles.refs}><li><Link href={`/guides/nepal-trekking-seasons-permits#${route.slug}`}>Permit checks</Link></li><li><a href={route.source}>Tourism Board reference</a></li></ul></article>})}</div><p>Everest Base Camp and Manaslu Circuit usually need considerably more time and high-altitude preparation. <Link href="/experiences/trekking#compare-treks">Compare all five routes</Link> rather than forcing an ambitious itinerary into a short visit.</p></section>
    <section className={styles.section} id="before-you-go"><p className={styles.kicker}>03 · BEFORE YOU GO</p><h2>What makes a first trek manageable?</h2><ul className={styles.confirm}><li>Choose terrain and ascent that fit your current walking experience, not just the advertised trip duration. Compare <Link href="/guides/solo-or-group-trekking-nepal">solo and small-group travel styles</Link> before committing.</li><li>Confirm exact walking stages, overnight altitudes and transport with a qualified local operator.</li><li>Check guide and permit rules for your route and nationality, including national-park requirements.</li><li>Allow extra time for poor weather, safe descent, road transfers and any necessary acclimatization.</li><li>Use the <Link href="/guides/trekking-packing-checklist">packing checklist</Link> and <Link href="/guides/trek-quote-worksheet">printable quote worksheet</Link> to compare arrangements before paying.</li></ul></section>
    <section className={styles.section}><h2>Official planning references</h2><ul className={styles.sources}><li><a href="https://ntb.gov.np/en/hiking">Nepal Tourism Board · Kathmandu hiking</a></li><li><a href="https://ntb.gov.np/en/hiking-in-pokhara">Nepal Tourism Board · Pokhara hiking</a></li><li><a href={trekSources.destinations}>Nepal Tourism Board · trekking destinations</a></li><li><a href={trekSources.altitude}>CDC altitude-travel guidance</a></li><li><a href="https://snnp.gov.np/pages/fees/">Shivapuri Nagarjun National Park · entry fees and guides</a></li></ul></section>
    <PlanningInvitation title="Find a trail that fits your time." description="Compare the routes before choosing arrangements." href="/experiences/trekking#compare-treks" label="Compare Nepal treks"/>
  </div></div>;
}
