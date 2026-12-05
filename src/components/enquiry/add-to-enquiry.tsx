'use client';

import {Check, Plus} from 'lucide-react';
import {useEffect, useState} from 'react';
import {useEnquiry} from '@/features/enquiry/context';

export function AddToEnquiry({productId, detail = false}: {productId: string; detail?: boolean}) {
  const {items, add} = useEnquiry();
  const [justAdded, setJustAdded] = useState(false);
  const alreadyAdded = items.some((item) => item.product.id === productId);
  useEffect(() => {
    if (!justAdded) return;
    const timer = window.setTimeout(() => setJustAdded(false), 2200);
    return () => window.clearTimeout(timer);
  }, [justAdded]);

  return <>
    <button
      className={detail ? 'button button-orange' : 'button button-outline add-enquiry'}
      type="button"
      onClick={() => { add(productId); setJustAdded(true); }}
      aria-label={alreadyAdded ? 'Add one more to enquiry list' : 'Add to enquiry'}
    >
      <Plus size={16} aria-hidden="true" /> {detail ? 'Add to Enquiry List' : 'Add to Enquiry'}
    </button>
    {justAdded && <span className="enquiry-toast" role="status"><Check size={16} aria-hidden="true" /> Added to your enquiry list</span>}
  </>;
}
