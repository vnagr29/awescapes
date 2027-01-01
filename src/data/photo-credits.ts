import { destinationMedia, documentaryMedia, editorialTrekMedia } from "./homepage-media";
import { trekPhotos } from "./trek-photos";
import { dayTripPhotos } from "./day-trip-photos";

// Stable one-to-one anchors allow short credits beside photos without losing
// authorship, source, license or modification information.
export function photoCreditId(src: string) {
  return src.replace(/^\/images\//, "").replace(/\.webp$/, "").replaceAll("/", "-");
}
export function photoCreditHref(src: string) {
  return "/photo-credits#" + photoCreditId(src);
}
type Credit = {src:string; caption:string; author:string; source:string; license:string; licenseUrl:string};
const trekCredits: Credit[] = Object.values(trekPhotos).map(photo => ({
  src:photo.src,caption:photo.caption,author:photo.author,source:photo.source,
  license:photo.license,licenseUrl:photo.licenseUrl,
}));
const documentaryCredits: Credit[] = [...Object.values(destinationMedia), ...Object.values(editorialTrekMedia), ...Object.values(documentaryMedia), ...Object.values(dayTripPhotos)].flatMap(media =>
  media.attribution ? [{src:media.src,caption:media.attribution.caption,author:media.credit,source:media.source,license:media.attribution.license,licenseUrl:media.attribution.licenseUrl}] : []
);
export const photoCredits = Array.from(new Map([...documentaryCredits,...trekCredits].map(photo => [photo.src,photo])).values()).map(photo => photo.src === "/images/treks/annapurna-base-camp.webp" ? {...photo, author:"Rosan Harmens (Commons version includes prior light/contrast adjustments by Yann)"} : photo);
