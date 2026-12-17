import Link from "next/link";
import { PageIntro } from "@/components/ui/PageIntro";
import { TravelPhoto } from "@/components/ui/TravelPhoto";
import { homepageMedia } from "@/data/homepage-media";
import { pageMetadata } from "@/lib/seo";

export const metadata = {
  ...pageMetadata("Travel abroad from Nepal", "Explore overseas holiday planning ideas for travelers departing Nepal. Outbound destinations and services are pending confirmation.", "/travel-abroad"),
  robots: { index: false, follow: true },
};

export default function TravelAbroadPage() {
  return <>
    <PageIntro eyebrow="Travel abroad" title="Explore the world from Nepal." description="A new destination, a different pace, or simply time away. Start with the kind of holiday you want to plan." />
    <section className="container split pb-16" aria-labelledby="abroad-heading">
      <div className="rounded-xl overflow-hidden">
        <TravelPhoto media={homepageMedia.outbound} ratio="landscape" sizes="(max-width: 720px) 94vw, 48vw" />
      </div>
      <div>
        <h2 id="abroad-heading">Where would you love to go?</h2>
        <p className="lede muted">Think about beaches, cities, cultural discoveries or a relaxing family escape. Share your interests, departure city, dates and travel preferences.</p>
        <p className="sample-note">Planning preview only. AI-generated destination concept image. International destinations, itineraries, prices and operating arrangements have not been confirmed. No bookings are open.</p>
        <div className="actions"><Link className="button" href="/plan-your-trip?experience=Outbound%20holiday%20from%20Nepal">Plan an overseas trip</Link><Link href="/destinations/nepal" className="button button-light">Explore Nepal instead</Link></div>
      </div>
    </section>
  </>;
}
