import type {Metadata} from 'next';
import {ServicesPage} from '@/components/services/services-page';

export const metadata:Metadata={title:'Printer Servicing & Maintenance',description:'Learn about printer maintenance, servicing, repairs and parts guidance from Mesh Tech Solutions.',openGraph:{title:'Printer Services | Mesh Tech Solutions',description:'Printer maintenance, servicing and repair enquiries.'}};
export default function Services(){return <ServicesPage/>;}
