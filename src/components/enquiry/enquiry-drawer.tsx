'use client';

import {Dialog, DialogClose, DialogContent, DialogDescription, DialogTitle, DialogTrigger} from '@/components/ui/dialog';
import {useEnquiry} from '@/features/enquiry/context';
import Link from 'next/link';
import {buildEnquiryMessage} from '@/lib/whatsapp';
import {EnquiryItems} from './enquiry-list';
import {WhatsAppButton} from './whatsapp-button';
import {ArrowRight, ShoppingBag, Trash2, X} from 'lucide-react';

export function EnquiryDrawer() {
  const {items, count, clear, hydrated} = useEnquiry();
  const hasItems = items.length > 0;
  const selectedLabel = `${count} ${count === 1 ? 'product' : 'products'} selected`;

  return (
    <Dialog>
      <DialogTrigger render={<button className="enquiry-float-trigger" type="button" aria-label={`Open enquiry list, ${selectedLabel}`} />}>
        <ShoppingBag size={19} aria-hidden="true" />
        <span>Enquiry</span>
        <span className="enquiry-float-count" aria-live="polite" aria-atomic="true">{count}</span>
      </DialogTrigger>
      <DialogContent centered={false} className="enquiry-drawer" overlayClassName="enquiry-backdrop" showCloseButton={false}>
        <header className="drawer-heading">
          <div>
            <div className="drawer-title-row">
              <DialogTitle>Your Enquiry</DialogTitle>
              <span className="drawer-count" aria-live="polite">{selectedLabel}</span>
            </div>
            <DialogDescription>Review your selected products before contacting us.</DialogDescription>
          </div>
          <DialogClose className="drawer-close" aria-label="Close enquiry drawer" render={<button type="button" />}>
            <X size={20} aria-hidden="true" />
          </DialogClose>
        </header>

        {!hydrated ? (
          <main className="drawer-loading" role="status">Loading your enquiry list...</main>
        ) : hasItems ? (
          <>
            <main className="drawer-content" aria-label="Selected products">
              <EnquiryItems />
            </main>
            <footer className="drawer-footer">
              <div className="drawer-summary">
                <span>Selected products</span>
                <strong>{count}</strong>
              </div>
              <WhatsAppButton message={buildEnquiryMessage(items)} className="button button-orange drawer-whatsapp">
                Send Enquiry on WhatsApp
              </WhatsAppButton>
              <div className="drawer-footer-links">
                <DialogClose className="continue-browsing" render={<button type="button" />}>
                  Continue Browsing <ArrowRight size={15} aria-hidden="true" />
                </DialogClose>
                <button type="button" className="drawer-clear" onClick={clear}>
                  <Trash2 size={14} aria-hidden="true" /> Clear list
                </button>
              </div>
            </footer>
          </>
        ) : (
          <main className="drawer-empty">
            <div className="drawer-empty-icon"><ShoppingBag size={26} aria-hidden="true" /></div>
            <h3>Your enquiry list is empty</h3>
            <p>Explore our products and add the items you&apos;d like to enquire about.</p>
            <DialogClose nativeButton={false} render={<Link className="button button-navy" href="/#products" />}>
              Browse Products <ArrowRight size={16} aria-hidden="true" />
            </DialogClose>
          </main>
        )}
      </DialogContent>
    </Dialog>
  );
}
