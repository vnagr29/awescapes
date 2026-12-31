import type { Metadata } from "next";

export const siteOrigin = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

// Keep the preview fail-closed, even if the environment flag is misconfigured.
// An explicit, separately authorized launch review must populate canonical paths
// with approved content. The same list controls metadata and the sitemap.
export const approvedIndexablePaths: readonly string[] = [];
export const indexable = process.env.NEXT_PUBLIC_INDEXABLE === "true" && approvedIndexablePaths.length > 0;

export function pageMetadata(title: string, description: string, path: string): Metadata {
  const brandedTitle = title.endsWith(" | AweEscapes") ? title : `${title} | AweEscapes`;
  const url = new URL(path, siteOrigin).href;
  return {
    title: { absolute: brandedTitle },
    description,
    alternates: { canonical: url },
    robots: { index: indexable && approvedIndexablePaths.includes(path), follow: true },
    openGraph: { title: brandedTitle, description, url, type: "website", siteName: "AweEscapes" },
  };
}
