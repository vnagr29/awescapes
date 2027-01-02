import Link from "next/link";
import { InquiryForm } from "@/components/forms/InquiryForm";
import { TravelBreadcrumbs } from "@/components/discovery/TravelPageElements";
import styles from "@/components/discovery/Discovery.module.css";
import { pageMetadata } from "@/lib/seo";
import { trekRoutes } from "@/data/trek-routes";
import { dayTrips } from "@/data/day-trips";
export const metadata = pageMetadata("Plan your Nepal trek", "Explore Nepal route guides, permit checks, packing resources and quote comparisons. Live enquiries and bookings are not open yet.", "/plan-your-trip");

export default async function PlanPage({ searchParams }: { searchParams: Promise<{ experience?: string | string[] }> }) {
  const params = await searchParams;
  const experience = typeof params.experience === "string" ? params.experience.slice(0,150) : "";
  const route = trekRoutes.find(item => item.name === experience);
  const dayTrip = dayTrips.find(item=>item.title===experience);
  const allowLocalSave = process.env.NODE_ENV !== "production" || process.env.ENABLE_LOCAL_INQUIRIES === "true";
  const planningSteps = dayTrip ? [
    { title: "Review the day", description: "See a broad outline of this outing before choosing your actual route and timings.", href: `/day-trips/${dayTrip.slug}#day-outline`, label: "Explore the day outline" },
    { title: "Confirm access & entry", description: "Check current entry permissions, guides and transport for your chosen date.", href: `/day-trips/${dayTrip.slug}#access`, label: "Review access checks" },
    { title: "Prepare for the outing", description: "Review local conditions, equipment and return arrangements.", href: `/day-trips/${dayTrip.slug}#prepare`, label: "Before you go" },
    { title: "Keep your options open", description: "Compare other short outings near the same city.", href: `/day-trips#${dayTrip.city.toLowerCase()}`, label: "Explore nearby day trips" },
  ] : [
    { title: "Choose your route", description: "Compare time, terrain and your preferred pace before narrowing the shortlist.", href: route ? `/treks/${route.slug}#fit` : "/experiences/trekking#compare-treks", label: route ? "Is this route for me?" : "Compare five treks" },
    { title: "Check access & permits", description: "Work out the season, trail access, permit rules and transport questions before committing.", href: route ? `/guides/nepal-trekking-seasons-permits#${route.slug}` : "/guides/nepal-trekking-seasons-permits", label: "Check season & permits" },
    { title: "Pack with confidence", description: "Keep an offline packing list and confirm route-specific equipment and safety needs.", href: "/guides/trekking-packing-checklist", label: "Open packing checklist" },
    { title: "Compare written quotes", description: "List what's included, what costs extra and which terms still need clarification. Compare two quotes on your device.", href: "/guides/trek-quote-worksheet#compare-costs", label: "Open quote worksheet" },
  ];
  return <div className={styles.page}><div className={styles.wrap}>
    <TravelBreadcrumbs items={[{label:"Plan your trip"}]} />
    <div className={styles.titleBlock}><h1>{allowLocalSave ? "Start with what moves you." : "Plan at your own pace."}</h1><p>{allowLocalSave ? "A place, an interest, your ideal travel dates, or simply an idea is enough to begin." : "Explore practical guides and build your own shortlist. AweEscapes is publishing travel planning information, but live enquiries and bookings are not open yet."}</p></div>
    {route && <section className={styles.planningRoute} aria-label="Route planning context">
      <div><p className={styles.planningKicker}>YOUR STARTING POINT · {route.region.toUpperCase()}</p><h2>{route.name}</h2><p>{route.consideration}</p><p className={styles.small}>Editorial guidance, not an operating itinerary. {allowLocalSave ? "You can change the route in the form." : "Use the route guide and planning resources below."}</p></div>
      <div><dl><div><dt>Time to allow</dt><dd>{route.timeLabel}</dd></div><div><dt>Effort</dt><dd>{route.effortLabel}</dd></div></dl><div className={styles.planningLinks}><Link className={styles.textLink} href={`/treks/${route.slug}`}>Route guide →</Link><Link className={styles.textLink} href={`/guides/nepal-trekking-arrival#${route.slug}`}>Access checks →</Link><Link className={styles.textLink} href={`/guides/nepal-trekking-seasons-permits#${route.slug}`}>Permit checks →</Link></div></div>
    </section>}
    {dayTrip&&<section className={styles.planningRoute} aria-label="Day trip planning context"><div><p className={styles.planningKicker}>DAY TRIP · {dayTrip.city.toUpperCase()}</p><h2>{dayTrip.title}</h2><p>{dayTrip.access}</p></div><div><dl><div><dt>Time to allow</dt><dd>{dayTrip.time}</dd></div><div><dt>Effort</dt><dd>{dayTrip.effort}</dd></div></dl><Link className={styles.textLink} href={`/day-trips/${dayTrip.slug}`}>Day trip guide →</Link></div></section>}
    {!allowLocalSave && <section className={styles.planningSteps} aria-labelledby="planning-steps-heading">
      <h2 id="planning-steps-heading">Your next four steps</h2>
      <p>These free resources are useful today. No sign-up or enquiry is needed.</p>
      <ol>{planningSteps.map((step,index)=><li key={step.href}><span className={styles.planningNumber} aria-hidden="true">{String(index+1).padStart(2,"0")}</span><div><h3>{step.title}</h3><p>{step.description}</p><Link prefetch={false} className={styles.textLink} href={step.href}>{step.label} →</Link></div></li>)}</ol>
    </section>}
    <div className={styles.detailLayout}><section className={styles.formPanel} aria-label="Trip enquiry form">
      {allowLocalSave ? <><h2>A few details about your trip</h2><InquiryForm initialExperience={experience} allowLocalSave={allowLocalSave} /></> : <><h2>Enquiries are not open yet</h2><p>There is nothing to submit and no booking will be made. You can review the proposed enquiry layout without entering details.</p><details className={styles.formPreview}><summary>View disabled enquiry form</summary><InquiryForm initialExperience={experience} allowLocalSave={false} /></details></>}
    </section><aside className={styles.side}><h2>{allowLocalSave ? "Before you enquire" : "More planning resources"}</h2><p>{allowLocalSave ? "Tell us who is traveling, what you would like to experience, and your preferred pace. You do not need a finished itinerary." : "Read the guidance, review your route and prepare questions for a qualified operator."}</p><p className={styles.small}>{allowLocalSave ? "This form is a local test preview. Do not submit sensitive personal information or payment details. It does not send an enquiry to the travel team." : "Planning information is available, but the enquiry form is a disabled design preview."}</p><Link className={styles.textLink} href="/experiences/trekking#compare-treks">Compare Nepal trek routes →</Link><Link className={styles.textLink} href="/guides/trekking-packing-checklist">Trekking preparation checklist →</Link><Link className={styles.textLink} href="/faqs#arrangements">What to confirm in a quote →</Link><Link className={styles.textLink} href="/privacy">Preview privacy notice →</Link><Link className={styles.textLink} href="/tailor-made">How custom planning works →</Link><Link className={styles.textLink} href="/experiences">Explore Nepal experiences →</Link><Link className={styles.textLink} href="/travel-abroad">Explore overseas travel →</Link></aside></div>
  </div></div>;
}
