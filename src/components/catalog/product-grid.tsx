import type {Product} from '@/features/catalog/data/products';
import {ProductCard} from './product-card';
import {ScrollReveal} from '@/components/shared/scroll-reveal';

export function ProductGrid({items}: {items: Product[]}) {
  if (!items.length) return <div className="catalog-empty"><p>Contact Mesh Tech to ask about this product group.</p><a href="/contact">Contact the team</a></div>;
  return <div className="product-grid">{items.map((product)=><ScrollReveal className="product-reveal" key={product.id}><ProductCard product={product}/></ScrollReveal>)}</div>;
}
