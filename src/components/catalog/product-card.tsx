import type {Product} from '@/features/catalog/data/products';
import {AddToEnquiry} from '@/components/enquiry/add-to-enquiry';
import {ProductImage} from './product-image';

export function ProductCard({product}: {product: Product}) {
  return <article className="product-card">
    <div className="product-visual">
      <ProductImage product={product} sizes="(max-width: 600px) 50vw, (max-width: 1000px) 33vw, 25vw"/>
    </div>
    <div className="product-card-copy"><div className="product-meta"><span>{product.category}</span><span>{product.brand || product.group || 'Ask us'}</span></div>
      <h3 className="product-name">{product.name}</h3>
      {product.modelNumber && <span className="product-model">Model: {product.modelNumber}</span>}
      <p>{product.description}</p><AddToEnquiry productId={product.id}/>
    </div>
  </article>;
}
