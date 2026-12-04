import Image from 'next/image';
import { ArrowDown, ArrowRight, Check, Printer, Settings2, Wrench } from 'lucide-react';
import { ProductCatalogue } from '@/components/catalog/product-catalogue';
import { WhatsAppButton } from '@/components/enquiry/whatsapp-button';
import { ScrollReveal } from '@/components/shared/scroll-reveal';

const categories = [
  {
    title: 'Printers',
    copy: 'New and refurbished options from Kyocera, Ricoh and Konica Minolta.',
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
            <h1>Let’s keep your<br />business printing.</h1>
            <p>
              Looking for a printer, a hard-to-find part or someone to service your equipment? Tell us what you need and we’ll help you work through the options.
            </p>
            <div className="hero-actions">
              <a className="button button-orange" href="#printers">Explore products <ArrowDown size={17} /></a>
              <WhatsAppButton className="button button-light" message="Hello Mesh Tech Solutions, I would like to ask about your printers, spare parts or services.">Talk to us on WhatsApp</WhatsAppButton>
            </div>
          </div>
          <p className="hero-note">New and refurbished printers · Parts · Service</p>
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
            <h2 id="products-heading">Find what you’re looking for.</h2>
            <p>Search by product or brand. Add items to your enquiry list and we’ll confirm details with you.</p>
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
              <p>Tell us what you’re working with. We’ll help you check the model, part or consumable before you make a decision.</p>
              <a className="text-link" href="#contact">Get in touch <ArrowRight size={17} /></a>
            </div>
            <div className="why-points">
              <div><span><Check size={18} /></span><div><h3>Talk through your options</h3><p>We’ll discuss what you’re looking for and help narrow it down.</p></div></div>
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
              <p>Tell us what’s going on and we’ll talk you through the next step.</p>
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
            <WhatsAppButton className="button button-orange" message="Hello Mesh Tech Solutions, I would like to enquire about printer maintenance or repair.">Ask about printer service <ArrowRight size={17} /></WhatsAppButton>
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
              <div><span>1</span><h3>Choose a product</h3><p>Add one or more items to your enquiry list.</p></div>
              <div><span>2</span><h3>Send it on WhatsApp</h3><p>Your selected items are included in a message for the team.</p></div>
              <div><span>3</span><h3>Confirm it together</h3><p>We’ll discuss fit, price, availability and arrangements with you.</p></div>
            </div>
          </div>
        </section>
      </ScrollReveal>

      <ScrollReveal>
        <section className="final-cta" id="contact">
          <div className="wrap final-cta-inner">
            <div>
              <span className="eyebrow">Mesh Tech Solutions · Kenya</span>
              <h2>Tell us what you need.</h2>
            </div>
            <div>
              <p>Have a printer model, a part number or a question? Send it over and speak directly with our team.</p>
              <WhatsAppButton className="button button-orange" message="Hello Mesh Tech Solutions, I would like to make an enquiry.">Chat with Mesh Tech</WhatsAppButton>
            </div>
          </div>
        </section>
      </ScrollReveal>
    </>
  );
}
