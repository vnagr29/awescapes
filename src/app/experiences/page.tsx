import Link from "next/link";
import { categories, experiences } from "@/data/content";
import { editorialTrekMedia } from "@/data/homepage-media";
import { ExperienceCard } from "@/components/discovery/ExperienceCard";
import { ConceptNotice, PlanningInvitation, TravelMasthead } from "@/components/discovery/TravelPageElements";
import styles from "@/components/discovery/Discovery.module.css";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("Nepal trekking, tours and travel experiences", "Browse original Nepal trekking, culture, nature and slow-travel journey concepts from AweEscapes.", "/experiences");

export default function ExperiencesPage() {
  return <div className={styles.page}><div className={styles.wrap}>
    <TravelMasthead title="Find your next escape in Nepal." description="From days on the trail to heritage walks, lakeside mornings and nature-focused journeys. Choose the way you want to travel." media={editorialTrekMedia.poonHill} breadcrumbs={[{label:"Experiences"}]} actions={[{ href:"#journeys",label:"Browse journey ideas" },{ href:"/tailor-made",label:"Plan a custom trip",secondary:true }]} />
    <p><Link className={styles.textLink} href="/day-trips">Only a day or a morning? Explore day trips around Kathmandu and Pokhara →</Link></p>
    <ConceptNotice>Website preview · Credited photographs show real locations, not confirmed AweEscapes trips. Journey details, prices and availability are not confirmed.</ConceptNotice>
    <nav className={styles.categoryNav} aria-label="Experience categories">
      {categories.map(category => <Link href={`/experiences/${category.slug}`} key={category.slug}>{category.name}</Link>)}
    </nav>
    <section id="journeys" className={styles.section} aria-labelledby="journeys-heading">
      <div className={styles.headingRow}><h2 id="journeys-heading">Explore Nepal experiences</h2><Link href="/destinations/nepal" className={styles.textLink}>Browse by destination <span aria-hidden="true">→</span></Link></div>
      <div className={styles.collectionGroups}>
        {categories.map(category => <section key={category.mark} id={category.mark} className={styles.categoryBlock} aria-labelledby={`category-${category.mark}`}>
          <div className={styles.headingRow}><h2 id={`category-${category.mark}`}>{category.name}</h2><Link className={styles.textLink} href={`/experiences/${category.slug}`}>Explore collection →</Link></div>
          <div className={styles.grid}>{experiences.filter(item => item.category === category.name).map(item => <ExperienceCard key={item.slug} experience={item} />)}</div>
        </section>)}
      </div>
    </section>
    <PlanningInvitation />
  </div></div>;
}
