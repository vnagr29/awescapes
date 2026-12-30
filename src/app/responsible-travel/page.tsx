import Link from "next/link";
import { TravelBreadcrumbs } from "@/components/discovery/TravelPageElements";
import styles from "@/components/discovery/Discovery.module.css";
import { pageMetadata } from "@/lib/seo";
export const metadata = pageMetadata("Responsible trekking and travel in Nepal", "Practical ways to respect trails, local communities and the people who support Nepal trekking, with clear operator verification questions.", "/responsible-travel");
const practices = [
  {title:"People first",text:"Ask before photographing people or entering private spaces. Respect local customs and instructions; choose local accommodation and services where appropriate.",check:"Who delivers the trek, what arrangements support local workers, and how are complaints handled?"},
  {title:"Stay on the trail",text:"Follow designated paths, campsite instructions and protected-area rules. Avoid disturbing wildlife or collecting natural or cultural objects.",check:"What route access and conservation rules apply to the exact itinerary?"},
  {title:"Carry out what you carry in",text:"Plan to minimize waste, refill or treat drinking water safely where practical, and follow local waste-disposal arrangements rather than leaving rubbish on the trail.",check:"How will safe drinking water, waste and sanitation be managed along the route?"},
  {title:"Respect the mountain team",text:"Check guide qualifications, porter workload, clothing, equipment, pay arrangements, insurance and emergency procedures with the actual provider. Do not assume these are included in a quote.",check:"Can the provider explain its guide and porter arrangements and emergency responsibilities in writing?"},
  {title:"Adapt, don't rush",text:"Allow time for safe changes in response to weather, route conditions or the group's needs. Verify local advice and avoid pressure to complete a route regardless of conditions.",check:"Who can change or stop the itinerary, and how are alternative arrangements and costs handled?"},
];
export default function ResponsibleTravelPage() {
  return <div className={styles.page}><div className={styles.wrap}>
    <TravelBreadcrumbs items={[{label:"Responsible travel"}]} />
    <header className={styles.titleBlock}><h1>Leave the trail better.</h1><p>Thoughtful Nepal adventures begin with respect for the places we visit and the people who make travel possible.</p></header>
    <p className={styles.notice}>Editorial planning principles and proposed operator review criteria. They are not claims of AweEscapes operating practices or certifications.</p>
    <section className={styles.section}><h2>Five ways to trek with consideration.</h2><div className={styles.grid}>{practices.map((item,index)=><article className={styles.card} key={item.title}><div className={styles.cardBody}><p className={styles.cardMeta}>0{index+1} · TRAIL PRINCIPLE</p><h3>{item.title}</h3><p>{item.text}</p><p className={styles.cardSuitability}><strong>Ask before booking:</strong> {item.check}</p></div></article>)}</div></section>
    <section className={styles.section}><h2>Evidence before claims.</h2><p>Partner standards, insurance, safety procedures, working arrangements and operating credentials must be verified before live services are offered. No conservation partnership, certification or membership is claimed.</p><div className={styles.actions}><a className={styles.textLink} href="https://trade.ntb.gov.np/travel-essentials/responsible-tourism/">Nepal Tourism Board responsible tourism guidance ↗</a><a className={styles.textLink} href="https://ntb.gov.np/latest-travel-updates">Official travel updates ↗</a><Link className={styles.textLink} href="/faqs#arrangements">Questions to ask a trek operator →</Link></div></section>
    <Link className={styles.primary} href="/experiences/trekking#compare-treks">Explore Nepal trek routes</Link>
  </div></div>;
}
