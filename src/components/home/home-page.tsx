import Image from 'next/image';
import { ArrowDown, ArrowRight, Check, GraduationCap, Printer, Settings2, Wrench } from 'lucide-react';
import { ProductCatalogue } from '@/components/catalog/product-catalogue';
import { WhatsAppButton } from '@/components/enquiry/whatsapp-button';
import { ScrollReveal } from '@/components/shared/scroll-reveal';
import { EnquiryStepAvatar } from './enquiry-step-avatar';
import {BusinessLocation} from '@/components/contact/business-location';

const categories = [
  {
    title: 'Printers',
    copy: 'We supply both new and refurbished printers from Kyocera, Ricoh and Konica Minolta.',
    href: '#printers',
    image: '/images/products/printers/kyocera/kycoera.jpeg',
    alt: 'Kyocera printer example',
  },
  {
    title: 'Spare parts',
    copy: 'Fusers, rollers, imaging units and other printer parts.',
    href: '#spare-parts',
    image: '/images/products/spare-parts/fuserassemblies.webp',
    alt: 'Printer fuser assembly example',
  },
  {
    title: 'Ink & toner',
    copy: 'Cartridges, refill powder and other printing consumables.',
    href: '#consumables',
    image: '/images/products/consumables/tonercatridges.webp',
    alt: 'Toner cartridge example',
  },
];

const services = [
  {
    icon: <Settings2 aria-hidden="true" />,
    title: 'Maintenance',
    copy: 'Talk through routine care and the needs of your print setup.',
  },
  {
    icon: <Wrench aria-hidden="true" />,
    title: 'Repair & servicing',
    copy: 'Describe the issue and get help discussing the right next step.',
  },
  {
    icon: <Printer aria-hidden="true" />,
    title: 'Parts identification',
    copy: 'Share your printer make and model to help identify a suitable part.',
  },
  {
    icon: <GraduationCap aria-hidden="true" />,
    title: 'Printer training',
    copy: 'Help your team learn everyday printer operation and basic care.',
  },
];

