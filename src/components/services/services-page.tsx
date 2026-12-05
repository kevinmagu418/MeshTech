import Link from 'next/link';
import {ArrowRight, Check, GraduationCap, Printer, Settings2, Wrench} from 'lucide-react';
import {WhatsAppButton} from '@/components/enquiry/whatsapp-button';

const services=[
  {icon:<Settings2/>,title:'Printer maintenance',copy:'Discuss maintenance options for your printing equipment and working environment.'},
  {icon:<Wrench/>,title:'Printer servicing & repair',copy:'Talk through printer issues and get guidance on appropriate next steps.'},
  {icon:<Printer/>,title:'Parts identification',copy:'Share your printer details to help identify the part or consumable you need.'},
  {icon:<GraduationCap/>,title:'Printer training',copy:'Practical guidance for teams who want to use and care for their printers with confidence.'},
];

export function ServicesPage() {
  return <><section className="page-intro service-page-intro"><div className="wrap"><span className="eyebrow">MESH TECH / SERVICES</span><h1 className="display-title">Support for the<br/>machines you rely on.</h1><p>Printer maintenance, repair, parts guidance and training for businesses.</p><WhatsAppButton className="button button-orange" message="Hello Mesh Tech Solutions, I would like to enquire about printer servicing or training.">Enquire about a service</WhatsAppButton></div></section>
    <section className="wrap service-list"><div className="section-heading"><div><span className="eyebrow">HOW WE CAN HELP</span><h2>Service & support</h2></div><p>Ask us about service scope, training and arrangements for your team.</p></div><div className="service-cards">{services.map((service,index)=><article key={service.title}><span className="service-card-number">0{index+1}</span><div className="service-card-icon">{service.icon}</div><h3>{service.title}</h3><p>{service.copy}</p><span className="service-card-foot"><Check size={15}/> Ask us for details</span></article>)}</div></section>
    <section className="service-contact"><div className="wrap service-contact-inner"><div><span className="eyebrow">START A CONVERSATION</span><h2>Let’s talk about<br/>your printer setup.</h2></div><div><p>Send your printer make and model and describe what support you’re looking for. We’ll discuss the right next step with you.</p><div className="hero-actions"><WhatsAppButton className="button button-orange" message="Hello Mesh Tech Solutions, I would like to enquire about printer maintenance or repair.">Chat on WhatsApp</WhatsAppButton><Link href="/contact" className="button button-light">Contact details <ArrowRight size={16}/></Link></div></div></div></section>
  </>;
}
