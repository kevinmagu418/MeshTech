import Link from 'next/link';
import {ArrowRight, Mail, MapPin, Phone} from 'lucide-react';
import {contactConfig, isWhatsAppConfigured} from '@/config/contact';
import {WhatsAppButton} from '@/components/enquiry/whatsapp-button';
import {WhatsAppIcon} from '@/components/enquiry/whatsapp-icon';

export function ContactPage() {
  const details=[
    {icon:<Phone/>,label:'Telephone',value:contactConfig.telephone},
    {icon:<Mail/>,label:'Email',value:contactConfig.email},
    {icon:<MapPin/>,label:'Location',value:contactConfig.location},
  ].filter((item)=>item.value);
  return <><section className="page-intro contact-page-intro"><div className="wrap"><span className="eyebrow">MESH TECH SOLUTIONS / CONTACT</span><h1 className="display-title">Let’s talk<br/>printing.</h1><p>Tell us what you need help with and we’ll point you in the right direction.</p><WhatsAppButton className="button button-orange" message="Hello Mesh Tech Solutions, I would like to make an enquiry.">Chat on WhatsApp</WhatsAppButton></div></section>
    <section className="wrap contact-content"><div className="contact-panel"><span className="eyebrow">CONTACT THE TEAM</span><h2>Speak directly with Mesh Tech.</h2>{details.length ? details.map((item)=><div className="contact-detail" key={item.label}>{item.icon}<div><span>{item.label}</span><strong>{item.value}</strong></div></div>) : <p>Business contact details will be published here once confirmed.</p>}
      <div className="contact-detail"><WhatsAppIcon size={22}/><div><span>WhatsApp Business</span><strong>{isWhatsAppConfigured ? 'Available' : 'Number to be confirmed'}</strong></div></div>
      {contactConfig.operatingHours&&<div className="contact-detail"><span className="contact-icon">HRS</span><div><span>Operating hours</span><strong>{contactConfig.operatingHours}</strong></div></div>}
      {!isWhatsAppConfigured&&<p className="config-note">The WhatsApp button will be enabled once the verified business number is added to the site configuration.</p>}
    </div><aside className="contact-help"><span className="eyebrow">BEFORE YOU CONTACT US</span><h2>Have your printer details handy.</h2><p>Make, model and a short description of what you need can help us guide your enquiry.</p><Link className="text-link" href="/products">Browse the catalogue <ArrowRight size={16}/></Link></aside></section>
  </>;
}
