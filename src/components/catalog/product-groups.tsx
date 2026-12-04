import Link from 'next/link';
import {ArrowUpRight} from 'lucide-react';
import {products, productGroups} from '@/features/catalog/data/products';
import type {ProductCategory} from '@/features/catalog/data/products';
import {ProductGrid} from './product-grid';

export function ProductGroups({kind}: {kind:'spareParts'|'consumables'}) {
  const titles=kind==='spareParts'?productGroups.spareParts:productGroups.consumables;
  const category:ProductCategory=kind==='spareParts'?'Spare part':'Consumable';
  const items=products.filter((product)=>product.category===category);
  return <div className="wrap grouped-catalogue">{titles.map((title)=>{
    const matches=items.filter((product)=>product.group===title);
    return <section className="product-group" key={title}><div className="section-heading"><div><span className="eyebrow">{kind==='spareParts'?'SPARE PARTS':'CONSUMABLES'}</span><h2>{title}</h2></div>{!matches.length&&<span className="group-availability">Ask us about this group</span>}</div>{matches.length?<ProductGrid items={matches}/>:<p className="group-note">Contact Mesh Tech to ask about {title.toLowerCase()}.</p>}</section>;
  })}<div className="grouped-catalogue-footer"><Link href="/products">Browse all catalogue listings <ArrowUpRight size={16}/></Link></div></div>;
}
