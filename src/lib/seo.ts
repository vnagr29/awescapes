import type { Metadata } from "next";
import editorialIndexPaths from "@/data/indexable-paths.json";
import { trekPhotos } from "@/data/trek-photos";

export const siteOrigin = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

// Jan 1 owner approval: index only reviewed public editorial guides, not
// transactional placeholders or illustrative package pages. Both the flag
// and the exact canonical production origin are required; staging stays closed.
export const approvedIndexablePaths: readonly string[] = editorialIndexPaths;
export const indexable = process.env.NEXT_PUBLIC_INDEXABLE === "true"
  && siteOrigin === "https://aweescapes.com" && approvedIndexablePaths.length > 0;

// Share previews are static, attributed editorial artwork, not package ads.
const defaultSharePhoto = trekPhotos["annapurna-base-camp"];
function shareImage(path: string) {
  const slug = path.startsWith("/treks/") ? path.slice("/treks/".length) : "";
  const photo = Object.hasOwn(trekPhotos, slug) ? trekPhotos[slug] : defaultSharePhoto;
  const filename = Object.hasOwn(trekPhotos, slug) ? slug : "default";
  return {
    url: new URL(`/images/share/${filename}.jpg`, siteOrigin).href,
    width: 1200,
    height: 630,
    type: "image/jpeg",
    alt: `AweEscapes editorial preview. ${photo.caption}. Photo: ${photo.author}; ${photo.license}; resized, cropped and composed.`,
  };
}

export function pageMetadata(title: string, description: string, path: string): Metadata {
  const brandedTitle = title.endsWith(" | AweEscapes") ? title : `${title} | AweEscapes`;
  const url = new URL(path, siteOrigin).href;
  const image = shareImage(path);
  return {
    title: { absolute: brandedTitle },
    description,
    alternates: { canonical: url },
    robots: { index: indexable && approvedIndexablePaths.includes(path), follow: true },
    openGraph: { title: brandedTitle, description, url, type: "website", siteName: "AweEscapes", images: [image] },
    twitter: { card: "summary_large_image", title: brandedTitle, description, images: [{url: image.url, alt: image.alt}] },
  };
}
