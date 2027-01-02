import { stories } from "@/data/content";
import { EditorialIndex } from "@/components/editorial/EditorialIndex";
import { pageMetadata } from "@/lib/seo";
export const metadata = pageMetadata("Travel stories & local life", "Original editorial previews about slow travel, food, curiosity and respectful encounters in Nepal.", "/stories");
export default function StoriesPage() { return <EditorialIndex base="/stories" kind="Stories" title="A slower look at the world." description="A few ideas for seeing more by doing a little less. Original editorial samples from the AweEscapes point of view." items={stories} />; }

