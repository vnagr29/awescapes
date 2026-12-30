"use client";

import { useState } from "react";
import Link from "next/link";
import { trekRoutes, trekSources } from "@/data/trek-routes";
import styles from "./TrekRouteFinder.module.css";
import { TrekPhoto } from "@/components/ui/TrekPhoto";

export function TrekRouteFinder() {
  const [time, setTime] = useState("any");
  const [effort, setEffort] = useState("any");
  const matching = trekRoutes.filter(route => (time === "any" || route.time === time) && (effort === "any" || route.effort === effort));
  return <section id="compare-treks" className={styles.section} aria-labelledby="trek-compare-heading">
    <p className={styles.eyebrow}>Find your kind of mountain</p>
    <h2 id="trek-compare-heading">Five trails. Where would you start?</h2>
    <p className={styles.intro}>Compare real Nepal trekking routes before making a plan. These are route guides, not bookable departures or a fitness assessment. Time bands are broad planning estimates, not minimum safe durations. The photographs show real locations along or near the routes, credited to their creators; they do not depict AweEscapes trips.</p>
    <div className={styles.filters}>
      <label>Time on your hands<select value={time} onChange={event => setTime(event.target.value)}>
        <option value="any">Any duration</option><option value="short">Several walking days</option><option value="week">Around a week or longer</option><option value="long">Two weeks or more</option>
      </select></label>
      <label>Type of effort<select value={effort} onChange={event => setEffort(event.target.value)}>
        <option value="any">All levels</option><option value="intro">Introductory</option><option value="strong">Demanding multi-day</option><option value="advanced">High-altitude endurance</option>
      </select></label>
      <button type="button" onClick={() => {setTime("any");setEffort("any");}}>Reset filters</button>
    </div>
    <p className={styles.result} role="status">{matching.length} {matching.length === 1 ? "route" : "routes"} to explore</p>
    {!matching.length && <div className={styles.empty}><p>No routes match both filters. Try a different time band or effort level. Never shorten a trek just to match your calendar.</p><button type="button" onClick={() => {setTime("any");setEffort("any");}}>Show all routes</button></div>}
    <div className={styles.grid}>
      {matching.map(route => <article className={styles.card} key={route.name}>
        <TrekPhoto slug={route.slug} sizes="(max-width: 767px) calc(100vw - 66px), (max-width: 1023px) calc((100vw - 174px) / 2), (max-width: 1295px) calc((100vw - 206px) / 2), 545px"/><p className={styles.region}>{route.region}</p><h3>{route.name}</h3>
        <p className={styles.route}>{route.route}</p>
        <dl><div><dt>Time to allow</dt><dd>{route.timeLabel}</dd></div><div><dt>Effort</dt><dd>{route.effortLabel}</dd></div><div><dt>Altitude landmark</dt><dd>{route.landmark}</dd></div><div><dt>Season to investigate</dt><dd>{route.season}</dd></div></dl>
        <p>{route.reason}</p><p className={styles.consideration}>{route.consideration}</p>
        <div className={styles.actions}><Link href={`/treks/${route.slug}`} className={styles.action}>Explore route guide →</Link><a href={route.source}>Destination reference</a></div>
      </article>)}
    </div>
    <aside className={styles.safety}><h3>Before you choose a route</h3><p>All high-altitude journeys need an appropriate acclimatization plan. Do not ascend with altitude illness symptoms; if symptoms worsen while resting, descend and seek help. Check current guide, TIMS, protected-area and restricted-area permit requirements for your exact route. Verify insurance covering trek altitude and evacuation with your provider.</p><p><Link href="/guides/nepal-trekking-seasons-permits">Compare trekking seasons and route-specific permit checks →</Link></p><p><Link href="/guides/nepal-trekking-arrival">Plan arrival and route transfers →</Link></p><p><Link href="/faqs#choosing">Questions before choosing your trek →</Link></p><ul><li><a href={trekSources.altitude}>CDC altitude travel guidance</a></li><li><a href={trekSources.permits}>Nepal Tourism Board: TIMS and guide requirements</a></li><li><a href={trekSources.restricted}>Nepal Tourism Board: restricted-area permits</a></li></ul></aside>
  </section>;
}
