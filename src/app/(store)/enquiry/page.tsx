import type {Metadata} from 'next';
import {EnquiryList} from '@/components/enquiry/enquiry-list';

export const metadata:Metadata={title:'Your Enquiry List',description:'Review selected products and send a product enquiry to Mesh Tech Solutions.',openGraph:{title:'Enquiry List | Mesh Tech Solutions',description:'Review products before contacting Mesh Tech Solutions.'}};
export default function EnquiryPage(){return <><section className="page-intro enquiry-page-intro"><div className="wrap"><span className="eyebrow">YOUR SELECTION</span><h1 className="display-title">Enquiry list.</h1><p>Review your selected products and send them to Mesh Tech on WhatsApp.</p></div></section><section className="wrap enquiry-page"><EnquiryList/></section></>;}
