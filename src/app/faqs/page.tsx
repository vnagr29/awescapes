import { FAQAccordion } from "@/components/ui/FAQAccordion";
import { PlanningInvitation, TravelBreadcrumbs } from "@/components/discovery/TravelPageElements";
import styles from "@/components/discovery/Discovery.module.css";
import { faqs } from "@/data/content";
import { pageMetadata } from "@/lib/seo";
export const metadata=pageMetadata("Travel questions and answers","Answers about AweEscapes journey concepts, prices, and planning form.","/faqs");
export default function FAQsPage() {
  return <div className={styles.page}><div className={styles.wrap}><TravelBreadcrumbs items={[{label:"Frequently asked questions"}]} /><div className={styles.titleBlock}><h1>Frequently asked questions.</h1><p>What is ready to explore, what is still being confirmed, and how the planning form works.</p></div><section className={styles.section}><FAQAccordion items={faqs} /></section><PlanningInvitation /></div></div>;
}
