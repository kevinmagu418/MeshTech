import type {Metadata} from 'next';
import {ProductGroups} from '@/components/catalog/product-groups';

export const metadata:Metadata={title:'Printer Spare Parts in Nakuru & Kenya',description:'Find printer drums, transfer belts, rollers, fuser units, maintenance kits, chips, boards and more at Mesh Tech Solutions in Nakuru, Kenya. Ask us to confirm fit for your printer model.',openGraph:{title:'Printer Spare Parts in Nakuru & Kenya | Mesh Tech Solutions',description:'Enquire about printer drums, transfer belts, rollers, fuser units, maintenance kits and other parts in Nakuru, Kenya.'}};
export default function SparePartsPage(){return <><section className="page-intro"><div className="wrap"><span className="eyebrow">MESH TECH / SPARE PARTS</span><h1 className="display-title">Find the part<br/>for the job.</h1><p>Browse the part groups and contact Mesh Tech with your printer make and model to confirm fit and availability.</p></div></section><ProductGroups kind="spareParts"/></>;}
