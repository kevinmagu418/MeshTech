import type {Metadata} from 'next';
import {HomePage} from '@/components/home/home-page';

export const metadata:Metadata={title:{absolute:'Mesh Tech Solutions | Printers, Toners & Spare Parts in Nakuru'},description:'Mesh Tech Solutions supplies Kyocera, Ricoh and Konica Minolta printers, toners, printer spare parts and service in Nakuru, Kenya. Visit us at Sifa Plaza, Kenyatta Road, 2nd Floor, Room 3.',openGraph:{title:'Printers, Toners & Spare Parts in Nakuru | Mesh Tech Solutions',description:'Kyocera, Ricoh and Konica Minolta printers, toners, spare parts and service at Sifa Plaza in Nakuru, Kenya.',type:'website'}};
export default function Home(){return <HomePage/>;}
