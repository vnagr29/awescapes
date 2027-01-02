import Link from "next/link";
import { guides, experiences } from "@/data/content";
import { destinationMedia, editorialTrekMedia, documentaryMedia, experienceMedia, homepageMedia } from "@/data/homepage-media";
import { TravelPhoto } from "@/components/ui/TravelPhoto";
import { PhotoCredit } from "@/components/ui/PhotoCredit";
import { JourneyExplorer } from "./HomeDiscovery";
import { HeroDiscovery } from "./HeroDiscovery";
import { FeaturedTrekRoutes } from "./FeaturedTrekRoutes";
import { DayTripCards } from "@/components/discovery/DayTripCards";
import { dayTrips } from "@/data/day-trips";
import styles from "@/app/home.module.css";

const heroPhoto = documentaryMedia.everestTrekkersHero;
const places = [
  { title: "Everest Region", href: "/destinations/nepal/everest-region", photo: destinationMedia["everest-region"] },
  { title: "Annapurna", href: "/destinations/nepal/annapurna-region", photo: destinationMedia["annapurna-region"] },
  { title: "Kathmandu Valley", href: "/destinations/nepal/kathmandu-valley", photo: destinationMedia["kathmandu-valley"] },
  { title: "Pokhara", href: "/destinations/nepal/pokhara", photo: destinationMedia.pokhara },
  { title: "Chitwan", href: "/destinations/nepal/chitwan", photo: destinationMedia.chitwan },
];
function Arrow() { return <span aria-hidden="true">→</span>; }

