import Link from "next/link";
import { FAQAccordion } from "@/components/ui/FAQAccordion";
import { PlanningInvitation, TravelBreadcrumbs } from "@/components/discovery/TravelPageElements";
import styles from "@/components/discovery/Discovery.module.css";
import { faqs } from "@/data/content";
import { pageMetadata } from "@/lib/seo";

export const metadata=pageMetadata("Nepal trekking questions and answers","Explore first-trek choices, solo and group planning, seasons, access, equipment, permits and what to confirm with an operator before booking a Nepal trek.","/faqs");
type Question = { question:string; answer:string; href:string; label:string };
const groups: {id:string; title:string; intro:string; questions:Question[]}[] = [
  {id:"choosing",title:"Choosing your trek",intro:"Start with your time, interests and the kind of walking you enjoy.",questions:[
    {question:"Which Nepal trek might suit a first-time trekker?",answer:"Start by comparing shorter walks with multi-day and high-altitude routes. Ghorepani and Poon Hill is a shorter introductory route, but sustained uphill steps still require preparation. Discuss your experience and route suitability with a qualified operator rather than choosing by distance alone.",href:"/treks/poon-hill",label:"Explore the Poon Hill route"},
    {question:"I have only a week. Should I try a longer high-altitude trek?",answer:"Count international arrival, city preparation, trail access and a return buffer separately from walking days. Do not remove necessary acclimatization or safety contingency time to fit a longer route into a short window. Compare the route allowances, then ask for a realistic itinerary.",href:"/guides/one-week-nepal-trekking",label:"Compare seven-day Nepal plans"},
    {question:"Can I travel alone or join other trekkers?",answer:"Traveling without your own companions is different from trekking without a guide. Check the exact permit and licensed-guide requirements, ask whether a private or small-group arrangement is possible, and verify minimum numbers or any single-room supplement in writing. AweEscapes has no confirmed departures or matching service yet.",href:"/guides/solo-or-group-trekking-nepal",label:"Compare solo and group travel styles"},
  ]},
  {id:"preparing",title:"Preparing for Nepal",intro:"Know what to verify before you commit to dates and arrangements.",questions:[
    {question:"When is a good time to trek in Nepal?",answer:"Spring and autumn are useful starting points, but trail access, weather, temperatures and crowd levels vary by route and month. Ask what seasonal conditions would change the plan and use current official forecasts and local operator advice.",href:"/guides/nepal-trekking-seasons-permits",label:"Compare four trekking seasons"},
    {question:"What should I check before flying into Nepal?",answer:"Check entry documents for your nationality, your onward connections, and the departure point on any mountain-flight ticket. Plan room for changes or delays before your international return; the amount depends on the route and arrangements.",href:"/guides/nepal-trekking-arrival",label:"Plan arrival, access and return"},
    {question:"What equipment should I bring?",answer:"Use layers, a suitable daypack and footwear you have already tried. The exact kit depends on route, season, accommodation and operator guidance; include a plan for drinking water, sun protection and wet or cold conditions. Confirm what can be hired or supplied before packing.",href:"/guides/trekking-packing-checklist",label:"Open the printable packing checklist"},
    {question:"What should I confirm about altitude and insurance?",answer:"A qualified operator should plan ascent, sleeping elevations, rest and contingency options. Get appropriate medical advice and ask your insurer to confirm the exact activity, maximum altitude, emergency treatment and evacuation cover in writing. Review official mountain-safety guidance before travel.",href:"/guides/nepal-trekking-seasons-permits#insurance",label:"Use the travel insurance and evacuation checklist"},
  ]},
  {id:"arrangements",title:"Understanding the arrangements",intro:"A useful trip proposal should explain more than an itinerary and a headline price.",questions:[
    {question:"What should a trek quote include?",answer:"Ask for the legal operator's name, route and overnight stops, verified transport, permits, accommodation and meals, guide and porter arrangements, emergency responsibilities, exclusions, full price, currency and payment or cancellation terms. Confirm exactly what is included before committing money.",href:"/guides/trek-quote-worksheet#compare-costs",label:"Compare written quotes and extras"},
    {question:"What can I expect from accommodation and meals?",answer:"Ask for the actual lodge or camping type, room-sharing arrangements, washing facilities, meals, drinking water, charging and connectivity where relevant. These vary along a route; don't assume a photograph, sample program or preferred hotel represents a confirmed inclusion.",href:"/guides/nepal-trekking-arrival#teahouses",label:"Explore teahouse accommodation and meals"},
    {question:"What should I check before hiring a guide or porter?",answer:"Ask who leads the route and who carries luggage, how the total load is managed, and what arrangements cover proper equipment, shelter, wages, insurance and emergencies. Check the actual provider’s written arrangements.",href:"/responsible-travel#porter-welfare",label:"Guide and porter welfare questions"},
    {question:"How can I make my trek more considerate of local communities?",answer:"Choose verified local services, ask permission before photographing people, follow marked trails and local rules, carry waste out where required, and ask how guides and porters are supported. Review the operator's actual practices rather than relying on a generic sustainability label.",href:"/responsible-travel",label:"Read the responsible travel principles"},
  ]},
];

export default function FAQsPage() {
  return <div className={styles.page}><div className={styles.wrap}>
    <TravelBreadcrumbs items={[{label:"Frequently asked questions"}]} />
    <header className={styles.titleBlock}><p className={styles.kicker}>THE TREK PLANNING EDIT</p><h1>Nepal trekking questions.</h1><p>Start with the questions that matter on the trail, then check what is actually confirmed before you book.</p></header>
    <p className={styles.notice}>Editorial and website preview. Advice helps you plan questions; it is not a confirmed route itinerary, travel service, safety guarantee or booking.</p>
    <nav className={styles.faqTopics} aria-label="FAQ topics">{groups.map(group=><a key={group.id} href={`#${group.id}`}>{group.title} <span aria-hidden="true">↓</span></a>)}<a href="#preview-status">AweEscapes preview <span aria-hidden="true">↓</span></a></nav>
    <div className={styles.faqLayout}><div>
      {groups.map(group=><section key={group.id} id={group.id} className={styles.faqSection}><h2>{group.title}</h2><p>{group.intro}</p><div className="faq">{group.questions.map(item=><details key={item.question} data-trek-faq><summary>{item.question}</summary><p>{item.answer}</p>{item.href.startsWith("/")?<Link href={item.href} className={styles.textLink}>{item.label} →</Link>:<a href={item.href} className={styles.textLink}>{item.label} ↗</a>}</details>)}</div></section>)}
      <section id="preview-status" className={styles.faqSection}><h2>What is ready on AweEscapes?</h2><p>These answers explain the current status of this temporary website.</p><FAQAccordion items={faqs}/><p><Link href="/privacy" className={styles.textLink}>Read the preview privacy notice →</Link></p></section>
    </div><aside className={styles.side}><h2>Still deciding?</h2><p>Get the trail details before you start a trip brief.</p><Link className={styles.primary} href="/experiences/trekking#compare-treks">Compare Nepal treks</Link><Link className={styles.textLink} href="/guides/nepal">All Nepal planning guides →</Link><p className={styles.small}>No availability, prices or live enquiry delivery have been confirmed yet.</p></aside></div>
    <PlanningInvitation title="Take the next planning step." description="Use your preferred route and travel window as a starting point." label="Open planning preview"/>
  </div></div>;
}
