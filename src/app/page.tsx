import { pageMetadata } from "@/lib/seo";
import { PhotoHomepage } from "@/components/home/PhotoHomepage";

export const metadata = pageMetadata(
  "Nepal trekking & Himalayan adventure",
  "Compare five Nepal trekking routes by time, effort and altitude. Explore practical guides and plan your Himalayan adventure.",
  "/",
);

export default function Home() { return <PhotoHomepage />; }
