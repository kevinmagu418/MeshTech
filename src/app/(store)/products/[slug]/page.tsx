import type {Metadata} from 'next';
import {products} from '@/features/catalog/data/products';
import {ProductDetail} from '@/components/catalog/product-detail';

export function generateStaticParams(){return products.map(({slug})=>({slug}));}
export async function generateMetadata({params}:{params:Promise<{slug:string}>}):Promise<Metadata>{
  const {slug}=await params;const product=products.find((item)=>item.slug===slug);
  if(!product)return {title:'Product not found'};
  const images=product.image&&process.env.NEXT_PUBLIC_SITE_URL?[new URL(product.image,process.env.NEXT_PUBLIC_SITE_URL).toString()]:undefined;
  return {title:product.name,description:`Enquire about ${product.name} from Mesh Tech Solutions. Contact us to confirm details and availability.`,openGraph:{title:`${product.name} | Mesh Tech Solutions`,description:`Enquire about ${product.name} from Mesh Tech Solutions.`,...(images?{images}:{})}};
}
export default async function ProductPage({params}:{params:Promise<{slug:string}>}){const {slug}=await params;return <ProductDetail slug={slug}/>;}
