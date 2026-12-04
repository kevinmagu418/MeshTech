'use client';

import {Minus, Plus, Trash2} from 'lucide-react';
import {useEnquiry} from '@/features/enquiry/context';
import {buildEnquiryMessage} from '@/lib/whatsapp';
import {WhatsAppButton} from './whatsapp-button';
import {ProductImage} from '@/components/catalog/product-image';

export function EnquiryList() {
  const {items, hydrated, setQuantity, remove, clear} = useEnquiry();
  if (!hydrated) return <div className="empty-state">Loading your enquiry list…</div>;
  if (!items.length) return <div className="empty-state"><p>Your enquiry list is empty.</p><a className="button button-navy" href="#products">Explore products</a></div>;
  return <>
    <div className="enquiry-lines">{items.map(({product, quantity}) => <article className="enquiry-line" key={product.id}>
      <div className="enquiry-image" aria-hidden="true">
        <ProductImage product={product} sizes="(max-width: 640px) 100px, 150px"/>
      </div>
      <div className="enquiry-info"><span className="eyebrow">{product.brand || product.group || product.category}</span><span className="enquiry-name">{product.name}</span>
        {product.modelNumber && <span className="model-number">Model: {product.modelNumber}</span>}
        <div className="enquiry-controls"><div className="quantity-control" aria-label={`Quantity ${quantity}`}>
          <button onClick={() => setQuantity(product.id, quantity - 1)} aria-label="Decrease quantity"><Minus size={14}/></button><span>{quantity}</span>
          <button onClick={() => setQuantity(product.id, quantity + 1)} aria-label="Increase quantity"><Plus size={14}/></button>
        </div><button className="remove-button" onClick={() => remove(product.id)}><Trash2 size={15}/> Remove Item</button></div>
      </div>
    </article>)}</div>
    <div className="enquiry-actions"><button className="text-button" onClick={clear}>Clear Enquiry List</button><WhatsAppButton message={buildEnquiryMessage(items)}>Send Enquiry on WhatsApp</WhatsAppButton></div>
  </>;
}
