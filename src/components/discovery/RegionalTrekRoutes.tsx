import Link from "next/link";
import { trekRoutes, type TrekRoute } from "@/data/trek-routes";
import { TrekPhoto } from "@/components/ui/TrekPhoto";
import shared from "./Discovery.module.css";
import styles from "./RegionalTrekRoutes.module.css";

const regionalRoutes: Record<string, {slugs: string[]; intro: string}> = {
  "annapurna-region": {
    slugs: ["poon-hill", "annapurna-base-camp"],
    intro: "Choose between the shorter forest-and-viewpoint trail and the more demanding climb into the Annapurna Sanctuary. Compare time, effort and altitude before choosing.",
  },
  "everest-region": {
    slugs: ["everest-base-camp"],
    intro: "Follow the geography of the Khumbu approach via Namche Bazaar and onward to base camp. Allow time to acclimatize and build flexibility into access and return plans.",
  },
};

export function regionalTreks(destination: string): TrekRoute[] {
  return trekRoutes.filter(route => regionalRoutes[destination]?.slugs.includes(route.slug));
}

export function RegionalTrekRoutes({destination, title}: {destination?: string; title?: string}) {
  const routes = destination ? regionalTreks(destination) : trekRoutes;
  if (!routes.length) return null;
  const intro = destination ? regionalRoutes[destination].intro :
    "Start with real Himalayan routes, from a shorter Annapurna walk to longer high-altitude journeys. Choose by time, terrain and experience, rather than the destination name alone.";
  return <section id="trek-routes" aria-labelledby="regional-treks-heading" className={shared.section}>
    <div className={shared.headingRow}>
      <h2 id="regional-treks-heading">{title ? `Trek routes in the ${title}` : "Five trails to discover in Nepal"}</h2>
      <Link href="/experiences/trekking#compare-treks" className={shared.textLink}>Compare all five routes <span aria-hidden="true">→</span></Link>
    </div>
    <p className={styles.intro}>{intro}</p>
    <div className={`${styles.grid} ${routes.length === 1 ? styles.single : routes.length === 2 ? styles.pair : ""}`}>
      {routes.map(route => <article className={styles.routeCard} key={route.slug}>
        <TrekPhoto slug={route.slug} sizes={routes.length < 3 ? "(max-width: 767px) calc(100vw - 64px), (max-width: 1279px) 45vw, 560px" : "(max-width: 767px) calc(100vw - 64px), (max-width: 1023px) 43vw, 370px"}/>
        <div className={styles.body}>
          <p className={styles.kicker}>{route.region} · Route guide</p>
          <h3>{route.name}</h3>
          <p>{route.reason}</p>
          <dl><div><dt>Time to allow</dt><dd>{route.timeLabel}</dd></div><div><dt>Effort</dt><dd>{route.effortLabel}</dd></div><div><dt>Altitude landmark</dt><dd>{route.landmark}</dd></div></dl>
          <Link className={shared.secondary} href={`/treks/${route.slug}`} prefetch={false}>Read the {route.name} guide <span aria-hidden="true">→</span></Link>
        </div>
      </article>)}
    </div>
    <p className={styles.note}>These are editorial route guides, not operating itineraries or confirmed departures. The photographs show locations on or near the trails. Verify itinerary, conditions and support before booking.</p>
    <div className={styles.planning}><Link href="/guides/choosing-a-nepal-trek" className={shared.textLink}>How to choose a Nepal trek</Link><Link href="/guides/trekking-packing-checklist" className={shared.textLink}>Printable trekking checklist</Link></div>
  </section>;
}
