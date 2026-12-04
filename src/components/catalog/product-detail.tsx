import Link from 'next/link';
import {ArrowLeft, ArrowUpRight} from 'lucide-react';
import {products} from '@/features/catalog/data/products';
import {AddToEnquiry} from '@/components/enquiry/add-to-enquiry';
import {WhatsAppButton} from '@/components/enquiry/whatsapp-button';
import {productEnquiryMessage} from '@/lib/whatsapp';
import {ProductGrid} from './product-grid';
import {ProductImage} from './product-image';

export function ProductDetail({slug}: {slug: string}) {
  const product = products.find((item)=>item.slug===slug);
  if (!product) return <section className="wrap not-found"><span className="eyebrow">PRODUCT NOT FOUND</span><h1 className="display-title">That listing isn’t here.</h1><Link className="button button-navy" href="/products">Browse products</Link></section>;
  const related=products.filter((item)=>item.category===product.category && item.id!==product.id).slice(0,3);
  return <><div className="wrap breadcrumbs"><Link href="/products"><ArrowLeft size={15}/>All products</Link><span>/</span><span>{product.name}</span></div>
    <article className="wrap product-detail"><div className="detail-visual"><ProductImage product={product} priority sizes="(max-width: 800px) 100vw, 55vw"/></div>
      <div className="detail-copy"><span className="eyebrow">{product.category} / {product.brand || 'Mesh Tech Solutions'}</span><h1>{product.name}</h1>
        {product.modelNumber && <p className="detail-model">Model: {product.modelNumber}</p>}
        <p className="detail-description">{product.description}</p><p className="availability-note">Contact us to confirm availability.</p>
        <div className="detail-actions"><AddToEnquiry productId={product.id} detail/><WhatsAppButton className="button button-outline" message={productEnquiryMessage(product)}>Ask about this product</WhatsAppButton></div>
        <div className="detail-note"><span className="eyebrow">PRODUCT DETAILS</span><p>Product details are confirmed directly with Mesh Tech for each enquiry.</p></div>
      </div></article>
    {related.length>0&&<section className="wrap related-section"><div className="section-heading"><div><span className="eyebrow">KEEP EXPLORING</span><h2>Related listings</h2></div><Link href="/products">All products <ArrowUpRight size={16}/></Link></div><ProductGrid items={related}/></section>}
  </>;
}
