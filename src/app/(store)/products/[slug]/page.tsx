import type {Metadata} from 'next';
import {products} from '@/features/catalog/data/products';
import {ProductDetail} from '@/components/catalog/product-detail';

export function generateStaticParams(){return products.map(({slug})=>({slug}));}
export async function generateMetadata({params}:{params:Promise<{slug:string}>}):Promise<Metadata>{
  const {slug}=await params;const product=products.find((item)=>item.slug===slug);
  if(!product)return {title:'Product not found'};
  const images=product.image&&process.env.NEXT_PUBLIC_SITE_URL?[new URL(product.image,process.env.NEXT_PUBLIC_SITE_URL).toString()]:undefined;
  const description=`Enquire about ${product.name}${product.brand?` by ${product.brand}`:''} from Mesh Tech Solutions in Nakuru, Kenya. Contact us to confirm compatibility and availability.`;
  return {title:`${product.name} in Nakuru`,description,openGraph:{title:`${product.name} in Nakuru | Mesh Tech Solutions`,description,...(images?{images}:{})}};
}
export default async function ProductPage({params}:{params:Promise<{slug:string}>}){
  const {slug}=await params;
  const product=products.find((item)=>item.slug===slug);
  if(!product)return <ProductDetail slug={slug}/>;
  const structuredProduct={
    '@context':'https://schema.org',
    '@type':'Product',
    name:product.name,
    description:product.description,
    ...(process.env.NEXT_PUBLIC_SITE_URL?{url:new URL(`/products/${product.slug}`,process.env.NEXT_PUBLIC_SITE_URL).toString()}:{ }),
    ...(product.image&&process.env.NEXT_PUBLIC_SITE_URL?{image:new URL(product.image,process.env.NEXT_PUBLIC_SITE_URL).toString()}:{ }),
    ...(product.brand?{brand:{'@type':'Brand',name:product.brand}}:{}),
    category:product.group||product.category,
  };
  return <><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(structuredProduct).replace(/</g,'\\u003c')}}/><ProductDetail slug={slug}/></>;
}
