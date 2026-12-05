import Image from 'next/image';
import Link from 'next/link';

const links = [
  ['Printers', '#printers'],
  ['Spare parts', '#spare-parts'],
  ['Ink & toner', '#consumables'],
  ['Services', '#services'],
  ['Contact', '#contact'],
] as const;

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-main">
        <div className="footer-brand">
          <Link href="/#top" className="brand-logo footer-logo" aria-label="Mesh Tech Solutions home">
            <Image
              src="/logo/mesh-tech-solutions-logo-dark.svg"
              alt="Mesh Tech Solutions"
              width={980}
              height={260}
              sizes="(max-width: 560px) 180px, 196px"
            />
          </Link>
          <p>Based in Nakuru, Kenya. Printers, parts and practical support for businesses.</p>
        </div>
        <div className="footer-links">
          <span className="eyebrow">Explore</span>
          {links.map(([label, href]) => <a href={href} key={href}>{label}</a>)}
        </div>
        <div className="footer-note">
          <span className="eyebrow">Need a hand?</span>
          <p>Tell us what you need and we will help you check the details.</p>
          <a href="#contact">Talk to our team</a>
        </div>
      </div>
      <div className="wrap footer-bottom">
        <span>Mesh Tech Solutions</span>
        <span>Nakuru, Kenya</span>
      </div>
    </footer>
  );
}
