'use client';

import {createContext, useContext, useSyncExternalStore, type ReactNode} from 'react';
import type {EnquiryLine} from '@/lib/whatsapp';
import {products} from '@/features/catalog/data/products';
import {enquiryStore, emptyEnquirySnapshot} from './store';

type EnquiryContextValue = {
  items: EnquiryLine[];
  count: number;
  hydrated: boolean;
  add: (productId: string) => void;
  setQuantity: (productId: string, quantity: number) => void;
  remove: (productId: string) => void;
  clear: () => void;
};

const EnquiryContext = createContext<EnquiryContextValue | null>(null);

export function EnquiryProvider({children}: {children: ReactNode}) {
  const saved = useSyncExternalStore(enquiryStore.subscribe, enquiryStore.getSnapshot, () => emptyEnquirySnapshot);
  const hydrated = useSyncExternalStore(enquiryStore.subscribe, () => true, () => false);
  const items = saved.flatMap((line) => {
    const product = products.find((item) => item.id === line.productId);
    return product ? [{product, quantity: line.quantity}] : [];
  });
  const value: EnquiryContextValue = {
    items,
    count: items.reduce((sum, item) => sum + item.quantity, 0),
    hydrated,
    add: enquiryStore.add,
    setQuantity: enquiryStore.setQuantity,
    remove: enquiryStore.remove,
    clear: enquiryStore.clear,
  };
  return <EnquiryContext.Provider value={value}>{children}</EnquiryContext.Provider>;
}

export function useEnquiry() {
  const context = useContext(EnquiryContext);
  if (!context) throw new Error('useEnquiry must be used inside EnquiryProvider');
  return context;
}
