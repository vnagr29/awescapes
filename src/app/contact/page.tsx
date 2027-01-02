import Link from "next/link";
import { TravelBreadcrumbs } from "@/components/discovery/TravelPageElements";
import styles from "@/components/discovery/Discovery.module.css";
import { pageMetadata } from "@/lib/seo";
export const metadata = pageMetadata("Contact and trip planning preview", "Find the AweEscapes trip planning preview and contact information status.", "/contact");
export default function ContactPage() {
  return <div className={styles.page}><div className={styles.wrap}><TravelBreadcrumbs items={[{label:"Contact"}]} />
    <div className={styles.titleBlock}><h1>Start with a trek idea.</h1><p>Explore a Nepal trekking route, or use the planning preview to describe your interests. Live contact details and enquiry delivery are not available yet.</p></div>
    <section className={styles.section}><div className={styles.grid}><article className={styles.card}><div className={styles.cardBody}><h3>Plan your trip</h3><p>Review the planning form; submission is enabled only during local testing. No email is sent to the team.</p><Link className={styles.primary} href="/plan-your-trip">Open planning preview</Link></div></article>
    <article className={styles.card}><div className={styles.cardBody}><h3>Contact information</h3><p>Verified email, telephone, WhatsApp, business address and response hours will be added before launch.</p></div></article></div></section>
    <p><Link className={styles.textLink} href="/faqs#preview-status">What is ready on AweEscapes? →</Link></p>
  </div></div>;
}
