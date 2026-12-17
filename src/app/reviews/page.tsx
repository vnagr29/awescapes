import { TravelBreadcrumbs } from "@/components/discovery/TravelPageElements";
import styles from "@/components/discovery/Discovery.module.css";
import { pageMetadata } from "@/lib/seo";
export const metadata = {...pageMetadata("Traveler feedback", "How AweEscapes will present genuine traveler feedback once available.", "/reviews"),robots:{index:false,follow:true}};
export default function ReviewsPage() {
  return <div className={styles.page}><div className={styles.wrap}><TravelBreadcrumbs items={[{label:"Traveler feedback"}]} /><div className={styles.titleBlock}><h1>Traveler feedback.</h1><p>No verified traveler reviews have been supplied yet. They will be added with a clear source and appropriate permission once available.</p></div></div></div>;
}
