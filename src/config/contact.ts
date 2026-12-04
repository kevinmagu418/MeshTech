/** Add the verified WhatsApp Business number in international format (digits only). */
export const contactConfig = {
  whatsappPhone: '254791848319',
  email: '',
  telephone: '',
  location: '',
  operatingHours: '',
} as const;

export const isWhatsAppConfigured = /^\d{8,15}$/.test(contactConfig.whatsappPhone);
