import Link from "next/link";
import { TravelBreadcrumbs, PlanningInvitation } from "@/components/discovery/TravelPageElements";
import shared from "@/components/discovery/Discovery.module.css";
import { pageMetadata } from "@/lib/seo";
import { PackingChecklist } from "./PackingChecklist";
import styles from "./Packing.module.css";

export const metadata=pageMetadata("Nepal trekking packing checklist", "A practical, printable and downloadable Nepal trekking packing checklist covering trail layers, daypack, nights, permits, insurance and season-dependent equipment.", "/guides/trekking-packing-checklist");
export default function PackingPage(){
  return <div className={`${shared.page} ${styles.printPage}`}><div className={shared.wrap}>
    <TravelBreadcrumbs items={[{label:"Travel guides",href:"/guides"},{label:"Nepal",href:"/guides/nepal"},{label:"Trekking packing checklist"}]}/>
    <header className={styles.hero}><div><p className={styles.eyebrow}>FIELD NOTES · NEPAL</p><h1>Nepal trekking packing checklist.</h1><p className={styles.lede}>Less baggage. More trail. Tick off the essentials as you prepare, then download a copy to keep offline. Adapt to your route, temperature, and sleeping elevation.</p><a href="#checklist-title" className={shared.primary}>Start my checklist</a></div><aside className={styles.heroAside}><span aria-hidden="true">FIELD GUIDE</span><h2>Pack for the route, not the photo.</h2><p>Good layers, comfortable feet and a sound contingency plan matter far more than a bag full of new gear.</p><Link href="/experiences/trekking#compare-treks" className={styles.lightLink}>Find your trek →</Link></aside></header>
    <p className={shared.notice}>Original editorial preview · General preparation guidance, not a complete equipment list or medical advice. Confirm your equipment and safety plan with a qualified provider for your specific itinerary.</p>
    <PackingChecklist/>
    <section className={styles.seasons}><p className={styles.eyebrow}>ADAPT TO YOUR DATES</p><h2>What changes with the season?</h2><div className={styles.seasonGrid}>
      <article><h3>Spring</h3><p>Layers for cool early starts and warmer walking hours. Confirm rain and snow conditions higher up.</p></article>
      <article><h3>Monsoon</h3><p>Emphasize waterproof layers and dry storage. Verify access, visibility and trail conditions; don't assume a route is open.</p></article>
      <article><h3>Autumn</h3><p>Often a popular trekking season, but keep warm layers for cold evenings and ask about current conditions.</p></article>
      <article><h3>Winter</h3><p>Reassess route suitability, cold-weather equipment, snow and ice with a qualified guide before committing.</p></article>
    </div><p>Seasonal patterns vary with region, elevation and the actual forecast. <a href="https://ntb.gov.np/en/plan-your-trip/about-nepal/climate">Nepal Tourism Board climate overview</a>. <Link href="/guides/nepal-trekking-seasons-permits">Compare seasons and route-specific permits →</Link></p></section>
    <section className={styles.safety}><h2>Equipment is only one part of preparation.</h2><p>For high-elevation routes, discuss acclimatization, your medical history, and an emergency plan with a qualified professional. Do not continue ascending when you have altitude illness symptoms. If symptoms worsen while resting, or severe symptoms appear, descend and seek urgent medical help.</p><p>Check the current permit rules and confirm whether your provider has the appropriate registration and licensed guides. A checklist cannot replace route-specific planning.</p><ul><li><a href="https://trade.ntb.gov.np/wp-content/uploads/2023/04/trekking-in-nepal-booklet-anan.pdf#page=25">Nepal Tourism Board trekking booklet</a></li><li><a href="https://ntb.gov.np/en/plan-your-trip/before-you-come/safety-in-the-mountains">Nepal Tourism Board mountain safety</a></li><li><a href="https://ntb.gov.np/plan-your-trip/before-you-come/tims-card">Current TIMS and guide information</a></li><li><a href="https://wwwnc.cdc.gov/travel/page/travel-to-high-altitudes">CDC high-altitude travel guidance</a></li></ul><p className={styles.note}>References checked 30 December 2026. Check current advice before your own trip.</p></section>
    <div className={styles.closing}><PlanningInvitation title="Choose the route before the kit." description="Compare five Nepal routes by time, effort and preparation." href="/experiences/trekking#compare-treks" label="Compare Nepal treks"/></div>
  </div></div>;
}
