'use client';

import { useState } from 'react';
import { Search, SlidersHorizontal } from 'lucide-react';
import { products, type ProductCategory } from '@/features/catalog/data/products';
import { ProductGrid } from './product-grid';

const sections: {
  id: string;
  category: ProductCategory;
  title: string;
  intro: string;
}[] = [
  {
    id: 'printers',
    category: 'Printer',
    title: 'Printers',
    intro: 'Kyocera, Ricoh and Konica Minolta printers. Ask us about new and refurbished options.',
  },
  {
    id: 'spare-parts',
    category: 'Spare part',
    title: 'Spare parts',
    intro: 'Share your printer make and model so we can help identify a suitable part.',
  },
  {
    id: 'consumables',
    category: 'Consumable',
    title: 'Ink, toner & consumables',
    intro: 'Tell us which printer you use and our team will help confirm the right consumable.',
  },
];

export function ProductCatalogue() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<ProductCategory | 'All'>('All');
  const [brand, setBrand] = useState('All brands');
  const [sort, setSort] = useState('Featured');
  const brands = [...new Set(products.map((product) => product.brand).filter(Boolean))].sort();

  const filtered = products
    .filter(
      (product) =>
        (category === 'All' || product.category === category) &&
        (brand === 'All brands' || product.brand === brand) &&
        (!query ||
          `${product.name} ${product.brand} ${product.modelNumber ?? ''} ${product.group ?? ''}`
            .toLowerCase()
            .includes(query.toLowerCase())),
    )
    .sort((a, b) =>
      sort === 'A to Z'
        ? a.name.localeCompare(b.name)
        : sort === 'Category'
          ? a.category.localeCompare(b.category) || a.name.localeCompare(b.name)
          : 0,
    );

  return (
    <div className="catalogue-wrap wrap">
      <div className="catalogue-tools" aria-label="Filter the catalogue">
        <label className="catalogue-search">
          <Search size={19} aria-hidden="true" />
          <span className="sr-only">Search products, brands or models</span>
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search products or brands"
          />
        </label>
        <label className="filter-select">
          <SlidersHorizontal size={17} aria-hidden="true" />
          <span className="sr-only">Filter by category</span>
          <select value={category} onChange={(event) => setCategory(event.target.value as ProductCategory | 'All')}>
            <option value="All">All products</option>
            <option value="Printer">Printers</option>
            <option value="Spare part">Spare parts</option>
            <option value="Consumable">Consumables</option>
          </select>
        </label>
        <label className="filter-select">
          <span className="sr-only">Filter by brand</span>
          <select value={brand} onChange={(event) => setBrand(event.target.value)}>
            <option>All brands</option>
            {brands.map((name) => <option key={name}>{name}</option>)}
          </select>
        </label>
        <label className="filter-select">
          <span className="sr-only">Sort products</span>
          <select value={sort} onChange={(event) => setSort(event.target.value)}>
            <option>Featured</option>
            <option>A to Z</option>
            <option>Category</option>
          </select>
        </label>
      </div>

      <div className="catalogue-result" aria-live="polite">
        <span>{filtered.length} {filtered.length === 1 ? 'product' : 'products'}</span>
        {brand !== 'All brands' || category !== 'All' || query ? (
          <button
            className="text-button"
            onClick={() => { setQuery(''); setBrand('All brands'); setCategory('All'); setSort('Featured'); }}
          >
            Clear filters
          </button>
        ) : null}
      </div>

      {filtered.length ? sections.map((section) => {
        const items = filtered.filter((product) => product.category === section.category);

        return (
          <section className="catalogue-group" id={section.id} key={section.id}>
            <div className="section-heading">
              <div>
                <h2>{section.title}</h2>
                <p>{section.intro}</p>
              </div>
            </div>
            {items.length ? <ProductGrid items={items} /> : (
              <p className="group-empty">Adjust your filters to see more {section.title.toLowerCase()}.</p>
            )}
          </section>
        );
      }) : (
        <div className="catalog-empty">
          <p>No products match that search yet. Try another term or contact us and we will help you find it.</p>
          <button className="button button-navy" onClick={() => { setQuery(''); setBrand('All brands'); setCategory('All'); setSort('Featured'); }}>
            Show all products
          </button>
        </div>
      )}
    </div>
  );
}
