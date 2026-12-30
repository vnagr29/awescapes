import type { TravelMedia } from "@/data/homepage-media";
import styles from "./TravelPhoto.module.css";

/** Always render beside, not inside, another link. Credits are per photograph. */
export function PhotoCredit({media}: {media: TravelMedia}) {
  if (!media.attribution) return null;
  return <span className={styles.credit} data-photo-credit={media.src}>
    <strong>{media.attribution.caption}</strong>
    <span>Photo: <a href={media.source}>{media.credit}</a> · <a href={media.attribution.licenseUrl}>{media.attribution.license}</a> · resized and display-cropped.</span>
  </span>;
}
