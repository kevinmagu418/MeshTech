import type {Metadata} from 'next';
import {ProductGroups} from '@/components/catalog/product-groups';

export const metadata:Metadata={title:'Bizhub, Kyocera & Ricoh Toners in Nakuru',description:'Browse Konica Minolta bizhub, Kyocera and Ricoh toner cartridges, plus ink and other printer consumables from Mesh Tech Solutions in Nakuru, Kenya. Contact us to confirm model compatibility.',openGraph:{title:'Bizhub, Kyocera & Ricoh Toners in Nakuru | Mesh Tech Solutions',description:'Ask about Konica Minolta bizhub, Kyocera and Ricoh toner cartridges and printer consumables in Nakuru, Kenya.'}};
export default function ConsumablesPage(){return <><section className="page-intro"><div className="wrap"><span className="eyebrow">MESH TECH / CONSUMABLES</span><h1 className="display-title">The supplies<br/>you need.</h1><p>Browse consumable groups. Share your printer details with Mesh Tech to confirm the right option.</p></div></section><ProductGroups kind="consumables"/></>;}
