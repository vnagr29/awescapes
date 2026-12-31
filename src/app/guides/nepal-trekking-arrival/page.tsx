import Link from "next/link";
import { TravelBreadcrumbs, PlanningInvitation } from "@/components/discovery/TravelPageElements";
import shared from "@/components/discovery/Discovery.module.css";
import styles from "../nepal-trekking-seasons-permits/Seasons.module.css";
import arrival from "./Arrival.module.css";
import { pageMetadata } from "@/lib/seo";
import { trekRoutes } from "@/data/trek-routes";

const sources = {
  visa: "https://immigration.gov.np/visa-information",
  entry: "https://immigration.gov.np/eta-visa-nepal",
  airport: "https://tia.immigration.gov.np/arrival-information",
  trek: "https://ntb.gov.np/en/things-to-do/trekking",
  routes: "https://ntb.gov.np/en/top-trekking-destination-in-nepal-for-the-ultimate-himalayan-experience",
  annapurna: "https://ntb.gov.np/en/annapurna-conservation-area",
  langtang: "https://ntb.gov.np/langtang",
  manaslu: "https://ntb.gov.np/manaslu-conservation-area",
  everest: "https://ntb.gov.np/everest-base-camp",
  lukla: "https://taraair.com/blogDesc.jsp?id=Kathmandu+vs.+Ramechhap+Flights+to+Lukla",
  weather: "https://dhm.gov.np/",
};

const stages = [
  {number:"01",title:"Arrive in Nepal",body:"Check your passport, entry eligibility, length of stay and any visa requirements against the official Department of Immigration guidance. Arrange your first night's accommodation and a way to get there.",ask:"What happens if my international flight arrives late?"},
  {number:"02",title:"Get trek-ready",body:"Allow time before leaving the city for a guide briefing, permits, equipment checks and confirming the route. Make sure your plan includes realistic transfer time and appropriate acclimatization.",ask:"Who confirms the route, permissions and equipment before we leave?"},
  {number:"03",title:"Reach the trail",body:"Road journeys and mountain flights can be affected by conditions. Confirm your actual airport or road pickup, baggage allowance, transfer arrangements and what happens if access changes.",ask:"What's the alternative if our planned approach cannot operate?"},
  {number:"04",title:"Return with breathing room",body:"Keep flexibility between the end of your trek and your international return flight. Allow for road or flight delays and a change in walking schedule; never shorten a necessary rest or acclimatization stop to catch a flight.",ask:"How much contingency time does this exact itinerary need?"},
];

const access: Record<string,{gateway:string;description:string;check:string;source:string}> = {
  "poon-hill": {gateway:"Pokhara · road to trail",description:"Plan the gateway journey through Pokhara and a road transfer to the agreed Annapurna trailhead. The exact start and end depend on your route.",check:"Confirm the trailhead, vehicle and separate transfer days.",source:sources.annapurna},
  "annapurna-base-camp": {gateway:"Pokhara · road to trail",description:"Pokhara is a common gateway to the Annapurna area. The approach to the walking route depends on local access and the itinerary.",check:"Confirm pickup, exit point and enough time for the full ascent and descent.",source:sources.annapurna},
  "langtang-valley": {gateway:"Kathmandu · road approach",description:"The valley route commonly starts near Syabrubesi. The road journey north is part of the trip, not a spare hour on the first walking day.",check:"Confirm road conditions, actual transfer times and a return contingency.",source:sources.langtang},
  "everest-base-camp": {gateway:"Lukla · mountain flight",description:"Many trekkers begin at Lukla. Flights may depart from Kathmandu or Ramechhap (Manthali), depending on the schedule. Check the airport on your actual ticket.",check:"Confirm airport transfer, baggage limits, weather cancellation plan and return buffer.",source:sources.lukla},
  "manaslu-circuit": {gateway:"Road access · remote circuit",description:"Plan the start and finish separately: this circuit can connect to the Annapurna area after the high pass. Road access, permit zones and the walking stages need to be agreed together.",check:"Confirm road pickup and exit, permit arrangements, weather and alternative logistics.",source:sources.manaslu},
};

export const metadata = pageMetadata("Nepal trekking arrival and travel logistics", "Plan your arrival in Nepal, trek transfers, Lukla flight contingencies, visa checks and the questions to ask before booking five Himalayan trekking routes.", "/guides/nepal-trekking-arrival");

