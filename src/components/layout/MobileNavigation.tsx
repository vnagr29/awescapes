"use client";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { navigation } from "@/data/navigation";
import styles from "./SiteChrome.module.css";

// Native disclosure remains usable without JavaScript.
export function MobileNavigation() {
  const disclosure = useRef<HTMLDetailsElement>(null);
  const pathname = usePathname();
  function close() { if (disclosure.current) disclosure.current.open = false; }
  useEffect(() => { close(); }, [pathname]);
  useEffect(() => {
    function dismiss(event: PointerEvent) {
      if (event.target instanceof Node && !disclosure.current?.contains(event.target)) close();
    }
    document.addEventListener("pointerdown", dismiss);
    return () => document.removeEventListener("pointerdown", dismiss);
  }, []);
  return (
    <details ref={disclosure} className={styles.mobileNav} onKeyDown={event => {
      if (event.key === "Escape") { close(); disclosure.current?.querySelector("summary")?.focus(); }
    }}>
      <summary><span className="sr-only">Menu</span><span className={styles.menuIcon} aria-hidden="true"><i /><i /><i /></span></summary>
      <nav className={styles.mobilePanel} aria-label="Mobile navigation">
        {navigation.map(item => (
          <Link href={item.href} key={item.href} prefetch={false} onClick={close} aria-current={pathname === item.href ? "page" : undefined}>{item.label}</Link>
        ))}
        <Link href="/plan-your-trip" prefetch={false} onClick={close} className={styles.mobileCta}>Plan your trip</Link>
      </nav>
    </details>
  );
}
