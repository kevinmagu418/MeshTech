import type {Product} from '@/features/catalog/data/products';
import {contactConfig, isWhatsAppConfigured} from '@/config/contact';

export type EnquiryLine = {product: Product; quantity: number};

export function buildEnquiryMessage(items: EnquiryLine[]) {
  const lines = items.map(({product, quantity}, index) => {
    const details = [product.brand, product.modelNumber]
      .filter((detail, detailIndex, all) => detail && all.indexOf(detail) === detailIndex)
      .join(', ');
    return [
      `${index + 1}. Product: ${product.name}`,
      ...(details ? [`   Brand/Model: ${details}`] : []),
      `   Quantity: ${quantity}`,
    ].join('\n');
  });
  return [
    'Hello Mesh Tech Solutions,',
    '',
    items.length ? 'I would like to enquire about the following products:' : 'I would like to enquire about your products and services.',
    ...(lines.length ? ['', ...lines, ''] : ['']),
    'Kindly share the current prices and availability. Thank you.',
    '',
    'Thank you.',
  ].join('\n');
}

export function buildWhatsAppUrl(message: string, phone = contactConfig.whatsappPhone): string | null {
  if (!/^\d{8,15}$/.test(phone)) return null;
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}

export function productEnquiryMessage(product: Product) {
  const name = product.modelNumber && !product.name.toLowerCase().includes(product.modelNumber.toLowerCase())
    ? `${product.name} (${product.modelNumber})` : product.name;
  return `Hello, I am interested in the ${name}. Please share its current price, availability and further details.`;
}

export {isWhatsAppConfigured};
