'use client';

import {buildWhatsAppUrl, isWhatsAppConfigured} from '@/lib/whatsapp';
import {contactConfig} from '@/config/contact';
import {WhatsAppIcon} from './whatsapp-icon';

export function WhatsAppButton({message, children = 'Chat on WhatsApp', className = 'button button-orange'}: {
  message: string; children?: React.ReactNode; className?: string;
}) {
  const href = buildWhatsAppUrl(message);
  if (!isWhatsAppConfigured || !href) {
    return <span className={`${className} is-disabled`} role="note" aria-label="WhatsApp contact is not configured yet" title="WhatsApp number has not been configured">
      <WhatsAppIcon size={20}/>{children}
    </span>;
  }
  return <a className={className} href={href} target="_blank" rel="noopener noreferrer" aria-label={`${children} with ${contactConfig.whatsappPhone}`}>
    <WhatsAppIcon size={20}/>{children}
  </a>;
}
