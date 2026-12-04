import type {Metadata} from 'next';
import {ProductGroups} from '@/components/catalog/product-groups';

export const metadata:Metadata={title:'Printer Consumables in Kenya',description:'Browse ink cartridges, toner cartridges, refill powder and drum cartridges from Mesh Tech Solutions in Kenya. Contact us with your printer details to confirm a suitable option.',openGraph:{title:'Printer Consumables in Kenya | Mesh Tech Solutions',description:'Browse printer ink, toner and other consumables in Kenya.'}};
export default function ConsumablesPage(){return <><section className="page-intro"><div className="wrap"><span className="eyebrow">MESH TECH / CONSUMABLES</span><h1 className="display-title">The supplies<br/>you need.</h1><p>Browse consumable groups. Share your printer details with Mesh Tech to confirm the right option.</p></div></section><ProductGroups kind="consumables"/></>;}
