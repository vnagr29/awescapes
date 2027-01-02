import Link from "next/link";
import styles from "@/components/discovery/Discovery.module.css";
import local from "./TrekPlanningSections.module.css";

const stages = [
  { id: "choose-a-trail", title: "Choose your trail", description: "Start with the time you have, the walking you enjoy and the people you want to travel with.", links: [
    {href:"/experiences/trekking#compare-treks", title:"Compare five Nepal treks", description:"Find real routes by time, effort, season and altitude landmarks."},
    {href:"/guides/best-short-treks-nepal", title:"Best short treks for beginners", description:"Compare day hikes and multi-day options."},
    {href:"/guides/one-week-nepal-trekking", title:"Seven days in Nepal", description:"Compare calendar plans, transfers and time buffers."},
    {href:"/guides/solo-or-group-trekking-nepal", title:"Solo or small-group trekking", description:"Consider group pace, rooming and guided travel styles."},
  ] },
  { id: "prepare-for-the-trail", title: "Prepare for the trail", description: "Check requirements and logistics once you have a route in mind.", links: [
    {href:"/guides/best-short-treks-nepal#prepare-fitness", title:"Prepare for your first trek", description:"Build walking experience and compare the actual demands of your route."},
    {href:"/guides/nepal-trekking-seasons-permits", title:"Seasons & permit checks", description:"Compare seasonal trade-offs and route-specific permission checks."},
    {href:"/guides/nepal-trekking-seasons-permits#insurance", title:"Travel insurance & rescue checks", description:"Check the route altitude, medical cover and emergency arrangements."},
    {href:"/guides/nepal-trekking-arrival", title:"From landing to trailhead", description:"Plan entry documents, transfers, Lukla access and return buffers."},
    {href:"/guides/nepal-trekking-arrival#teahouses", title:"What to expect in teahouses", description:"Check rooms, meals, bathrooms, charging and costs."},
    {href:"/guides/trekking-packing-checklist", title:"Printable packing checklist", description:"Tick off 19 items and download a copy to use offline."},
  ] },
  { id: "before-you-book", title: "Before you book", description: "Compare written proposals and check what your operator will actually provide.", links: [
    {href:"/guides/trek-quote-worksheet", title:"Printable trek quote worksheet", description:"Record stages, overnight heights, inclusions and operator questions."},
    {href:"/guides/trek-quote-worksheet#compare-costs", title:"Compare two trek quotes", description:"Use the anonymous browser-local cost comparison tool."},
    {href:"/responsible-travel#porter-welfare", title:"Guide and porter welfare", description:"Ask about total loads, equipment, pay and support."},
    {href:"/faqs", title:"Questions before you trek", description:"Find practical answers about safety, preparation and arrangements."},
  ] },
] as const;

export function TrekPlanningSections({ hub = false }: {hub?: boolean}) {
  return <section id={hub ? "articles" : "trek-planning"} className={styles.section} aria-labelledby="planning-steps-heading">
    <div className={styles.headingRow}><h2 id="planning-steps-heading">Start with the trek essentials</h2>{!hub && <Link className={styles.textLink} href="/guides/nepal" prefetch={false}>Full Nepal planning hub →</Link>}</div>
    <nav className={local.jump} aria-label="Planning stages">
      {stages.map((stage, index)=><a key={stage.id} href={"#"+stage.id}><span aria-hidden="true">{String(index+1).padStart(2,"0")}</span>{stage.title}<span aria-hidden="true">↓</span></a>)}
    </nav>
    {stages.map((stage, index)=><section className={local.stage} id={stage.id} key={stage.id} aria-labelledby={stage.id+"-heading"}>
      <header><p className={styles.cardMeta}>STEP {index+1}</p><h3 id={stage.id+"-heading"}>{stage.title}</h3><p>{stage.description}</p></header>
      <ul className={local.links}>{stage.links.map(link=><li key={link.href}><Link href={link.href} prefetch={false}>
        <span><strong>{link.title}</strong><span className={local.detail}>{link.description}</span></span><span className={styles.arrow} aria-hidden="true">→</span>
      </Link></li>)}</ul>
    </section>)}
  </section>;
}
