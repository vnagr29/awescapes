import Link from "next/link";
import { notFound } from "next/navigation";
import { pageMetadata } from "@/lib/seo";
import { trekRoutes, trekSources } from "@/data/trek-routes";
import { trekEditorials } from "@/data/trek-editorials";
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
  return <div className={shared.page}><div className={shared.wrap}>
    <TravelBreadcrumbs items={[{label:"Trekking",href:"/experiences/trekking"},{label:route.name}]} />
    <header className={styles.hero}>
      <div className={styles.heroCopy}><p className={styles.kicker}>NEPAL · {route.region.toUpperCase()} · ROUTE GUIDE</p><h1>{route.name}</h1><p className={styles.subtitle}>{editorial.subtitle}</p><p>{editorial.intro}</p><div className={shared.actions}><Link href={plan} className={shared.primary}>Plan around this trek</Link><Link href="#route-stages" className={shared.secondary}>Explore the route</Link></div></div>
      <TrekPhoto slug={route.slug} priority/>
    </header>
    <div className={styles.heroFacts}><div className={styles.heroLine} aria-hidden="true"><span>↑</span> TREK ORIENTATION</div><dl><div><dt>Time to allow</dt><dd>{route.timeLabel}</dd></div><div><dt>Effort</dt><dd>{route.effortLabel}</dd></div><div><dt>Altitude landmark</dt><dd>{route.landmark}</dd></div><div><dt>Season to investigate</dt><dd>{route.season}</dd></div></dl><p>{editorial.landmarkNote}</p></div>
    <p className={shared.notice}>Editorial preview of a real trekking route, not an operating itinerary or bookable package. No departures, inclusions, prices, or availability are confirmed. The credited photograph documents a location on or near the route, not an AweEscapes operating trip.</p>
    <div className={styles.layout}>
      <div className={styles.body} role="region" aria-label="Route guide">
        <nav aria-label="On this route" className={styles.contents}><a href="#route-stages">Route stages</a><a href="#fit">Is it for me?</a><a href="#prepare">Prepare</a><a href="#sources">Sources</a></nav>
        <section id="route-stages"><p className={styles.kicker}>THE WALK</p><h2>How the route unfolds</h2><p>Broad geographic stages, not fixed days or navigation directions. A qualified operator must plan actual overnight elevations, access, acclimatization and contingencies.</p><ol className={styles.stages}>{editorial.stages.map((stage,index)=><li key={stage.title}><span aria-hidden="true">{String(index+1).padStart(2,"0")}</span><div><h3>{stage.title}</h3><p>{stage.detail}</p></div></li>)}</ol></section>
        <section id="fit"><p className={styles.kicker}>CHOOSE WELL</p><h2>Is this trek for you?</h2><p className={styles.best}>{editorial.bestFor}</p><div className={styles.tradeoffs}>{editorial.tradeoffs.map(item=><article key={item.title}><h3>{item.title}</h3><p>{item.detail}</p></article>)}</div><p><strong>Access: </strong>{editorial.access}</p>{slug==="annapurna-base-camp"&&<figure className={styles.contextPhoto}><TravelPhoto media={documentaryMedia.annapurnaSnow} ratio="editorial" sizes="(max-width: 767px) calc(100vw - 32px), 460px"/><figcaption><PhotoCredit media={documentaryMedia.annapurnaSnow}/><p>This historical photograph shows the trail following snowfall, not its current conditions. Ask about actual weather, terrain and equipment for your dates.</p></figcaption></figure>}</section>
        <section id="prepare"><p className={styles.kicker}>THE PRACTICAL STUFF</p><h2>Before you set off</h2><h3>Preparation checklist</h3><ul className={styles.checklist}>{editorial.checklist.map(item=><li key={item}>{item}</li>)}</ul><p><Link href="/guides/trekking-packing-checklist">Open the printable trekking packing checklist →</Link></p><h3>Permits and guides</h3><p>{editorial.permits} Requirements may change; check official sources before booking.</p><p><Link href={`/guides/nepal-trekking-seasons-permits#${route.slug}`}>Season and permit checks for this route →</Link></p><h3>Getting to the trail</h3><p><Link href={`/guides/nepal-trekking-arrival#${route.slug}`}>Arrival and transfer checks for this route →</Link></p><h3>Make room for altitude and weather</h3><p>Get professional advice about your health and fitness where appropriate. Plan gradual ascent and rest; do not ascend with symptoms of altitude illness. If symptoms worsen at rest or you develop severe symptoms, descend and seek urgent medical help. Verify local trail conditions, insurance and evacuation arrangements with your operator. <a href={trekSources.altitude}>CDC guidance</a>.</p><h3>What to ask before confirming a quote</h3><p>Confirm the licensed provider, guide and porter arrangements, detailed route and sleeping elevations, transport, permits, meals, accommodation, equipment, emergency contingencies, cancellation terms and the full price in writing. None of these is an inclusion confirmed by AweEscapes yet.</p></section>
        <section id="sources"><p className={styles.kicker}>TRAVEL INFORMED</p><h2>Route references</h2><p>Destination background checked 30 December 2026. Confirm current conditions and regulations for your own dates.</p><ul className={styles.sourceList}>{editorial.sources.map(source=><li key={source.href}><a href={source.href}>{source.title} ↗</a></li>)}<li><a href={trekSources.permits}>Nepal Tourism Board · TIMS and guide rules ↗</a></li><li><a href={trekSources.altitude}>CDC · traveling at high altitude ↗</a></li></ul></section>
      </div>
      <aside className={shared.side} aria-label="Plan this trek"><p className={styles.kicker}>MAKE IT YOURS</p><h2>Start with your pace.</h2><p>Tell us when you want to travel, who is coming and what kind of trekking you've done before.</p><Link href={plan} className={shared.primary}>Plan around {route.name}</Link><p className={shared.small}>Staging preview: enquiry delivery disabled. No booking is made.</p><Link href="/experiences/trekking#compare-treks" className={shared.textLink}>Compare all five routes →</Link></aside>
    </div>
    <section className={styles.alternatives}><h2>Other trails to explore</h2><p><Link href={regionDestination.path} className={shared.textLink}>{regionDestination.label} →</Link></p><div>{trekRoutes.filter(item=>item.slug!==slug).map(item=><Link key={item.slug} href={`/treks/${item.slug}`}><strong>{item.name} →</strong><span>{item.effortLabel}</span></Link>)}</div></section>
    <PlanningInvitation title="Your route, your pace." description="Start a planning enquiry with this route already selected." href={plan} label="Plan this trek"/>
  </div></div>;
}
