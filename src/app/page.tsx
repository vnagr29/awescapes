import { pageMetadata } from "@/lib/seo";
import { PhotoHomepage } from "@/components/home/PhotoHomepage";

export const metadata = pageMetadata(
  "Nepal trekking and Himalayan adventure",
  "Explore Nepal trekking ideas, compare Himalayan regions and prepare for a route that matches your experience. Discover AweEscapes and plan your next adventure.",
  "/",
);

export default function Home() { return <PhotoHomepage />; }
