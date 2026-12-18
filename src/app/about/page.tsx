import Link from "next/link";
import { homepageMedia } from "@/data/homepage-media";
import { ConceptNotice, PlanningInvitation, TravelMasthead } from "@/components/discovery/TravelPageElements";
import styles from "@/components/discovery/Discovery.module.css";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("About AweEscapes", "Discover the idea behind AweEscapes: thoughtful travel in Nepal and beyond shaped around curiosity, comfort and pace.", "/about");
const principles = [
  {title:"Curated, not crowded",text:"The intention is to shape a journey around what matters to the traveler rather than rush through a list of landmarks."},
  {title:"Experiences over itineraries",text:"Think about what you would like to see, feel and do, then choose places and activities to suit those interests."},
  {title:"A more human way to travel",text:"Make space for conversations, local life and moments of discovery, with respect for the people and places involved."},
  {title:"Clear planning",text:"The proposed approach is to discuss practical details before confirming a journey, including pace, comfort and arrangements."},
];
export default function AboutPage() {
  return <div className={styles.page}><div className={styles.wrap}>
    <TravelMasthead title="For the places that stay with you." description="AweEscapes begins with a simple idea: the shape of a journey should come from the person taking it." media={homepageMedia.pottery} breadcrumbs={[{label:"About AweEscapes"}]} />
    <ConceptNotice>Brand and service preview. Image depicts a fictional concept, not the AweEscapes team or a confirmed host.</ConceptNotice>
    <section className={styles.section}><h2>Our approach to travel</h2><div className={styles.grid}>{principles.map(principle=><article className={styles.card} key={principle.title}><div className={styles.cardBody}><h3>{principle.title}</h3><p>{principle.text}</p></div></article>)}</div></section>
    <section className={styles.section}><h2>The people behind the journey</h2><p>Team biographies, business registration, qualifications and operating credentials will be published once verified. We do not present unconfirmed memberships, awards or reviews.</p><Link className={styles.textLink} href="/responsible-travel">Our responsible travel principles →</Link></section>
    <PlanningInvitation />
  </div></div>;
}