export function PhotoHomepage() {
  return (
    <div className={styles.home}>
      <section className={styles.hero} aria-labelledby="hero-title">
        <div className={styles.heroPhoto}><TravelPhoto media={heroPhoto} ratio="hero" sizes="(max-width: 767px) calc(100vw - 24px), (max-width: 1435px) 84vw, 1176px" priority /></div>
        <div className={styles.heroCopy}>
          <h1 id="hero-title">Trekking in Nepal,<br className={styles.heroBreak} /> one trail at a time<span>.</span></h1>
          <p>Discover Himalayan treks for your time, experience and spirit of adventure.</p>
          <div className={styles.heroAccent} aria-hidden="true" />
        </div>
        <HeroDiscovery />
      </section>
      <div className={styles.heroDisclosure}><PhotoCredit media={heroPhoto} /><p>Documentary photograph for preview review; not an AweEscapes trip or a current trail report.</p></div>
      <div className={styles.container}>
        <FeaturedTrekRoutes />
        <section className={styles.section} aria-labelledby="day-trip-heading">
          <div className={styles.sectionHeading}><h2 id="day-trip-heading">Only a day to spare?</h2><Link prefetch={false} className={styles.textLink} href="/day-trips">All six day trips <Arrow/></Link></div>
          <p className={styles.explorerIntro}>Make a short escape from Kathmandu or Pokhara; choose a morning viewpoint, green hillside or full-day walk.</p>
          <DayTripCards trips={dayTrips.filter(t=>["jamacho","sarangkot"].includes(t.slug))}/>
        </section>
        <section className={styles.section} aria-labelledby="destination-heading">
          <div className={styles.sectionHeading}>
            <h2 id="destination-heading">Mountain regions and places to unwind</h2>
            <Link prefetch={false} className={styles.textLink} href="/destinations">All destinations <Arrow /></Link>
          </div>
          <div className={styles.placeGrid}>
            {places.map(place => (
              <figure className={styles.placeFigure} key={place.href}>
              <Link className={styles.placeTile} href={place.href} prefetch={false}>
                <TravelPhoto media={place.photo} ratio="destination" sizes={place.title === "Chitwan" ? "(max-width: 479px) calc(100vw - 32px), (max-width: 767px) calc((100vw - 52px) / 3), (max-width: 1023px) calc((100vw - 104px) / 5), (max-width: 1351px) calc((100vw - 128px) / 5), 245px" : "(max-width: 479px) calc((100vw - 42px) / 2), (max-width: 767px) calc((100vw - 52px) / 3), (max-width: 1023px) calc((100vw - 104px) / 5), (max-width: 1351px) calc((100vw - 128px) / 5), 245px"} decorative />
                <span>{place.title}<Arrow /></span>
              </Link>
              <figcaption><PhotoCredit media={place.photo}/></figcaption>
              </figure>
            ))}
          </div>
        </section>
        <section className={styles.section} aria-labelledby="journeys-heading">
          <JourneyExplorer cards={experiences.map(({slug,title,category,duration,suitability})=>({slug,title,category,duration,suitability,media:experienceMedia[slug] || homepageMedia.hero}))} />
        </section>
        <section className={styles.twoDirections} aria-label="Trekking preparation and Nepal discovery">
          <figure className={styles.directionFigure}><Link prefetch={false} href="/destinations/nepal" className={styles.directionTile}>
            <TravelPhoto media={destinationMedia["kathmandu-valley"]} ratio="wide" sizes="(max-width: 767px) 94vw, 48vw" decorative />
            <div><h2>Discover Nepal</h2><p>Mountains, culture, nature and more.</p><span>Explore Nepal <Arrow /></span></div>
          </Link><figcaption><PhotoCredit media={destinationMedia["kathmandu-valley"]}/></figcaption></figure>
          <figure className={styles.directionFigure}><Link prefetch={false} href="/guides/best-short-treks-nepal" className={styles.directionTile}>
            <TravelPhoto media={editorialTrekMedia.poonHill} ratio="wide" sizes="(max-width: 767px) 94vw, 48vw" decorative />
            <div><h2>Your first Himalayan trek?</h2><p>Start with time, terrain and preparation.</p><span>Find your route <Arrow /></span></div>
          </Link><figcaption><PhotoCredit media={editorialTrekMedia.poonHill}/></figcaption></figure>
        </section>
        <section className={styles.editorial} aria-labelledby="editorial-title">
          <figure className={styles.editorialFigure}><TravelPhoto media={destinationMedia.pokhara} ratio="wide" sizes="(max-width: 767px) 94vw, 48vw" /><figcaption><PhotoCredit media={destinationMedia.pokhara}/></figcaption></figure>
          <div className={styles.editorialCopy}>
            <h2 id="editorial-title">Travel that brings you closer.</h2>
            <p>Make time for local life, conversations and the moments in between.</p>
            <Link prefetch={false} className={styles.textLink} href="/stories/the-space-between-plans">Read our stories <Arrow /></Link>
            <Link prefetch={false} className={styles.textLink} href="/about">Our approach <Arrow /></Link>
          </div>
        </section>
        <section className={styles.section} aria-label="Travel planning guides">
          <div className={styles.sectionHeading}><h2>Plan with confidence</h2><Link prefetch={false} className={styles.textLink} href="/guides">All travel guides <Arrow /></Link></div>
          <div className={styles.guideGrid}>
            {[guides.find(guide => guide.slug === "choosing-a-nepal-trek")!, {slug:"trekking-packing-checklist", title:"Trekking packing checklist", description:"Check off the essentials, then print your list."}, guides.find(guide => guide.slug === "your-first-nepal-journey")!].map(guide => <article key={guide.slug} className={styles.guideCard}>
              <Link prefetch={false} href={`/guides/${guide.slug}`}><h3>{guide.title}</h3><p>{guide.description}</p><span className={styles.textLink}>Read guide <Arrow /></span></Link>
            </article>)}
          </div>
        </section>
        <section className={styles.closing} aria-labelledby="closing-title">
          <div><h2 id="closing-title">Your next trail starts here.</h2><p>Start planning a Nepal trek around your experience and available time.</p></div>
          <Link prefetch={false} href="/tailor-made" className={styles.primary}>Plan a custom trip <Arrow /></Link>
        </section>
        <p className={styles.preview}>Website preview · Credited documentary photographs show real locations; some other pages use labelled AI-generated concept imagery. Sample trips are illustrative; operating details are not confirmed. Hosted enquiry submission is disabled.</p>
      </div>
    </div>
  );
}
