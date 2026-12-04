import type {Metadata} from 'next';
import {ProductGroups} from '@/components/catalog/product-groups';

export const metadata:Metadata={title:'Printer Spare Parts in Kenya',description:'Find printer spare parts in Kenya for new and refurbished equipment. Contact Mesh Tech Solutions with your printer make and model to confirm parts, compatibility and availability.',openGraph:{title:'Printer Spare Parts in Kenya | Mesh Tech Solutions',description:'Enquire about printer spare parts for new and refurbished equipment.'}};
export default function SparePartsPage(){return <><section className="page-intro"><div className="wrap"><span className="eyebrow">MESH TECH / SPARE PARTS</span><h1 className="display-title">Find the part<br/>for the job.</h1><p>Browse the part groups and contact Mesh Tech with your printer make and model to confirm fit and availability.</p></div></section><ProductGroups kind="spareParts"/></>;}
