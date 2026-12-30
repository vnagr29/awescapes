import Link from "next/link";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { TravelPhoto } from "@/components/ui/TravelPhoto";
import { PhotoCredit } from "@/components/ui/PhotoCredit";
import type { TravelMedia } from "@/data/homepage-media";
import styles from "./Discovery.module.css";

type Crumb = { label: string; href?: string };
export function TravelBreadcrumbs({ items }: { items: Crumb[] }) {
  return <div className={styles.breadcrumbs}><Breadcrumbs items={items} /></div>;
}

export function TravelMasthead({ title, description, media, breadcrumbs, actions }: {
  title: string; description: string; media: TravelMedia; breadcrumbs: Crumb[];
  actions?: { href: string; label: string; secondary?: boolean }[];
}) {
  return <>
    <TravelBreadcrumbs items={breadcrumbs} />
    <div className={styles.masthead}>
      <div><h1>{title}</h1><p>{description}</p>
        {actions?.length ? <div className={styles.actions}>{actions.map(action => <Link key={action.href} href={action.href} className={action.secondary ? styles.secondary : styles.primary}>{action.label}</Link>)}</div> : null}
      </div>
      {media.attribution ? <figure className={styles.mastheadPhoto}><TravelPhoto media={media} ratio="landscape" sizes="(max-width: 767px) calc(100vw - 32px), (max-width: 1279px) 48vw, 584px" priority/><figcaption><PhotoCredit media={media}/></figcaption></figure> : <TravelPhoto media={media} ratio="landscape" sizes="(max-width: 767px) calc(100vw - 32px), (max-width: 1279px) 48vw, 584px" priority />}
    </div>
  </>;
}
export function ConceptNotice({ children = "Website preview · AI-generated concept imagery. Journey details, prices and availability are not confirmed." }: { children?: React.ReactNode }) {
  return <p className={styles.notice}>{children}</p>;
}
export function PlanningInvitation({ title = "Make the journey yours.", description = "Tell us what you’re interested in and how much time you have.", href = "/plan-your-trip", label = "Plan your trip" }: { title?: string; description?: string; href?: string; label?: string }) {
  return <section className={styles.closing}><div><h2>{title}</h2><p>{description} Enquiry submission is available for local testing only.</p></div><Link className={styles.primary} href={href}>{label}</Link></section>;
}
