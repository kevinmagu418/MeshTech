import type {Metadata} from 'next';
import {ProductCatalogue} from '@/components/catalog/product-catalogue';

export const metadata:Metadata={title:'Product Catalogue',description:'Browse and search printer, spare part and consumable listings from Mesh Tech Solutions.',openGraph:{title:'Product Catalogue | Mesh Tech Solutions',description:'Explore printers, parts and consumables.'}};
export default function ProductsPage(){return <ProductCatalogue/>;}
