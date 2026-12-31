import Link from "next/link";
import { documentaryMedia } from "@/data/homepage-media";
import { ConceptNotice, PlanningInvitation, TravelMasthead } from "@/components/discovery/TravelPageElements";
import styles from "@/components/discovery/Discovery.module.css";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("About our Nepal trekking vision", "Discover the idea behind AweEscapes: a trek-first vision for thoughtful Nepal adventure, shaped by curiosity, preparation and pace.", "/about");
const principles = [
  {title:"Curated, not crowded",text:"The intention is to shape a journey around what matters to the traveler rather than rush through a list of landmarks."},
  {title:"Experiences over itineraries",text:"Think about what you would like to see, feel and do, then choose places and activities to suit those interests."},
  {title:"A more human way to travel",text:"Make space for conversations, local life and moments of discovery, with respect for the people and places involved."},
  {title:"Clear planning",text:"The proposed approach is to discuss practical details before confirming a journey, including pace, comfort and arrangements."},
];
export default function AboutPage() {
  return <div className={styles.page}><div className={styles.wrap}>
    <TravelMasthead title="Find your trail. Make it yours." description="AweEscapes is a Nepal trekking and adventure travel concept for curious travelers who want to get outdoors, explore thoughtfully and feel confident about the details." media={documentaryMedia.langtangTrekker} breadcrumbs={[{label:"About AweEscapes"}]} />
    <ConceptNotice>Brand and service preview. The credited photograph shows an independent trekker in Langtang, not our team, guest or confirmed departure.</ConceptNotice>
    <section className={styles.section}><h2>Our approach to trekking and travel</h2><div className={styles.grid}>{principles.map(principle=><article className={styles.card} key={principle.title}><div className={styles.cardBody}><h3>{principle.title}</h3><p>{principle.text}</p></div></article>)}</div></section>
    <section className={styles.section}><h2>The people behind the journey</h2><p>Team biographies, business registration, qualifications and operating credentials will be published once verified. We do not present unconfirmed memberships, awards or reviews.</p><Link className={styles.textLink} href="/responsible-travel">Our responsible travel principles →</Link></section>
    <section className={styles.section}><h2>Start with the trail, not a sales promise.</h2><p>Explore five real Nepal trekking routes, compare time and effort, and see what questions to ask before you confirm arrangements.</p><div className={styles.actions}><Link href="/experiences/trekking#compare-treks" className={styles.primary}>Compare the routes</Link><Link href="/faqs#preview-status" className={styles.secondary}>What is confirmed?</Link></div></section>
    <PlanningInvitation />
  </div></div>;
}
