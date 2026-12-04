import type {ReactNode} from 'react';
import {StorefrontShell} from '@/components/layout/storefront-shell';
import {EnquiryProvider} from '@/features/enquiry/context';

export default function StoreLayout({children}: {children: ReactNode}) {
  return <EnquiryProvider><StorefrontShell>{children}</StorefrontShell></EnquiryProvider>;
}
