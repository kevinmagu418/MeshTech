'use client';

import { useState } from 'react';
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { EnquiryList } from './enquiry-list';
import { useEnquiry } from '@/features/enquiry/context';

export function EnquiryDrawer() {
  const [open, setOpen] = useState(false);
  const { count } = useEnquiry();

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger render={<button className="enquiry-nav" type="button" />}>
        <span className="enquiry-nav-label">Enquiry list</span>
        <span className="count-badge" aria-label={`${count} selected products`}>
          {count}
        </span>
      </DialogTrigger>
      <DialogContent className="enquiry-drawer" showCloseButton={false}>
        <div className="drawer-heading">
          <div>
            <DialogTitle>Your enquiry list</DialogTitle>
            <DialogDescription>Review your selections before sending them to Mesh Tech on WhatsApp.</DialogDescription>
          </div>
          <DialogClose className="drawer-close" aria-label="Close enquiry list" render={<button type="button" />}>
            <span aria-hidden="true">×</span>
          </DialogClose>
        </div>
        <div className="drawer-content">
          <EnquiryList />
        </div>
      </DialogContent>
    </Dialog>
  );
}
