import Link from "next/link";
import type { ReactNode } from "react";
import { categories, destinations, experiences, guides } from "@/data/content";
import { homepageMedia, type TravelMedia } from "@/data/homepage-media";
import { TravelPhoto } from "@/components/ui/TravelPhoto";
import styles from "@/app/home.module.css";

const media = homepageMedia;
const twoColumnSizes = "(max-width: 767px) calc(100vw - 32px), (max-width: 1279px) 48vw, 584px";
const threeColumnSizes = "(max-width: 479px) calc(100vw - 32px), (max-width: 767px) 46vw, (max-width: 1279px) 30vw, 384px";
const experiencePhotos: Record<string, TravelMedia> = {
  "annapurna-trail-days": media.trail,
  "kathmandu-at-your-pace": media.courtyard,
  "pokhara-slow-mornings": media.lake,
  "chitwan-nature-pause": media.wildlife,
};
const destinationPhotos: Record<string, TravelMedia> = {
  "kathmandu-valley": media.stupa,
  pokhara: media.lake,
  "annapurna-region": media.ridge,
  chitwan: media.wildlife,
};

function Arrow() { return <span className={styles.arrow} aria-hidden="true">→</span>; }
function SectionHeading({ title, href, link }: { title: string; href?: string; link?: string }) {
  return <div className={styles.sectionHeading}><h2>{title}</h2>{href && link && <Link className={styles.textLink} href={href}>{link}<Arrow /></Link>}</div>;
}
function PhotoCard({ href, photo, title, children, style = "landscape", sizes = twoColumnSizes }: {
  href: string; photo: TravelMedia; title: string; children: ReactNode; style?: "landscape" | "destination" | "wide"; sizes?: string;
}) {
  return <article className={styles.photoCard}>
    <Link className={styles.cardLink} href={href} prefetch={false}>
      <TravelPhoto media={photo} ratio={style} sizes={sizes} decorative />
      <div className={styles.cardBody}>
        <h3>{title}<Arrow /></h3>
        {children}
      </div>
    </Link>
  </article>;
}

export function PhotoHomepage() {
  const featured = [experiences[2], experiences[0], experiences[1], experiences[3]];
  return (
    <div className={styles.home}>
      <section className={styles.hero} aria-labelledby="hero-title">
        <div className={styles.heroPhoto}><TravelPhoto media={media.hero} ratio="hero" sizes="100vw" priority /></div>
        <div className={styles.heroContent}>
          <div className={styles.heroCopy}>
            <h1 id="hero-title">Step out.<br />Feel more.</h1>
            <p>Curated journeys in Nepal and beyond.</p>
            <div className={styles.actions}>
              <Link href="/experiences" className={styles.primary}>Explore experiences</Link>
              <Link href="/plan-your-trip" className={styles.secondary}>Plan your trip</Link>
            </div>
          </div>
        </div>
      </section>

      <div className={styles.container}>
        <p className={styles.preview}>Website preview · AI-generated concept imagery; trips and operating details are not confirmed.</p>

        <section className={styles.discovery} aria-label="Explore Nepal or travel abroad">
          <div className={styles.twoColumn}>
            <PhotoCard title="Explore Nepal" href="/destinations/nepal" photo={media.nepal} style="wide">
              <p>From Himalayan trails to vibrant cities, discover possibilities in the landscapes, culture and nature of Nepal.</p>
            </PhotoCard>
            <PhotoCard title="Travel abroad" href="/travel-abroad" photo={media.outbound} style="wide">
              <p>Explore ideas for holidays from Nepal, from tropical beaches to cultural journeys abroad.</p>
            </PhotoCard>
          </div>
          <nav className={styles.categoryNav} aria-label="Travel by experience">
            {categories.map(category => <Link key={category.mark} href={`/experiences#${category.mark}`}>{category.name.replace(" & Retreats", "")}</Link>)}
          </nav>
        </section>

        <section className={styles.section} aria-label="Featured journey concepts">
          <SectionHeading title="Find your next escape" href="/experiences" link="All experiences" />
          <div className={styles.twoColumn}>
            {featured.map(experience => (
              <PhotoCard key={experience.slug} title={experience.title} href={`/experiences/${experience.slug}`} photo={experiencePhotos[experience.slug]}>
                <p className={styles.meta}>{experience.duration} <span>·</span> {experience.category}</p>
                <p>{experience.description}</p>
                <p className={styles.suitability}>{experience.suitability}</p>
              </PhotoCard>
            ))}
          </div>
        </section>

        <section className={styles.section} aria-label="Destinations in Nepal">
          <SectionHeading title="Places to discover" href="/destinations/nepal" link="Explore Nepal" />
          <div className={styles.threeColumn}>
            {destinations.slice(0, 3).map(destination => (
              <PhotoCard key={destination.slug} title={destination.title} href={`/destinations/nepal/${destination.slug}`} photo={destinationPhotos[destination.slug]} style="destination" sizes={threeColumnSizes}>
                <p>{destination.subtitle}</p>
              </PhotoCard>
            ))}
          </div>
        </section>

        <section className={styles.editorial} aria-labelledby="editorial-title">
          <TravelPhoto media={media.pottery} ratio="editorial" sizes={twoColumnSizes} />
          <div className={styles.editorialCopy}>
            <h2 id="editorial-title">Travel that brings you closer.</h2>
            <p>Meaningful journeys begin with curiosity. Make time for local life, conversations and the moments in between.</p>
            <Link className={styles.textLink} href="/stories#a-journey-around-a-table">Read our stories<Arrow /></Link>
            <Link className={styles.textLink} href="/about">Our approach<Arrow /></Link>
          </div>
        </section>

        <section className={styles.section} aria-label="Travel planning guides">
          <SectionHeading title="Plan with confidence" href="/guides" link="All travel guides" />
          <div className={styles.guideGrid}>
            {guides.map(guide => <article key={guide.slug} className={styles.guideCard}>
              <Link href={`/guides#${guide.slug}`} className={styles.guideLink}>
                <h3>{guide.title}<Arrow /></h3><p>{guide.description}</p>
              </Link>
            </article>)}
          </div>
        </section>
      </div>

      <section className={styles.closing} aria-labelledby="closing-title">
        <div className={styles.container}>
          <h2 id="closing-title">Your next escape starts here.</h2>
          <p>Tell us where you want to go and how you want to travel.</p>
          <Link href="/plan-your-trip" className={styles.primary}>Plan your trip</Link>
          <p className={styles.closingNote}>The planning form currently saves test enquiries locally only.</p>
        </div>
      </section>
    </div>
  );
}
