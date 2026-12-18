import Link from "next/link";
import { navigation } from "@/data/content";
import { MobileNavigation } from "./MobileNavigation";
import styles from "./SiteChrome.module.css";

export function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.headerInner}>
        <Link href="/" className={styles.wordmark} aria-label="AweEscapes home">AweEscapes</Link>
        <nav className={styles.desktopNav} aria-label="Main navigation">
          {navigation.map(item => <Link key={item.href} href={item.href} prefetch={false}>{item.label}</Link>)}
        </nav>
        <Link className={styles.headerCta} href="/plan-your-trip">Plan your trip</Link>
        <MobileNavigation />
      </div>
    </header>
  );
}
