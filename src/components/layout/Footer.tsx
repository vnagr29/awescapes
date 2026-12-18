import Link from "next/link";
import styles from "./SiteChrome.module.css";

const footerGroups = [
  { title: "Explore", links: [{ href: "/destinations/nepal", label: "Explore Nepal" }, { href: "/travel-abroad", label: "Travel abroad" }, { href: "/experiences", label: "Experiences" }, { href: "/destinations", label: "All destinations" }] },
  { title: "Plan", links: [{ href: "/guides", label: "Travel guides" }, { href: "/stories", label: "Stories" }, { href: "/faqs", label: "Frequently asked questions" }, { href: "/tailor-made", label: "Tailor-made travel" }, { href: "/plan-your-trip", label: "Plan your trip" }] },
  { title: "About", links: [{ href: "/about", label: "About us" }, { href: "/responsible-travel", label: "Responsible travel" }, { href: "/contact", label: "Contact" }, { href: "/privacy", label: "Preview privacy notice" }] },
];

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.footerInner}>
        <div className={styles.footerGrid}>
          <div className={styles.footerBrand}>
            <Link href="/" className={styles.wordmark} aria-label="AweEscapes home">AweEscapes</Link>
            <p>Curated journeys in Nepal and beyond.</p>
            <p className={styles.previewNote}>Website preview. Operating details and photography are pending approval.</p>
          </div>
          {footerGroups.map(group => <nav key={group.title} aria-label={group.title + " footer"}>
            <h2>{group.title}</h2>
            {group.links.map(link => <Link href={link.href} key={link.href} prefetch={false}>{link.label}</Link>)}
          </nav>)}
        </div>
        <div className={styles.footerBottom}>© {new Date().getFullYear()} AweEscapes</div>
      </div>
    </footer>
  );
}
