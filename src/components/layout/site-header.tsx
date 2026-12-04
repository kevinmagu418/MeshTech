'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { EnquiryDrawer } from '@/components/enquiry/enquiry-drawer';
import { WhatsAppButton } from '@/components/enquiry/whatsapp-button';

const links = [
  ['Printers', '#printers'],
  ['Spare parts', '#spare-parts'],
  ['Ink & toner', '#consumables'],
  ['Services', '#services'],
] as const;

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const message = 'Hello Mesh Tech Solutions, I would like to make an enquiry.';

  return (
    <header className="site-header">
      <div className="header-inner wrap">
        <Link href="/#top" className="brand-logo header-logo" aria-label="Mesh Tech Solutions home">
          <Image
            src="/logo/mesh-tech-solutions-logo.svg"
            alt="Mesh Tech Solutions"
            width={980}
            height={260}
            priority
            sizes="(max-width: 560px) 145px, 178px"
          />
        </Link>

        <nav className="desktop-nav" aria-label="Page sections">
          {links.map(([label, href]) => <a key={href} href={href}>{label}</a>)}
        </nav>

        <div className="header-actions">
          <EnquiryDrawer />
          <WhatsAppButton className="header-whatsapp" message={message}>WhatsApp</WhatsAppButton>
          <button
            className="menu-toggle"
            type="button"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMenuOpen((isOpen) => !isOpen)}
          >
            {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </button>
        </div>
      </div>

      <nav id="mobile-navigation" className={`mobile-nav ${menuOpen ? 'is-open' : ''}`} aria-label="Page sections" aria-hidden={!menuOpen} inert={!menuOpen}>
        {links.map(([label, href]) => (
          <a href={href} key={href} onClick={() => setMenuOpen(false)}>{label}</a>
        ))}
        <a href="#about" onClick={() => setMenuOpen(false)}>About Mesh Tech</a>
        <a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>
      </nav>
    </header>
  );
}
