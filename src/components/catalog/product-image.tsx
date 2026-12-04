import Image from 'next/image';
import {Printer, Wrench} from 'lucide-react';
import type {Product} from '@/features/catalog/data/products';

export function ProductImage({product, sizes, priority=false}: {product:Product; sizes:string; priority?:boolean}) {
  if(!product.image) return <div className="product-fallback" role="img" aria-label={product.imageAlt}>
    {product.category==='Printer'?<Printer aria-hidden="true"/>:<Wrench aria-hidden="true"/>}<span>MESH TECH</span>
  </div>;
  return <Image src={product.image} alt={product.imageAlt} fill sizes={sizes} priority={priority} loading={priority ? undefined : 'lazy'}/>;
}
