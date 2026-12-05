'use client';

import Link from 'next/link';
import {contactConfig, isWhatsAppConfigured} from '@/config/contact';
import {buildWhatsAppUrl} from '@/lib/whatsapp';
import {WhatsAppIcon} from '@/components/enquiry/whatsapp-icon';

export function FloatingContact(){
  const href=buildWhatsAppUrl('Hello Mesh Tech Solutions, I would like to make an enquiry.');
  const label=isWhatsAppConfigured?'Chat on WhatsApp':'Contact Mesh Tech';
  const content=<><WhatsAppIcon size={21}/><span>{label}</span></>;
  return isWhatsAppConfigured&&href?<a className="floating-contact" href={href} target="_blank" rel="noopener noreferrer" aria-label={`${label} at ${contactConfig.whatsappPhone}`}>{content}</a>:<Link className="floating-contact" href="/contact" aria-label="Contact Mesh Tech Solutions">{content}</Link>;
}
