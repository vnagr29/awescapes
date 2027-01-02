"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { trekRoutes, trekSources, trekInterests, isTrekInterest, type TrekInterest } from "@/data/trek-routes";
import styles from "./TrekRouteFinder.module.css";
import { TrekPhoto } from "@/components/ui/TrekPhoto";

const shortlistLimit = 3;

function readShortlist(search: string) {
  const slugs = (new URLSearchParams(search).get("shortlist") ?? "").split(",");
  return [...new Set(slugs.filter(slug => trekRoutes.some(route => route.slug === slug)))].slice(0, shortlistLimit);
}

export function TrekRouteFinder() {
  const [time, setTime] = useState("any");
  const [region, setRegion] = useState("any");
  const [effort, setEffort] = useState("any");
  const [interest, setInterest] = useState<TrekInterest | "any">("any");
  const [selected, setSelected] = useState<string[]>([]);
  const [origin, setOrigin] = useState("");
  const [copyMessage, setCopyMessage] = useState("");
  useEffect(() => {
    setOrigin(window.location.origin);
    const search = window.location.search;
    setSelected(readShortlist(search));
    const requestedInterest = new URLSearchParams(search).get("interest");
    setInterest(isTrekInterest(requestedInterest) ? requestedInterest : "any");
  }, []);
  const shortlist = selected.flatMap(slug => trekRoutes.filter(route => route.slug === slug));
  const shareUrl = origin && selected.length
    ? origin + "/experiences/trekking?" + new URLSearchParams({ shortlist: selected.join(",") }).toString() + "#trek-shortlist"
    : "";
  function toggleRoute(slug: string) {
    setCopyMessage("");
    setSelected(previous => previous.includes(slug)
      ? previous.filter(item => item !== slug)
      : previous.length < shortlistLimit ? [...previous, slug] : previous);
  }
  function clearShortlist() { setSelected([]); setCopyMessage(""); }
  async function copyShortlist() {
    try {
      if (!navigator.clipboard?.writeText) throw new Error("Clipboard unavailable");
      await navigator.clipboard.writeText(shareUrl);
      setCopyMessage("Link copied. Share it with anyone you want to plan with.");
    } catch {
      setCopyMessage("Copy the link from the field below.");
    }
  }
  function resetFilters() { setTime("any"); setEffort("any"); setInterest("any"); setRegion("any"); }
  const matching = trekRoutes.filter(route => (region === "any" || route.region === region) && (time === "any" || route.time === time) && (effort === "any" || route.effort === effort) && (interest === "any" || route.interests.includes(interest)));
  return <section id="compare-treks" className={styles.section} aria-labelledby="trek-compare-heading">
    <p className={styles.eyebrow}>Find your kind of mountain</p>
    <h2 id="trek-compare-heading">Five trails. Where would you start?</h2>
    <p className={styles.intro}>Compare real Nepal trekking routes before making a plan. These are route guides, not bookable departures or a fitness assessment. Time bands are broad planning estimates, not minimum safe durations. The photographs show real locations along or near the routes, credited to their creators; they do not depict AweEscapes trips.</p>
    <p className={styles.filterNote}><Link className={styles.jumpShortlist} href="/day-trips">Only one day? Find short hikes from Kathmandu or Pokhara →</Link></p>
    <div className={styles.filters} aria-label="Filter route guides" role="group">
      <label>Mountain region<select disabled={!origin} value={region} onChange={event=>setRegion(event.target.value)}><option value="any">All regions</option>{Array.from(new Set(trekRoutes.map(route=>route.region))).map(name=><option key={name} value={name}>{name === "Khumbu" ? "Everest / Khumbu" : name}</option>)}</select></label>
      <label>Time on your hands<select disabled={!origin} value={time} onChange={event => setTime(event.target.value)}>
        <option value="any">Any duration</option><option value="short">Several walking days</option><option value="week">Around a week or longer</option><option value="long">Two weeks or more</option>
      </select></label>
      <label>Type of effort<select disabled={!origin} value={effort} onChange={event => setEffort(event.target.value)}>
        <option value="any">All levels</option><option value="intro">Introductory</option><option value="strong">Demanding multi-day</option><option value="advanced">High-altitude endurance</option>
      </select></label>
      <label>What draws you in?<select disabled={!origin} value={interest} onChange={event => setInterest(event.target.value as TrekInterest | "any")}>
        <option value="any">All route characters</option>
        {Object.entries(trekInterests).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
      </select></label>
      <button type="button" disabled={!origin} onClick={resetFilters}>Reset filters</button>
    </div>
    <p className={styles.filterNote}>Filters describe route character and broad planning bands, not your fitness or a safe itinerary. Combine them or reset to see all five routes. Shortlist choices stay selected when hidden by filters. Linked route interests appear here when JavaScript is enabled; all five guides remain available without it.</p>
    <section id="trek-shortlist" className={`${styles.shortlist} ${selected.length ? styles.printReady : ""}`} aria-labelledby="shortlist-heading">
      <div className={styles.shortlistHeader}>
        <div><p className={styles.eyebrow}>MAKE A SHORTLIST</p><h3 id="shortlist-heading">Your trekking shortlist</h3>
          <p role="status" aria-live="polite">{origin ? `${selected.length} of ${shortlistLimit} routes selected.${selected.length === shortlistLimit ? " Remove a route to add another." : " Pick routes below to compare."}` : "Interactive selection requires JavaScript. All five route guides are available below."}</p>
        </div>
        {selected.length > 0 && <button type="button" className={styles.clear} onClick={clearShortlist}>Clear shortlist</button>}
      </div>
      {shortlist.length > 0 ? <>
        <p className={styles.shortlistNote}>Planning ideas, not confirmed itineraries, availability or a fitness assessment. Compare the time allowance and effort, then read each route's safety and access guidance before choosing.</p>
        <div className={styles.shortlistGrid}>
          {shortlist.map(route => <article className={styles.shortlistCard} key={route.slug}>
            <p className={styles.region}>{route.region}</p><h4>{route.name}</h4>
            <dl><div><dt>Time to allow</dt><dd>{route.timeLabel}</dd></div><div><dt>Effort</dt><dd>{route.effortLabel}</dd></div><div><dt>Altitude landmark</dt><dd>{route.landmark}</dd></div><div><dt>Season to investigate</dt><dd>{route.season}</dd></div></dl>
            <p className={styles.consideration}>{route.consideration}</p>
            <div className={styles.shortlistActions}><Link href={`/treks/${route.slug}`}>Read route guide →</Link><button type="button" onClick={()=>toggleRoute(route.slug)} aria-label={`Remove ${route.name} from shortlist`}>Remove</button></div>
          </article>)}
        </div>
        <p className={styles.shortlistNote}>Before committing, verify the route, overnight elevations, permits, licensed guide, insurance, access and evacuation arrangements. <Link href="/guides/nepal-trekking-seasons-permits">Check season and permit guidance</Link> and <Link href="/guides/nepal-trekking-arrival">plan trail access</Link>.</p>
        <div className={styles.share}>
          <div className={styles.shareButtons}><button type="button" onClick={copyShortlist} className={styles.copy}>Copy share link</button><button type="button" onClick={()=>window.print()}>Print shortlist</button></div>
          <label>Share this shortlist (route choices only)<input type="url" readOnly value={shareUrl} onFocus={event=>event.currentTarget.select()}/></label>
          <p className={styles.shortlistNote}>The link contains route names only. No account, contact details, booking or saved profile. Copy the link to keep your selection; it is not otherwise stored.</p>
          <p className={styles.copyStatus} role="status">{copyMessage}</p>
        </div>
        <p className={styles.printLink}>AweEscapes website preview · Reopen this shortlist: {shareUrl}</p>
      </> : origin ? <p className={styles.shortlistNote}>Choose up to three of the five route guides below. Compare their practical details here, then copy a link or print a planning copy. Your choices stay on this page until you leave.</p> : null}
    </section>
    <p className={styles.result} role="status">{matching.length} {matching.length === 1 ? "route" : "routes"} to explore</p>
    {!matching.length && <div className={styles.empty}><p>No routes match these filters. Try changing the region, route character, time band or effort level. Never shorten a trek just to match your calendar.</p><button type="button" onClick={resetFilters}>Show all routes</button></div>}
    {origin && selected.length > 0 && <a className={styles.jumpShortlist} href="#trek-shortlist">View shortlist ({selected.length}) ↑</a>}
    <div className={styles.grid}>
      {matching.map(route => <article className={styles.card} key={route.name}>
        <TrekPhoto slug={route.slug} sizes="(max-width: 767px) calc(100vw - 66px), (max-width: 1023px) calc((100vw - 174px) / 2), (max-width: 1295px) calc((100vw - 206px) / 2), 545px"/><p className={styles.region}>{route.region}</p><h3>{route.name}</h3>
        <p className={styles.route}>{route.route}</p>
        <ul className={styles.interests} aria-label="Route character">{route.interests.map(item => <li key={item}>{trekInterests[item]}</li>)}</ul>
        <dl><div><dt>Time to allow</dt><dd>{route.timeLabel}</dd></div><div><dt>Effort</dt><dd>{route.effortLabel}</dd></div><div><dt>Altitude landmark</dt><dd>{route.landmark}</dd></div><div><dt>Season to investigate</dt><dd>{route.season}</dd></div></dl>
        <p>{route.reason}</p><p className={styles.consideration}>{route.consideration}</p>
        {origin && <div className={styles.selectRow}><button type="button" className={styles.selectRoute} aria-pressed={selected.includes(route.slug)} aria-label={`Shortlist route: ${route.name}`} disabled={!selected.includes(route.slug) && selected.length >= shortlistLimit} onClick={()=>toggleRoute(route.slug)}>{selected.includes(route.slug) ? "✓ Shortlist route" : "+ Shortlist route"}</button>{selected.includes(route.slug) && <a className={styles.jumpShortlist} href="#trek-shortlist">View shortlist ↑</a>}</div>}
        <div className={styles.actions}><Link href={`/treks/${route.slug}`} className={styles.action}>Explore route guide →</Link><a href={route.source}>Destination reference</a></div>
      </article>)}
    </div>
    <aside className={styles.safety}><h3>Before you choose a route</h3><p>All high-altitude journeys need an appropriate acclimatization plan. Do not ascend with altitude illness symptoms; if symptoms worsen while resting, descend and seek help. Check current guide, TIMS, protected-area and restricted-area permit requirements for your exact route. Verify insurance covering trek altitude and evacuation with your provider.</p><p><Link href="/guides/nepal-trekking-seasons-permits">Compare trekking seasons and route-specific permit checks →</Link></p><p><Link href="/guides/nepal-trekking-seasons-permits#insurance">Travel insurance and evacuation checklist →</Link></p><p><Link href="/guides/nepal-trekking-arrival">Plan arrival and route transfers →</Link></p><p><Link href="/faqs#choosing">Questions before choosing your trek →</Link></p><ul><li><a href={trekSources.altitude}>CDC altitude travel guidance</a></li><li><a href={trekSources.permits}>Nepal Tourism Board: TIMS and guide requirements</a></li><li><a href={trekSources.restricted}>Nepal Tourism Board: restricted-area permits</a></li></ul></aside>
  </section>;
}