export function HomePage() {
  return (
    <>
      <section className="hero-section" id="top">
        <div className="hero-backdrop">
          <Image
            src="/images/products/printers/kyocera/kycoera.jpeg"
            alt="Kyocera printer example"
            fill
            priority
            sizes="100vw"
          />
        </div>
        <div className="wrap hero-content">
          <div className="hero-copy">
            <span className="eyebrow">Printers, parts & support in Kenya</span>
            <h1>Keep your business<br />printing.</h1>
            <p>
              Looking for a printer, a hard-to-find part or service for your equipment? Tell us what you need and our team will help you work through the options.
            </p>
            <div className="hero-actions">
              <a className="button button-orange" href="#printers">Explore products <ArrowDown size={17} /></a>
              <WhatsAppButton className="button button-light" message="Hello Mesh Tech Solutions, I would like to ask about your printers, spare parts or services.">Talk to us on WhatsApp</WhatsAppButton>
            </div>
          </div>
          <p className="hero-note">New and refurbished printers, parts, and service</p>
        </div>
      </section>

      <ScrollReveal>
        <section className="wrap range-section" aria-labelledby="range-heading">
          <div className="section-heading range-heading">
            <div>
              <span className="eyebrow">How can we help?</span>
              <h2 id="range-heading">Start with what you need.</h2>
            </div>
            <p>Browse the range, then ask us to confirm the right fit.</p>
          </div>
          <div className="category-grid">
            {categories.map((category) => (
              <a href={category.href} className="category-card" key={category.title}>
                <div className="category-image">
                  <Image src={category.image} alt={category.alt} fill sizes="(max-width: 700px) 100vw, 33vw" />
                </div>
                <div className="category-card-content">
                  <h3>{category.title}</h3>
                  <p>{category.copy}</p>
                  <span className="category-arrow" aria-hidden="true"><ArrowRight size={19} /></span>
                </div>
              </a>
            ))}
          </div>
        </section>
      </ScrollReveal>

      <section className="catalogue-section" id="products" aria-labelledby="products-heading">
        <div className="wrap catalogue-intro">
          <ScrollReveal>
            <span className="eyebrow">The product range</span>
            <h2 id="products-heading">Find the right option.</h2>
            <p>We supply both new and refurbished printers. Search by product or brand, then add items to your enquiry list so our team can confirm the details with you.</p>
          </ScrollReveal>
        </div>
        <ProductCatalogue />
      </section>

      <ScrollReveal>
        <section className="why-section" id="about">
          <div className="wrap why-layout">
            <div className="why-intro">
              <span className="eyebrow">A straightforward way to get help</span>
              <h2>Real advice, from people who know printers.</h2>
              <p>Tell us about your setup. Our team can help check the model, part or consumable before you decide.</p>
              <a className="text-link" href="#contact">Get in touch <ArrowRight size={17} /></a>
            </div>
            <div className="why-points">
              <div><span><Check size={18} /></span><div><h3>Talk through your options</h3><p>We will discuss your needs and help narrow down the options.</p></div></div>
              <div><span><Check size={18} /></span><div><h3>Confirm the details first</h3><p>Product fit, pricing and availability are confirmed directly with our team.</p></div></div>
              <div><span><Check size={18} /></span><div><h3>Support after the search</h3><p>Ask us about maintenance, repair and ongoing printer needs.</p></div></div>
            </div>
          </div>
        </section>
      </ScrollReveal>

      <ScrollReveal>
        <section className="service-feature" id="services">
          <div className="wrap">
            <div className="section-heading service-heading">
              <div>
                <span className="eyebrow">Printer services</span>
                <h2>Help keeping your equipment at work.</h2>
              </div>
              <p>Ask us about maintenance, repair, parts identification and training for your printer setup.</p>
            </div>
            <div className="service-cards">
              {services.map((service) => (
                <article key={service.title} className="service-card">
                  <div className="service-card-icon">{service.icon}</div>
                  <h3>{service.title}</h3>
                  <p>{service.copy}</p>
                </article>
              ))}
            </div>
            <WhatsAppButton className="button button-orange" message="Hello Mesh Tech Solutions, I would like to enquire about printer maintenance, repair or training.">Ask about printer service <ArrowRight size={17} /></WhatsAppButton>
          </div>
        </section>
      </ScrollReveal>

      <ScrollReveal>
        <section className="enquiry-steps" aria-labelledby="steps-heading">
          <div className="wrap">
            <div className="section-heading">
              <div>
                <span className="eyebrow">What happens next</span>
                <h2 id="steps-heading">A simple way to enquire.</h2>
              </div>
            </div>
            <div className="steps-grid">
              <article className="step-card">
                <div className="step-card-art"><EnquiryStepAvatar step="choose" /><span>01</span></div>
                <h3>Choose what you need</h3>
                <p>Add one or more printers, parts or consumables to your enquiry list.</p>
              </article>
              <article className="step-card">
                <div className="step-card-art"><EnquiryStepAvatar step="message" /><span>02</span></div>
                <h3>Send it on WhatsApp</h3>
                <p>Your selected items are placed into a message for our team.</p>
              </article>
              <article className="step-card">
                <div className="step-card-art"><EnquiryStepAvatar step="confirm" /><span>03</span></div>
                <h3>Confirm it together</h3>
                <p>We will discuss fit, price, availability and arrangements with you.</p>
              </article>
            </div>
          </div>
        </section>
      </ScrollReveal>

      <ScrollReveal>
        <section className="final-cta" id="contact">
          <div className="wrap final-cta-inner">
            <div>
              <span className="eyebrow">Based in Nakuru, Kenya</span>
              <h2>Tell us what you need.</h2>
            </div>
            <div>
              <p>Have a printer model, a part number or a question? Send it over and speak directly with our team.</p>
              <WhatsAppButton className="button button-orange" message="Hello Mesh Tech Solutions, I would like to make an enquiry.">Chat with Mesh Tech</WhatsAppButton>
            </div>
          </div>
          <div className="wrap home-location-wrap"><BusinessLocation/></div>
        </section>
      </ScrollReveal>
    </>
  );
}
