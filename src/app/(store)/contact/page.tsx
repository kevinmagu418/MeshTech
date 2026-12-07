import type {Metadata} from 'next';
import {ContactPage} from '@/components/contact/contact-page';

export const metadata:Metadata={title:'Contact & Location in Nakuru',description:'Visit Mesh Tech Solutions at Sifa Plaza, along Kenyatta Road, 2nd Floor, Room 3, Nakuru, Kenya. Contact us about printers, toners, spare parts and service.',openGraph:{title:'Contact & Location in Nakuru | Mesh Tech Solutions',description:'Find Mesh Tech Solutions at Sifa Plaza, Kenyatta Road, 2nd Floor, Room 3, Nakuru, Kenya.'}};
export default function Contact(){return <ContactPage/>;}
