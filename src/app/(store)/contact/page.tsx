import type {Metadata} from 'next';
import {ContactPage} from '@/components/contact/contact-page';

export const metadata:Metadata={title:'Contact Mesh Tech Solutions',description:'Contact Mesh Tech Solutions about printers, parts, consumables and service support.',openGraph:{title:'Contact | Mesh Tech Solutions',description:'Get in touch with the Mesh Tech Solutions team.'}};
export default function Contact(){return <ContactPage/>;}
