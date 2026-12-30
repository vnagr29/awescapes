import Image from "next/image";
import { trekPhotos } from "@/data/trek-photos";
import styles from "./TrekPhoto.module.css";

export function TrekPhoto({slug,priority=false,sizes="(max-width: 767px) calc(100vw - 64px), (max-width: 1279px) 45vw, 580px"}:{slug:string;priority?:boolean;sizes?:string}){
  const photo=trekPhotos[slug];
  if(!photo) return null;
  return <figure className={styles.figure} data-trek-photo={slug}>
    <div className={styles.frame}>
      <Image src={photo.src} alt={photo.alt} width={photo.width} height={photo.height}
        sizes={sizes}
        loading={priority?"eager":"lazy"} fetchPriority={priority?"high":undefined}
        style={{objectPosition:photo.position}} className={styles.photo}/>
    </div>
    <figcaption className={styles.caption}><strong>{photo.caption}</strong>
      <span>Photo: <a href={photo.source}>{photo.author}</a> · <a href={photo.licenseUrl}>{photo.license}</a> · resized and display-cropped.</span>
    </figcaption>
  </figure>
}
