import Link from "next/link";
import { TravelBreadcrumbs } from "@/components/discovery/TravelPageElements";
import styles from "@/components/discovery/Discovery.module.css";
import { pageMetadata } from "@/lib/seo";

export const metadata=pageMetadata("Website preview privacy notice","How personal information is handled in the AweEscapes development preview.", "/privacy");
export default function PrivacyPreview(){
  return <div className={styles.page}><div className={styles.wrap}>
    <TravelBreadcrumbs items={[{label:"Preview privacy notice"}]}/>
    <div className={styles.titleBlock}><h1>Privacy during the website preview</h1><p>This site publishes editorial travel planning information and includes a disabled enquiry preview. It is not a live booking service. This notice describes the current preview configuration; it is not the approved production privacy policy.</p></div>
    <article className={styles.article}>
      <section><h2>Enquiries and booking details</h2><p>The hosted enquiry form is disabled and does not accept or deliver enquiries. On a separately configured development computer, test submissions can be saved to local files for testing only. Optional trekking experience and trip-style choices are saved with local test records only. Please use fictitious information and do not enter real personal, medical, payment or identity-document details.</p></section>
      <section><h2>Local planning checklists</h2><p>Packing checklist tick marks remain in the open page. If you choose to download or print them, a copy is created on your device; the tick marks are not sent to the website or stored by the application. The quote comparator also runs on your device; anonymous amounts stay in the open page and are not transmitted or stored by the application.</p></section>
      <section><h2>Website requests</h2><p>The preview uses a hosting provider to deliver the website. Routine request and technical logs may be kept by the hosting infrastructure. No AweEscapes customer accounts, payment processing or marketing analytics have been configured in the application.</p></section>
      <section><h2>Before public launch</h2><p>A production privacy policy, contact channel, data retention arrangements and any required consent controls need to be reviewed and approved before accepting real traveler data.</p><Link href="/plan-your-trip" className={styles.textLink}>Return to the planning preview →</Link></section>
    </article>
  </div></div>;
}
