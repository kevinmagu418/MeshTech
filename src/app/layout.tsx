import type { Metadata } from 'next';
import localFont from 'next/font/local';

import './globals.css';

const poppins = localFont({
  src: [
    { path: './fonts/Poppins-Regular.ttf', weight: '400' },
    { path: './fonts/Poppins-Medium.ttf', weight: '500' },
    { path: './fonts/Poppins-SemiBold.ttf', weight: '600' },
    { path: './fonts/Poppins-Bold.ttf', weight: '700' },
  ],
  variable: '--font-poppins',
  display: 'swap',
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;

const description =
  'Looking for a printer supplier in Kenya? Mesh Tech Solutions supplies new and refurbished printers, printer spare parts, consumables and printer services. Contact us to confirm models, compatibility and availability.';

const openGraphImages = siteUrl
  ? [
      {
        url: new URL('/images/products/printers/kyocera/kycoera.jpeg', siteUrl).toString(),
        width: 1600,
        height: 900,
        alt: 'Kyocera printer example',
      },
    ]
  : undefined;

export const metadata: Metadata = {
  ...(siteUrl ? { metadataBase: new URL(siteUrl) } : {}),
  title: {
    default: 'Mesh Tech Solutions',
    template: '%s | Mesh Tech Solutions',
  },
  description,
  icons: {
    icon: [
      {
        url: '/logo/mesh-tech-solutions-icon.svg',
        type: 'image/svg+xml',
      },
    ],
    shortcut: '/logo/mesh-tech-solutions-icon.svg',
  },
  openGraph: {
    type: 'website',
    siteName: 'Mesh Tech Solutions',
    title: 'Printer Supplier in Kenya | Mesh Tech Solutions',
    description:
      'New and refurbished printers, printer spare parts, consumables and printer services in Kenya.',
    ...(openGraphImages ? { images: openGraphImages } : {}),
  },
};

type RootLayoutProps = Readonly<{
  children: React.ReactNode;
}>;

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="en" className={poppins.variable}>
      <body className="bg-[#F5F1E7] font-sans text-[#1E2D60] antialiased overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
