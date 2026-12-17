import { notFound } from "next/navigation";
import { stories } from "@/data/content";
import { EditorialArticle } from "@/components/editorial/EditorialArticle";
import { pageMetadata } from "@/lib/seo";
type Props = { params: Promise<{slug: string}> };
export const dynamicParams = false;
export function generateStaticParams() { return stories.map(item=>({slug:item.slug})); }
export async function generateMetadata({params}:Props) {
  const {slug}=await params; const item=stories.find(entry=>entry.slug===slug);
  return item ? {...pageMetadata(item.title,item.description,`/stories/${slug}`),robots:{index:false,follow:true}} : {};
}
export default async function StoryPage({params}:Props) {
  const {slug}=await params; const item=stories.find(entry=>entry.slug===slug);
  if(!item) notFound();
  return <EditorialArticle item={item} related={stories} base="/stories" kind="Stories" />;
}
