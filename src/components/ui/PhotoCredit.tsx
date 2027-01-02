import type { TravelMedia } from "@/data/homepage-media";
import { photoCreditHref } from "@/lib/photo-credit-links";
import styles from "./TravelPhoto.module.css";

/** One compact link per use; the target contains the complete license record. */
export function CompactPhotoCredit({src,caption,documentary=true}: {src:string;caption:string;documentary?:boolean}) {
  return <span className={styles.credit} {...(documentary ? {"data-photo-credit":src} : {})}>
    <a href={photoCreditHref(src)} aria-label={`Photo credit: ${caption}`}>Photo credit</a>
  </span>;
}
export function PhotoCredit({media}: {media: TravelMedia}) {
  if (!media.attribution) return null;
  return <CompactPhotoCredit src={media.src} caption={media.attribution.caption}/>;
}
