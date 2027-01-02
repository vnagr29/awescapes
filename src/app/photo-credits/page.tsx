import Image from "next/image";
import { photoCredits, photoCreditId } from "@/data/photo-credits";
import { pageMetadata } from "@/lib/seo";
import { TravelBreadcrumbs } from "@/components/discovery/TravelPageElements";
import shared from "@/components/discovery/Discovery.module.css";
import styles from "./PhotoCredits.module.css";

export const metadata = pageMetadata("Photography credits","Meet the photographers behind AweEscapes’ documentary images, and find original sources, licenses and adaptation details.","/photo-credits");

export default function PhotoCreditsPage() {
  return <div className={shared.page}><div className={shared.wrap}>
    <TravelBreadcrumbs items={[{label:"Photo credits"}]}/>
    <header className={shared.titleBlock}><p className={shared.kicker}>BEHIND THE IMAGES</p><h1>Photography credits.</h1><p>Independent photographers help us show the real landscapes of Nepal. Their original photographs are linked below, with the rights and credit for each image.</p></header>
    <p className={shared.notice}>These images provide geographic and historical context, not evidence of AweEscapes guests, services or current trail conditions. No photographer or subject endorsement is implied. Some other images on the site are labelled AI-generated concepts.</p>
    <div className={styles.grid}>{photoCredits.map(photo=><article className={styles.card} key={photo.src} id={photoCreditId(photo.src)}>
      <Image src={photo.src} alt={photo.caption} width={320} height={210} sizes="(max-width: 767px) calc(100vw - 64px), 240px" className={styles.thumb}/>
      <div><h2>{photo.caption}</h2><p><strong>Photographer:</strong> {photo.author}</p>
      <p><a href={photo.source}>Original photograph and source ↗</a> · <a href={photo.licenseUrl}>{photo.license} ↗</a></p>
      <p className={styles.note}>Converted to WebP, resized and display-cropped; original camera metadata not retained. Image adaptations retain the original photo license.</p></div>
    </article>)}</div>
    <p className={styles.note}>The image licenses apply to these photographs, not unrelated website text or code. Social preview cards carry their separate printed attribution. <a href="https://creativecommons.org/share-your-work/cclicenses/">About Creative Commons licenses ↗</a></p>
  </div></div>;
}
