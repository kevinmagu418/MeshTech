import type {MetadataRoute} from 'next';
import {products} from '@/features/catalog/data/products';

export default function sitemap():MetadataRoute.Sitemap {
  const base=process.env.NEXT_PUBLIC_SITE_URL;
  if(!base) return [];
  const pages=['/','/products','/printers','/spare-parts','/consumables','/services','/contact'];
  return [
    ...pages.map((path)=>({url:new URL(path,base).toString(),changeFrequency:'weekly' as const})),
    ...products.map(({slug})=>({url:new URL(`/products/${slug}`,base).toString(),changeFrequency:'monthly' as const})),
  ];
}
