import Link from "next/link";
import { trekRoutes } from "@/data/trek-routes";
import { TrekPhoto } from "@/components/ui/TrekPhoto";
import styles from "@/app/home.module.css";

const featuredSlugs = ["poon-hill", "langtang-valley", "everest-base-camp"];
const featured = featuredSlugs.map(slug => trekRoutes.find(route => route.slug === slug)!);
const more = trekRoutes.filter(route => !featuredSlugs.includes(route.slug));

export function FeaturedTrekRoutes() {
  return (
    <section className={`${styles.section} ${styles.featuredSection}`} id="find-a-trek" aria-labelledby="featured-trek-heading">
      <div className={styles.sectionHeading}>
        <h2 id="featured-trek-heading">Find a trek that fits</h2>
        <Link prefetch={false} className={styles.textLink} href="/experiences/trekking#compare-treks">Compare all five <span aria-hidden="true">→</span></Link>
      </div>
      <p className={styles.explorerIntro}>From a shorter hill walk to a longer Himalayan adventure, explore real routes by time and effort. These are planning guides, not bookable departures. Allow for access, conditions and acclimatization.</p>
      <div className={styles.featuredRouteGrid}>
        {featured.map(route => (
          <article className={styles.featuredRoute} key={route.slug}>
            <TrekPhoto slug={route.slug} sizes="(max-width: 767px) calc(100vw - 58px), (max-width: 1023px) calc((100vw - 174px) / 3), (max-width: 1351px) calc((100vw - 198px) / 3), 385px" />
            <div className={styles.featuredRouteBody}>
              <p className={styles.routeRegion}>{route.region} · Route guide</p>
              <h3>{route.name}</h3>
              <dl>
                <div><dt>Time to allow</dt><dd>{route.timeLabel}</dd></div>
                <div><dt>Effort</dt><dd>{route.effortLabel}</dd></div>
              </dl>
              <p>{route.reason}</p>
              <Link className={styles.outline} href={`/treks/${route.slug}`} prefetch={false}>Explore {route.name} <span aria-hidden="true">→</span></Link>
            </div>
          </article>
        ))}
      </div>
      <div className={styles.moreRoutes}>
        <h3>Two more routes to discover</h3>
        <div>
          {more.map(route => <Link href={`/treks/${route.slug}`} key={route.slug} prefetch={false}><strong>{route.name} <span aria-hidden="true">→</span></strong><span>{route.effortLabel}</span></Link>)}
        </div>
      </div>
      <div className={styles.allTrips}><Link prefetch={false} href="/experiences/trekking#compare-treks" className={styles.primary}>Compare all five routes <span aria-hidden="true">→</span></Link></div>
      <p className={styles.routeDisclosure}>The photographs show locations on or near each route, not AweEscapes operating trips. Check the detailed guide before making a plan.</p>
    </section>
  );
}
