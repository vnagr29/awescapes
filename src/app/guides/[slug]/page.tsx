import { notFound } from "next/navigation";
import { guides } from "@/data/content";
import { EditorialArticle } from "@/components/editorial/EditorialArticle";
import { pageMetadata } from "@/lib/seo";
type Props = { params: Promise<{slug: string}> };
export const dynamicParams = false;
export function generateStaticParams() { return guides.map(item=>({slug:item.slug})); }
export async function generateMetadata({params}:Props) {
  const {slug}=await params; const item=guides.find(entry=>entry.slug===slug);
  return item ? {...pageMetadata(item.title,item.description,`/guides/${slug}`),robots:{index:false,follow:true}} : {};
}
export default async function GuidePage({params}:Props) {
  const {slug}=await params; const item=guides.find(entry=>entry.slug===slug);
  if(!item) notFound();
  return <EditorialArticle item={item} related={guides} base="/guides" kind="Travel guides" />;
}