export default function NepalTrekArrivalPage(){
  return <div className={shared.page}><div className={shared.wrap}>
    <TravelBreadcrumbs items={[{label:"Travel guides",href:"/guides"},{label:"Nepal",href:"/guides/nepal"},{label:"Trekking arrival and transfers"}]}/>
    <header className={styles.hero}><div><p className={styles.kicker}>FIELD NOTES · GETTING THERE</p><h1>From landing to trailhead.</h1><p className={styles.lede}>A trek starts before the first step. Work out your arrival, road or flight connections, and room for delays before you lock in your dates.</p><div className={shared.actions}><a className={shared.primary} href="#arrival">Plan your arrival</a><a className={shared.secondary} href="#access">See route access</a></div></div><aside className={styles.heroAside}><p className={styles.tag}>THE GOLDEN RULE</p><h2>Leave the last flight some space.</h2><p>Mountain weather and road conditions can change. A trek's return day is not a guaranteed arrival time. Ask for an itinerary-specific buffer before buying a tight onward ticket.</p><Link href="/guides/nepal-trekking-seasons-permits">Season and permit guidance →</Link></aside></header>
    <p className={shared.notice}>Original editorial preview · References reviewed 30 December 2026. These are planning questions, not confirmed transfers, flight schedules, visa eligibility or AweEscapes services.</p>
    <section id="arrival" className={styles.section}><p className={styles.kicker}>01 · PLAN THE JOURNEY</p><h2>Four steps around the trek.</h2><div className={arrival.stages}>{stages.map(stage=><article key={stage.number} className={styles.season}><p className={styles.months}>{stage.number}</p><h3>{stage.title}</h3><p>{stage.body}</p><p className={styles.question}><strong>Ask:</strong> {stage.ask}</p></article>)}</div></section>
    <section id="entry" className={styles.section}><p className={styles.kicker}>02 · ENTRY DOCUMENTS</p><h2>Check your nationality, not someone else's.</h2><p>Nepal offers visa on arrival to eligible travelers; some nationalities must arrange a visa before travel. Indian nationals do not require a visa but must use accepted identity documents. Confirm the documentation for your own nationality, point of entry and stay before departure.</p><p>Immigration requirements and trekking permits are separate. Use the <a href={sources.visa}>official visa information</a>, <a href={sources.entry}>entry eligibility guidance</a> and <a href={sources.airport}>Kathmandu airport arrival guidance</a>; check the <Link href="/guides/nepal-trekking-seasons-permits">route permit guide</Link> for trekking-specific permissions.</p></section>
    <section id="access" className={styles.section}><p className={styles.kicker}>03 · ROUTE ACCESS</p><h2>Five trails, different ways in.</h2><p>These are common access patterns, not transfer bookings or a schedule. Ask where the walking itinerary actually starts and ends.</p><div className={styles.routeList}>{trekRoutes.map(route=>{const item=access[route.slug];return <article key={route.slug} id={route.slug} className={styles.route}><div><p className={styles.kicker}>{item.gateway}</p><h3><Link href={`/treks/${route.slug}`}>{route.name} →</Link></h3><p>{route.landmark}</p></div><div><p>{item.description}</p><p className={arrival.check}><strong>Before booking:</strong> {item.check}</p></div><ul className={styles.refs}><li><a href={item.source}>Access reference ↗</a></li><li><Link href={`/guides/nepal-trekking-seasons-permits#${route.slug}`}>Route permit checks →</Link></li></ul></article>})}</div></section>
    <section className={styles.section} id="lukla"><p className={styles.kicker}>04 · EVEREST FLIGHT CHECK</p><h2>Is Lukla your next flight?</h2><p>Check whether the departure is from Kathmandu or Ramechhap. If it is Manthali Airport, account for the separate ground journey. Verify the check-in time, hold and cabin baggage limits, transfer responsibility and rebooking or refund policy with the ticket provider. Mountain conditions can affect operations even when the forecast in Kathmandu looks fine.</p><p>See <a href={sources.lukla}>Tara Air's airport routing explanation</a>, <a href={sources.everest}>NTB Everest route overview</a> and <a href={sources.weather}>DHM weather forecasts</a>. Do not treat a forecast, an advertised flight or an alternate transport idea as confirmation that travel will be possible.</p></section>
    <section className={styles.section} id="quote"><p className={styles.kicker}>05 · GET IT IN WRITING</p><h2>Before you confirm a quote.</h2><ol className={styles.confirm}><li>Airport and first-night arrangements, including late arrival plans.</li><li>Exact start and finish of the walking itinerary; separate transfer days.</li><li>What is covered: vehicle, flights, baggage and transfers, and who books each.</li><li>Guide briefing, permits, equipment and appropriate rest and acclimatization.</li><li>Road or flight cancellation terms, additional costs, safety decisions and emergency arrangements.</li><li>Realistic return buffer and a clear process for changes to the itinerary.</li></ol><p>Then check the <Link href="/guides/trekking-packing-checklist">packing checklist</Link> and compare the routes by time and effort. No arrangements are confirmed on this preview.</p></section>
    <section className={styles.section}><h2>Planning references</h2><ul className={styles.sources}><li><a href={sources.visa}>Department of Immigration · visa information</a></li><li><a href={sources.entry}>Department of Immigration · entry eligibility</a></li><li><a href={sources.trek}>Nepal Tourism Board · trekking overview</a></li><li><a href={sources.routes}>Nepal Tourism Board · route descriptions</a></li><li><a href={sources.lukla}>Tara Air · Kathmandu vs Ramechhap</a></li><li><a href={sources.weather}>DHM · Nepal forecasts and warnings</a></li></ul></section>
    <PlanningInvitation title="Find the trail that fits your time." description="Compare the walking effort, altitude and time allowances before deciding on travel arrangements." href="/experiences/trekking#compare-treks" label="Compare Nepal treks"/>
  </div></div>;
}
