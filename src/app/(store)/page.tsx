import type {Metadata} from 'next';
import {HomePage} from '@/components/home/home-page';

export const metadata:Metadata={title:{absolute:'Mesh Tech Solutions'},description:'Looking for one of Kenya’s best printer suppliers? Mesh Tech Solutions supplies new and refurbished printers, printer spare parts, consumables and printer services. Contact us to confirm models and availability.',openGraph:{title:'Printer Supplier in Kenya | Mesh Tech Solutions',description:'New and refurbished printers, printer spare parts, consumables and printer services in Kenya.',type:'website'}};
export default function Home(){return <HomePage/>;}
