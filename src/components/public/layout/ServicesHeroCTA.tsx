'use client';

import { useState } from 'react';
import ContactModal from '@/components/common/ContactModal';

export default function ServicesHeroCTA () {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        className="pub-btn pub-btn-primary mt-8"
        onClick={() => setOpen(true)}
      >
        Talk to our team
        <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
        </svg>
      </button>

      <ContactModal open={open} onClose={() => setOpen(false)} />
    </>
  );
}
