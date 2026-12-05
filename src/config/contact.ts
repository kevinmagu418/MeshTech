/** Mesh Tech Solutions business contact details. WhatsApp uses international digits only. */
export const contactConfig = {
  whatsappPhone: '254746382681',
  email: '',
  telephone: '+254 746 382681',
  location: 'Nakuru, Kenya',
  operatingHours: '',
} as const;

export const isWhatsAppConfigured = /^\d{8,15}$/.test(contactConfig.whatsappPhone);
