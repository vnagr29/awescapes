import Link from "next/link";
import { notFound } from "next/navigation";
import { pageMetadata } from "@/lib/seo";
import { trekRoutes, trekSources, trekInterests } from "@/data/trek-routes";
import { trekEditorials } from "@/data/trek-editorials";
import { trekAltitude, alternateManasluSource } from "@/data/trek-altitude";
import { trekAlternatives } from "@/data/trek-alternatives";
import { trekQuestions } from "@/data/trek-questions";
import { TravelBreadcrumbs, PlanningInvitation } from "@/components/discovery/TravelPageElements";
import shared from "@/components/discovery/Discovery.module.css";
import styles from "./TrekDetail.module.css";
import { documentaryMedia } from "@/data/homepage-media";
import { TravelPhoto } from "@/components/ui/TravelPhoto";
import { PhotoCredit } from "@/components/ui/PhotoCredit";
import { TrekPhoto } from "@/components/ui/TrekPhoto";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() { return trekRoutes.map(route => ({slug:route.slug})); }
export async function generateMetadata({params}:Props) {
  const {slug} = await params;
  const route = trekRoutes.find(item => item.slug === slug);
  const editorial = trekEditorials[slug];
  if (!route || !editorial) return {};
  return pageMetadata(`${route.name}: trek guide & preparation`, `${route.reason} Compare time, altitude, route stages, permits and planning advice.`, `/treks/${slug}`);
}
export default async function TrekDetail({params}:Props) {
  const {slug} = await params;
  const route = trekRoutes.find(item => item.slug === slug);
  const editorial = trekEditorials[slug];
  if (!route || !editorial) notFound();
  const regionDestination = route.region === "Annapurna" ? { path: "/destinations/nepal/annapurna-region", label: "Explore the Annapurna region" } : route.region === "Khumbu" ? { path: "/destinations/nepal/everest-region", label: "Explore the Everest region" } : { path: "/destinations/nepal", label: "Explore other Nepal destinations" };
  const plan = `/plan-your-trip?experience=${encodeURIComponent(route.name)}`;
  const altitude = trekAltitude[slug];
  const alternatives = trekAlternatives[slug].map(item => ({...item, route:trekRoutes.find(candidate=>candidate.slug===item.slug)!}));
  const otherRoutes = trekRoutes.filter(item => item.slug!==slug && !alternatives.some(alternate=>alternate.slug===item.slug));
  const altitudeReferences = Array.from(new Map([...altitude.points.map(point=>point.source), ...(slug==="manaslu-circuit" ? [alternateManasluSource] : [])].map(source=>[source.href,source])).values());
  return <div className={shared.page}><div className={shared.wrap}>
    <TravelBreadcrumbs items={[{label:"Trekking",href:"/experiences/trekking"},{label:route.name}]} />
    <header className={styles.hero}>
      <div className={styles.heroCopy}><p className={styles.kicker}>NEPAL · {route.region.toUpperCase()} · ROUTE GUIDE</p><h1>{route.name}</h1><p className={styles.subtitle}>{editorial.subtitle}</p><p>{editorial.intro}</p><div className={shared.actions}><Link prefetch={false} href={plan} className={shared.primary}>Plan around this trek</Link><Link prefetch={false} href="#route-stages" className={shared.secondary}>Explore the route</Link></div></div>
      <TrekPhoto slug={route.slug} priority/>
    </header>
    <div className={styles.heroFacts}><div className={styles.heroLine} aria-hidden="true"><span>↑</span> TREK ORIENTATION</div><dl><div><dt>Time to allow</dt><dd>{route.timeLabel}</dd></div><div><dt>Effort</dt><dd>{route.effortLabel}</dd></div><div><dt>Altitude landmark</dt><dd>{route.landmark}</dd></div><div><dt>Season to investigate</dt><dd>{route.season}</dd></div></dl><p>{editorial.landmarkNote}</p></div>
    <nav aria-label="Explore similar route characters" className={styles.interestLinks}>
      <p>Explore more trails by interest</p>
      <ul>{route.interests.map(interest=><li key={interest}><Link href={`/experiences/trekking?interest=${interest}#compare-treks`} prefetch={false}>{trekInterests[interest]} →</Link></li>)}</ul>
    </nav>
    <p className={shared.notice}>Editorial preview of a real trekking route, not an operating itinerary or bookable package. No departures, inclusions, prices, or availability are confirmed. The credited photograph documents a location on or near the route, not an AweEscapes operating trip.</p>
    <div className={styles.layout}>
      <div className={styles.body} role="region" aria-label="Route guide">
        <nav aria-label="On this route" className={styles.contents}><p>Jump to the good stuff</p><a href="#route-stages">Route stages</a><a href="#altitude-orientation">Altitude</a><a href="#fit">Is it for me?</a><a href="#prepare">Prepare</a><a href="#quote">Quote checklist</a><a href="#questions">FAQs</a><a href="#sources">Sources</a><a href="#alternatives">Compare trails</a></nav>
        <section id="route-stages"><p className={styles.kicker}>THE WALK</p><h2>How the route unfolds</h2><p>Broad geographic stages, not fixed days or navigation directions. A qualified operator must plan actual overnight elevations, access, acclimatization and contingencies.</p><ol className={styles.stages}>{editorial.stages.map((stage,index)=><li key={stage.title}><span aria-hidden="true">{String(index+1).padStart(2,"0")}</span><div><h3>{stage.title}</h3><p>{stage.detail}</p></div></li>)}</ol></section>
        <section id="altitude-orientation">
          <p className={styles.kicker}>GET THE SCALE</p><h2>Selected altitude landmarks</h2>
          <p>These approximate elevations help you understand the mountain setting. They are selected points, not a continuous elevation profile, a day-by-day route, or sleeping heights.</p>
          <figure className={styles.altitudeFigure} aria-labelledby="altitude-caption">
            <figcaption id="altitude-caption">Elevation above sea level <span>0–6,000 m scale</span></figcaption>
            <ul className={styles.altitudePoints}>{altitude.points.map(point=><li key={point.name}>
              <div className={styles.altitudeLabel}><div><strong>{point.name}</strong><span>{point.kind}</span></div><b>≈ {point.metres.toLocaleString("en-US")} m</b></div>
              <div className={styles.altitudeTrack} aria-hidden="true"><div style={{width:`${point.metres/6000*100}%`}}/></div>
            </li>)}</ul>
            <p className={styles.altitudeNote}>{altitude.note}</p>
            <p className={styles.altitudeSources}>Elevation references, checked 31 December 2026:</p><ul className={styles.altitudeReferences}>{altitudeReferences.map(source=><li key={source.href}><a href={source.href}>{source.label}</a></li>)}</ul>
          </figure>
          <div className={styles.askPanel}><h3>Ask about the nights, not just the high point.</h3><p>{altitude.question}</p><p>Have your operator explain the starting point, each planned sleeping altitude, acclimatization breaks and descent options. Do not use the gaps between these bars as daily ascent targets. <a href={trekSources.altitude}>Read altitude-health guidance.</a></p></div>
        </section>
        <section id="fit"><p className={styles.kicker}>CHOOSE WELL</p><h2>Is this trek for you?</h2><p className={styles.best}>{editorial.bestFor}</p><div className={styles.tradeoffs}>{editorial.tradeoffs.map(item=><article key={item.title}><h3>{item.title}</h3><p>{item.detail}</p></article>)}</div><p><strong>Access: </strong>{editorial.access}</p><p><a href="#alternatives">Not quite sure? Compare this route with two alternatives →</a></p>{slug==="annapurna-base-camp"&&<figure className={styles.contextPhoto}><TravelPhoto media={documentaryMedia.annapurnaSnow} ratio="editorial" sizes="(max-width: 767px) calc(100vw - 32px), 460px"/><figcaption><PhotoCredit media={documentaryMedia.annapurnaSnow}/><p>This historical photograph shows the trail following snowfall, not its current conditions. Ask about actual weather, terrain and equipment for your dates.</p></figcaption></figure>}</section>
        <section id="prepare"><p className={styles.kicker}>THE PRACTICAL STUFF</p><h2>Before you set off</h2><h3>Preparation checklist</h3><ul className={styles.checklist}>{editorial.checklist.map(item=><li key={item}>{item}</li>)}</ul><p><Link prefetch={false} href="/guides/trekking-packing-checklist">Open the printable trekking packing checklist →</Link></p><p><Link prefetch={false} href="/guides/best-short-treks-nepal#prepare-fitness">Prepare your walking experience and gear →</Link></p><h3>Permits and guides</h3><p>{editorial.permits} Requirements may change; check official sources before booking.</p><p><Link prefetch={false} href={`/guides/nepal-trekking-seasons-permits#${route.slug}`}>Season and permit checks for this route →</Link></p><h3>Getting to the trail</h3><p><Link prefetch={false} href={`/guides/nepal-trekking-arrival#${route.slug}`}>Arrival and transfer checks for this route →</Link></p><h3>Make room for altitude and weather</h3><p>Get professional advice about your health and fitness where appropriate. Plan gradual ascent and rest; do not ascend with symptoms of altitude illness. If symptoms worsen at rest or you develop severe symptoms, descend and seek urgent medical help. Verify local trail conditions, insurance and evacuation arrangements with your operator. <a href={trekSources.altitude}>CDC guidance</a>.</p><p><Link prefetch={false} href="/guides/nepal-trekking-seasons-permits#insurance">Check altitude, rescue and travel insurance questions →</Link></p></section>
        <section id="quote"><p className={styles.kicker}>BEFORE YOU COMMIT</p><h2>What's in your trek quote?</h2><p>Use this checklist to compare a written proposal. No services, prices or departures are confirmed by AweEscapes yet.</p>
          <div className={styles.quoteGrid}>
            <article><h3>Route &amp; support</h3><ul><li>Licensed operator, guide and porter arrangements</li><li>Daily stages, walking time, sleeping elevations and rest days</li><li>Route-specific permits and exact access transfers</li></ul></article>
            <article><h3>Accommodation &amp; meals</h3><ul><li>City hotel and trail lodging type, room sharing</li><li>Meals, drinking water and available facilities</li><li>Equipment supplied, available to hire or brought by you</li></ul><p><Link prefetch={false} href="/guides/nepal-trekking-arrival#teahouses">Teahouse comfort and meal questions →</Link></p></article>
            <article><h3>Extras &amp; costs</h3><ul><li>Full price, currency, tax and supplements</li><li>Personal expenses, charging, optional trips and tips</li><li>Deposit, cancellation, refund and change terms</li></ul></article>
            <article><h3>Safety &amp; contingencies</h3><ul><li>Insurance, medical and evacuation responsibilities</li><li>Weather, delay and alternative-route plan</li><li>Emergency contacts and unexpected cost responsibilities</li></ul></article>
          </div><p><Link prefetch={false} href="/guides/trek-quote-worksheet">Print the itinerary and quote worksheet →</Link></p>
        </section>
        <section id="questions"><p className={styles.kicker}>QUICK ANSWERS</p><h2>{route.name} FAQs</h2><p>Three practical questions to guide your planning.</p><div className="faq">{trekQuestions[slug].map(item=><details key={item.question} data-route-faq><summary>{item.question}</summary><p>{item.answer}</p><p><a href={item.href}>{item.label} →</a></p></details>)}</div><p><Link prefetch={false} href="/faqs">More Nepal trekking FAQs →</Link></p></section>
        <section id="sources"><p className={styles.kicker}>TRAVEL INFORMED</p><h2>Route references</h2><p>Destination background checked 30 December 2026. Confirm current conditions and regulations for your own dates.</p><ul className={styles.sourceList}>{editorial.sources.map(source=><li key={source.href}><a href={source.href}>{source.title} ↗</a></li>)}<li><a href={trekSources.permits}>Nepal Tourism Board · TIMS and guide rules ↗</a></li><li><a href={trekSources.altitude}>CDC · traveling at high altitude ↗</a></li></ul></section>
      </div>
      <aside className={shared.side} aria-label="Plan this trek"><p className={styles.kicker}>MAKE IT YOURS</p><h2>Start with your pace.</h2><p>Use the planning tools to compare routes, check equipment and prepare questions before booking.</p><Link prefetch={false} href={plan} className={shared.primary}>Plan around {route.name}</Link><p className={shared.small}>Planning tools are available; live enquiries and bookings are not open.</p><Link prefetch={false} href="/experiences/trekking#compare-treks" className={shared.textLink}>Compare all five routes →</Link></aside>
    </div>
    <section id="alternatives" className={styles.alternatives} aria-labelledby="alternate-heading">
      <p className={styles.kicker}>KEEP EXPLORING</p><h2 id="alternate-heading">Other trails to explore</h2><p className={styles.alternativeIntro}>Still choosing? Compare two meaningful trade-offs before settling on a trail. These are editorial planning contrasts, not personal recommendations, fitness assessments or confirmed itineraries.</p>
      <div className={styles.alternateGrid}>{alternatives.map(item=><article className={styles.alternateCard} key={item.slug} data-alternate={item.slug}>
        <p className={styles.kicker}>{item.angle}</p><h3>{item.route.name}</h3><p>{item.difference}</p>
        <dl><div><dt>Time to allow</dt><dd>{item.route.timeLabel}</dd></div><div><dt>Effort</dt><dd>{item.route.effortLabel}</dd></div><div><dt>Altitude landmark</dt><dd>{item.route.landmark}</dd></div></dl>
        <div className={styles.alternateActions}><Link prefetch={false} href={`/treks/${item.slug}`} className={shared.textLink}>Read {item.route.name} guide →</Link><Link className={shared.secondary} href={`/experiences/trekking?shortlist=${encodeURIComponent(`${slug},${item.slug}`)}#trek-shortlist`} prefetch={false} aria-label={`Compare these two: ${route.name} and ${item.route.name}`}>Compare these two</Link></div>
      </article>)}</div>
      <p className={styles.moreRoutes}>More to explore: {otherRoutes.map(item=><Link prefetch={false} key={item.slug} href={`/treks/${item.slug}`} className={shared.textLink}>{item.name} →</Link>)}</p>
      <p className={styles.moreRoutes}><Link prefetch={false} href={regionDestination.path} className={shared.textLink}>{regionDestination.label} →</Link><Link prefetch={false} href="/experiences/trekking#compare-treks" className={shared.textLink}>See all five route guides →</Link></p>
    </section>
    <PlanningInvitation title="Your route, your pace." description="Open the planning resources with this route already selected." href={plan} label="Plan this trek"/>
    <nav className={styles.mobileActions} aria-label="Quick trek actions"><a href="#alternatives" className={shared.secondary}>Compare trails</a><Link href={plan} prefetch={false} className={shared.primary}>Plan this trek</Link></nav>
  </div></div>;
}
