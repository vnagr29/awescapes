import { guides } from "@/data/content";
import { EditorialIndex } from "@/components/editorial/EditorialIndex";
import { pageMetadata } from "@/lib/seo";
export const metadata = pageMetadata("Nepal trekking & travel guides", "Compare Nepal trekking routes, check seasonal and permit guidance, plan trail access and use a printable packing checklist.", "/guides");
export default function GuidesPage() { return <EditorialIndex base="/guides" kind="Travel guides" title="Plan your Nepal adventure." description="Get practical answers on route choice, packing, seasons, permits and access before exploring other travel ideas." items={guides} />; }

