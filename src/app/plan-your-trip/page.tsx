import Link from "next/link";
import { InquiryForm } from "@/components/forms/InquiryForm";
import { TravelBreadcrumbs } from "@/components/discovery/TravelPageElements";
import styles from "@/components/discovery/Discovery.module.css";
import { pageMetadata } from "@/lib/seo";
import { trekRoutes } from "@/data/trek-routes";
import { dayTrips } from "@/data/day-trips";
export const metadata = pageMetadata("Plan your Nepal trek", "Try the AweEscapes trek planning preview with your route, dates, pace and preferences. Live enquiry delivery is disabled.", "/plan-your-trip");

export default async function PlanPage({ searchParams }: { searchParams: Promise<{ experience?: string | string[] }> }) {
  const params = await searchParams;
  const experience = typeof params.experience === "string" ? params.experience.slice(0,150) : "";
  const route = trekRoutes.find(item => item.name === experience);
  const dayTrip = dayTrips.find(item=>item.title===experience);
  const allowLocalSave = process.env.NODE_ENV !== "production" || process.env.ENABLE_LOCAL_INQUIRIES === "true";
  return <div className={styles.page}><div className={styles.wrap}>
    <TravelBreadcrumbs items={[{label:"Plan your trip"}]} />
    <div className={styles.titleBlock}><h1>Start with what moves you.</h1><p>A place, an interest, your ideal travel dates, or simply an idea is enough to begin.</p></div>
    {route && <section className={styles.planningRoute} aria-label="Route planning context">
      <div><p className={styles.planningKicker}>YOUR STARTING POINT · {route.region.toUpperCase()}</p><h2>{route.name}</h2><p>{route.consideration}</p><p className={styles.small}>Editorial guidance, not an operating itinerary. You can change the route in the form.</p></div>
      <div><dl><div><dt>Time to allow</dt><dd>{route.timeLabel}</dd></div><div><dt>Effort</dt><dd>{route.effortLabel}</dd></div></dl><div className={styles.planningLinks}><Link className={styles.textLink} href={`/treks/${route.slug}`}>Route guide →</Link><Link className={styles.textLink} href={`/guides/nepal-trekking-arrival#${route.slug}`}>Access checks →</Link><Link className={styles.textLink} href={`/guides/nepal-trekking-seasons-permits#${route.slug}`}>Permit checks →</Link></div></div>
    </section>}
    {dayTrip&&<section className={styles.planningRoute} aria-label="Day trip planning context"><div><p className={styles.planningKicker}>DAY TRIP · {dayTrip.city.toUpperCase()}</p><h2>{dayTrip.title}</h2><p>{dayTrip.access}</p></div><div><dl><div><dt>Time to allow</dt><dd>{dayTrip.time}</dd></div><div><dt>Effort</dt><dd>{dayTrip.effort}</dd></div></dl><Link className={styles.textLink} href={`/day-trips/${dayTrip.slug}`}>Day trip guide →</Link></div></section>}
    <div className={styles.detailLayout}><section className={styles.formPanel} aria-label="Trip enquiry form">
      <h2>A few details about your trip</h2><InquiryForm initialExperience={experience} allowLocalSave={allowLocalSave} />
    </section><aside className={styles.side}><h2>Before you enquire</h2><p>Tell us who is traveling, what you would like to experience, and your preferred pace. You do not need a finished itinerary.</p><p className={styles.small}>{allowLocalSave ? "This form is a local test preview. Do not submit sensitive personal information or payment details. It does not send an enquiry to the travel team." : "The hosted preview is for design review only. Enquiries are disabled here."}</p><Link className={styles.textLink} href="/experiences/trekking#compare-treks">Compare Nepal trek routes →</Link><Link className={styles.textLink} href="/guides/trekking-packing-checklist">Trekking preparation checklist →</Link><Link className={styles.textLink} href="/faqs#arrangements">What to confirm in a quote →</Link><Link className={styles.textLink} href="/privacy">Preview privacy notice →</Link><Link className={styles.textLink} href="/tailor-made">How custom planning works →</Link><Link className={styles.textLink} href="/experiences">Explore Nepal experiences →</Link><Link className={styles.textLink} href="/travel-abroad">Explore overseas travel →</Link></aside></div>
  </div></div>;
}
