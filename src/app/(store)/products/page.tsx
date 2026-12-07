import type {Metadata} from 'next';
import {ProductCatalogue} from '@/components/catalog/product-catalogue';

export const metadata:Metadata={title:'Printer, Toner & Spare Parts Catalogue',description:'Browse Kyocera, Ricoh and Konica Minolta bizhub printers and toners, printer spare parts and consumables from Mesh Tech Solutions in Nakuru, Kenya.',openGraph:{title:'Printer, Toner & Spare Parts Catalogue | Mesh Tech Solutions',description:'Explore Kyocera, Ricoh and bizhub printers and toners, printer parts and consumables in Nakuru, Kenya.'}};
export default function ProductsPage(){return <ProductCatalogue/>;}
