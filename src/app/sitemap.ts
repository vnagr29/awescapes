import type { MetadataRoute } from "next";
import { approvedIndexablePaths, indexable, siteOrigin } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  if (!indexable) return [];
  return approvedIndexablePaths.map(path => ({ url: new URL(path, siteOrigin).href }));
}
