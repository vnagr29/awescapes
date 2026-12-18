import Link from "next/link";
import { notFound } from "next/navigation";
import { outboundStyles } from "@/data/outbound";
import { ConceptNotice, PlanningInvitation, TravelMasthead } from "@/components/discovery/TravelPageElements";
import styles from "@/components/discovery/Discovery.module.css";
import { pageMetadata } from "@/lib/seo";

type Props={params:Promise<{slug:string}>};
export const dynamicParams=false;
export function generateStaticParams(){return outboundStyles.map(item=>({slug:item.slug}));}
export async function generateMetadata({params}:Props){
  const {slug}=await params; const item=outboundStyles.find(entry=>entry.slug===slug);
  return item?{...pageMetadata(`${item.title} from Nepal`,item.description,`/travel-abroad/${slug}`),robots:{index:false,follow:true}}:{};
}
export default async function OutboundStylePage({params}:Props){
  const {slug}=await params; const item=outboundStyles.find(entry=>entry.slug===slug); if(!item)notFound();
  const planHref=`/plan-your-trip?experience=${encodeURIComponent("Outbound: "+item.title)}`;
  return <div className={styles.page}><div className={styles.wrap}>
    <TravelMasthead title={item.title} description={item.description} media={item.media} breadcrumbs={[{label:"Travel abroad",href:"/travel-abroad"},{label:item.title}]} actions={[{href:planHref,label:"Plan this holiday"},{href:"/travel-abroad",label:"Other holiday styles",secondary:true}]}/>
    <ConceptNotice>Overseas holiday planning concept. Images are illustrative, not a confirmed destination. Countries, stays, flights, prices and availability have not been verified; no booking is open.</ConceptNotice>
    <div className={styles.detailLayout}><div className={styles.article}>
      <section><h2>Choose your travel priorities</h2><ul>{item.preferences.map(text=><li key={text}>{text}</li>)}</ul></section>
      <section><h2>How to shape the journey</h2><ol className={styles.steps}>{item.outline.map(text=><li key={text}>{text}</li>)}</ol></section>
      <section><h2>Before committing to a trip</h2><p>Confirm current entry and transit requirements directly with the appropriate authorities, and review the passport, flight, insurance and booking details that apply to every traveler. Ask for a written quotation specifying what is and is not included.</p><Link className={styles.textLink} href="/guides/planning-an-overseas-holiday">Read our overseas holiday planning guide →</Link></section>
    </div><aside className={styles.side}><h2>Make this holiday yours.</h2><p>Choose your dates, group size, departure city and preferred style.</p><Link className={styles.primary} href={planHref}>Plan this holiday</Link><p className={styles.small}>Staging only. No enquiries or bookings are delivered.</p></aside></div>
    <section className={styles.section}><h2>Other overseas holiday ideas</h2><div className={styles.grid}>{outboundStyles.filter(entry=>entry.slug!==slug).map(entry=><article className={styles.card} key={entry.slug}><Link href={`/travel-abroad/${entry.slug}`}><div className={styles.cardBody}><h3>{entry.title}<span className={styles.arrow} aria-hidden="true">→</span></h3><p>{entry.description}</p></div></Link></article>)}</div></section>
    <PlanningInvitation href={planHref} label="Plan this holiday"/>
  </div></div>;
}
