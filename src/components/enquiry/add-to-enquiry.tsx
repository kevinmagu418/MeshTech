'use client';

import {Check, Plus} from 'lucide-react';
import {useState} from 'react';
import {useEnquiry} from '@/features/enquiry/context';

export function AddToEnquiry({productId, detail = false}: {productId: string; detail?: boolean}) {
  const {items, add} = useEnquiry();
  const [justAdded, setJustAdded] = useState(false);
  const alreadyAdded = items.some((item) => item.product.id === productId);
  return <button className={detail ? 'button button-orange' : 'button button-outline add-enquiry'}
    onClick={() => {add(productId); setJustAdded(true); window.setTimeout(() => setJustAdded(false), 1400);}}
    aria-label={alreadyAdded ? 'Add one more to enquiry list' : 'Add to enquiry'}>
    {justAdded ? <Check size={16}/> : <Plus size={16}/>} {justAdded ? 'Added to Enquiry' : detail ? 'Add to Enquiry List' : 'Add to Enquiry'}
  </button>;
}
