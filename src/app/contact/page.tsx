import Link from "next/link";
import { TravelBreadcrumbs } from "@/components/discovery/TravelPageElements";
import styles from "@/components/discovery/Discovery.module.css";
import { pageMetadata } from "@/lib/seo";
export const metadata = pageMetadata("Contact AweEscapes", "Find the AweEscapes trip planning preview and contact information status.", "/contact");
export default function ContactPage() {
  return <div className={styles.page}><div className={styles.wrap}><TravelBreadcrumbs items={[{label:"Contact"}]} />
    <div className={styles.titleBlock}><h1>Let’s talk travel.</h1><p>Have an idea for Nepal or an overseas holiday? Start by describing your interests.</p></div>
    <section className={styles.section}><div className={styles.grid}><article className={styles.card}><div className={styles.cardBody}><h3>Plan your trip</h3><p>Review the planning form; submission is enabled only during local testing. No email is sent to the team.</p><Link className={styles.primary} href="/plan-your-trip">Open planning preview</Link></div></article>
    <article className={styles.card}><div className={styles.cardBody}><h3>Contact information</h3><p>Verified email, telephone, WhatsApp, business address and response hours will be added before launch.</p></div></article></div></section>
  </div></div>;
}
