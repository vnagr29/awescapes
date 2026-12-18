import { pageMetadata } from "@/lib/seo";
import { PhotoHomepage } from "@/components/home/PhotoHomepage";

export const metadata = pageMetadata(
  "Nepal travel and journeys abroad",
  "Explore Nepal trekking, culture, wildlife and holiday ideas from Nepal. Discover AweEscapes journey concepts and plan your next adventure.",
  "/",
);

export default function Home() { return <PhotoHomepage />; }
