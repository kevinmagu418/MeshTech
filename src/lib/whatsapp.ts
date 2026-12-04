import type {Product} from '@/features/catalog/data/products';
import {contactConfig, isWhatsAppConfigured} from '@/config/contact';

export type EnquiryLine = {product: Product; quantity: number};

function productLabel(product: Product) {
  return product.modelNumber && !product.name.toLowerCase().includes(product.modelNumber.toLowerCase())
    ? `${product.name} (${product.modelNumber})` : product.name;
}

export function buildEnquiryMessage(items: EnquiryLine[]) {
  const lines = items.map(({product, quantity}, index) =>
    `${index + 1}. ${productLabel(product)}\n   Quantity: ${quantity}`,
  );
  return [
    'Hello Mesh Tech Solutions,',
    '',
    items.length ? 'I would like to enquire about the following products:' : 'I would like to enquire about your products and services.',
    ...(lines.length ? ['', ...lines, ''] : ['']),
    'Please confirm current availability, pricing and any other relevant details.',
    '',
    'Thank you.',
  ].join('\n');
}

export function buildWhatsAppUrl(message: string, phone = contactConfig.whatsappPhone): string | null {
  if (!/^\d{8,15}$/.test(phone)) return null;
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}

export function productEnquiryMessage(product: Product) {
  return `Hello, I am interested in the ${productLabel(product)}. Please share its current price, availability and further details.`;
}

export {isWhatsAppConfigured};
