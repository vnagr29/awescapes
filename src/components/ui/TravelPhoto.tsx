import Image from "next/image";
import type { CSSProperties } from "react";
import type { TravelMedia } from "@/data/homepage-media";
import styles from "./TravelPhoto.module.css";

type Props = {
  media: TravelMedia;
  sizes: string;
  ratio?: "hero" | "landscape" | "destination" | "wide" | "editorial";
  priority?: boolean;
  decorative?: boolean;
};

export function TravelPhoto({ media, sizes, ratio = "landscape", priority = false, decorative = false }: Props) {
  const style = {
    "--photo-position": media.focalPoint,
    "--photo-mobile-position": media.mobileFocalPoint || media.focalPoint,
  } as CSSProperties;
  return (
    <div className={`${styles.frame} ${styles[ratio]}`} style={style}>
      <Image src={media.src} alt={decorative ? "" : media.alt} fill sizes={sizes}
        loading={priority ? "eager" : "lazy"} fetchPriority={priority ? "high" : undefined}
        className={styles.image} />
    </div>
  );
}
