import Link from "next/link";
import styles from "@/app/home.module.css";

export function HeroDiscovery() {
  return (
    <nav className={`${styles.discoveryBar} ${styles.trekDiscovery}`} aria-label="Start planning a Nepal trek">
      <strong>Find your trail</strong>
      <Link className={styles.outline} href="/guides/choosing-a-nepal-trek" prefetch={false}>First time trekking?</Link>
      <Link className={styles.primary} href="/experiences/trekking" prefetch={false}>Explore treks <span aria-hidden="true">→</span></Link>
    </nav>
  );
}

