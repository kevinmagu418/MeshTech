'use client';

import Image from 'next/image';
import {Minus, Package, Plus, ShoppingBag, Trash2} from 'lucide-react';
import {useState} from 'react';
import {useEnquiry} from '@/features/enquiry/context';
import {buildEnquiryMessage} from '@/lib/whatsapp';
import type {Product} from '@/features/catalog/data/products';
import {WhatsAppButton} from './whatsapp-button';
import Link from 'next/link';

function EnquiryThumbnail({product}: {product: Product}) {
  const [imageFailed, setImageFailed] = useState(false);

  if (!product.image || imageFailed) {
    return (
      <div className="enquiry-image-fallback" role="img" aria-label={`${product.name} image unavailable`}>
        <Package size={23} aria-hidden="true" />
      </div>
    );
  }

  return (
    <Image
      src={product.image}
      alt={product.imageAlt}
      fill
      sizes="68px"
      loading="lazy"
      onError={() => setImageFailed(true)}
    />
  );
}

export function EnquiryItems() {
  const {items, setQuantity, remove} = useEnquiry();

  return (
    <div className="enquiry-lines">
      {items.map(({product, quantity}) => (
        <article className="enquiry-line" key={product.id}>
          <div className="enquiry-image">
            <EnquiryThumbnail product={product} />
          </div>
          <div className="enquiry-info">
            <span className="enquiry-brand">{product.brand || product.group || product.category}</span>
            <span className="enquiry-name">{product.name}</span>
            {product.modelNumber && <span className="model-number">Model: {product.modelNumber}</span>}
            <div className="enquiry-controls">
              <div className="quantity-control" aria-label={`Quantity for ${product.name}`}>
                <button
                  type="button"
                  onClick={() => setQuantity(product.id, quantity - 1)}
                  aria-label={`Decrease ${product.name} quantity`}
                  disabled={quantity <= 1}
                >
                  <Minus size={15} aria-hidden="true" />
                </button>
                <span aria-live="polite">{quantity}</span>
                <button
                  type="button"
                  onClick={() => setQuantity(product.id, quantity + 1)}
                  aria-label={`Increase ${product.name} quantity`}
                  disabled={quantity >= 99}
                >
                  <Plus size={15} aria-hidden="true" />
                </button>
              </div>
              <button
                className="remove-button"
                type="button"
                onClick={() => remove(product.id)}
                aria-label={`Remove ${product.name} from enquiry list`}
              >
                <Trash2 size={15} aria-hidden="true" />
                <span>Remove</span>
              </button>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}

export function EnquiryList() {
  const {items, hydrated, clear} = useEnquiry();

  if (!hydrated) return <div className="empty-state">Loading your enquiry list...</div>;
  if (!items.length) {
    return (
      <div className="empty-state">
        <ShoppingBag size={32} aria-hidden="true" />
        <h2>Your enquiry list is empty</h2>
        <p>Explore our products and add the items you&apos;d like to enquire about.</p>
        <Link className="button button-navy" href="/#products">Browse Products</Link>
      </div>
    );
  }

  return (
    <>
      <EnquiryItems />
      <div className="enquiry-actions">
        <button className="text-button" type="button" onClick={clear}>Clear Enquiry List</button>
        <WhatsAppButton message={buildEnquiryMessage(items)}>Send Enquiry on WhatsApp</WhatsAppButton>
      </div>
    </>
  );
}
