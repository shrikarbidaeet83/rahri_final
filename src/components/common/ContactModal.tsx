'use client';

import { useEffect, useState } from 'react';
import { submitLead } from '@/services/lead.service';
import { FormInput, FormTextarea, FormSelect } from '@/components/common/FormField';
import type { SelectOption } from '@/components/common/FormField';
import SubmissionToast from '@/components/common/SubmissionToast';
import { logActivity } from '@/services/admin/storage.service';
import { SITE_CONFIG } from '@/constants/site';

interface ContactModalProps {
  open: boolean;
  onClose: () => void;
  roomOptions?: SelectOption[];
  locationOptions?: SelectOption[];
  defaultLocation?: string;
}

const ROOM_OPTIONS: SelectOption[] = [
  { label: '1 BHK', value: '1 BHK' },
  { label: '2 BHK', value: '2 BHK' },
  { label: '3 BHK', value: '3 BHK' },
  { label: '4 BHK', value: '4 BHK' },
  { label: '5 BHK', value: '5 BHK' },
];

const LOCATION_OPTIONS: SelectOption[] = [
  { label: 'Baner', value: 'Baner' },
  { label: 'Kharadi', value: 'Kharadi' },
  { label: 'Viman Nagar', value: 'Viman Nagar' },
  { label: 'Hinjewadi', value: 'Hinjewadi' },
  { label: 'Bavdhan', value: 'Bavdhan' },
  { label: 'Wakad', value: 'Wakad' },
  { label: 'Hadapsar', value: 'Hadapsar' },
];
const BUDGET_OPTIONS: SelectOption[] = [
  { label: '50 Lakhs', value: '50 Lakhs' },
  { label: '1 Crore', value: '1 Crore' },
  { label: '2 Crores', value: '2 Crores' },
  { label: '3 Crores', value: '3 Crores' },
  { label: '4 Crores', value: '4 Crores' },
  { label: '5+ Crores', value: '5+ Crores' },
];
const POSSESSION_OPTIONS: SelectOption[] = [
  { label: 'Within 1 year', value: 'Within 1 year' },
  { label: '2 years', value: '2 years' },
  { label: '3 years', value: '3 years' },
  { label: '4 years', value: '4 years' },
  { label: 'More than 5 years', value: 'More than 5 years' },
];

export default function ContactModal ({
  open,
  onClose,
  roomOptions,
  locationOptions,
  defaultLocation,
}: ContactModalProps) {
  const [mounted, setMounted] = useState(open);
  const [visible, setVisible] = useState(false);
  const [form, setForm] = useState({
    name: '',
    phone: '',
    rooms: '',
    location: '',
    budgetRange: '',
    preferredPossession: '',
    message: '',
  });
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const effectiveRoomOptions = roomOptions && roomOptions.length > 0 ? roomOptions : ROOM_OPTIONS;
  const effectiveLocationOptions = locationOptions && locationOptions.length > 0 ? locationOptions : LOCATION_OPTIONS;

  useEffect(() => {
    if (open) {
      setMounted(true);
      const id = window.requestAnimationFrame(() => setVisible(true));
      return () => window.cancelAnimationFrame(id);
    }

    setVisible(false);
    const timeout = setTimeout(() => setMounted(false), 500);
    return () => clearTimeout(timeout);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    setForm((prev) => {
      const roomAllowed = effectiveRoomOptions.some((o) => o.value === prev.rooms);
      const locationAllowed = effectiveLocationOptions.some((o) => o.value === prev.location);
      return {
        ...prev,
        rooms: roomAllowed ? prev.rooms : '',
        location: defaultLocation || (locationAllowed ? prev.location : ''),
      };
    });
  }, [open, defaultLocation, effectiveRoomOptions, effectiveLocationOptions]);

  async function handleSubmit (e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus('submitting');
    try {
      await submitLead({
        name: form.name,
        phone: form.phone,
        message: form.message,
        rooms: form.rooms || undefined,
        location: form.location || undefined,
        budgetRange: form.budgetRange || undefined,
        preferredPossession: form.preferredPossession || undefined,
      });
      setStatus('success');
      setForm({ name: '', phone: '', rooms: '', location: '', budgetRange: '', preferredPossession: '', message: '' });
    } catch {
      setStatus('error');
    }
  }

  if (!mounted) return null;

  const whatsappUrl = `https://wa.me/91${SITE_CONFIG.supportPhone}`;
  const callUrl = `tel:${SITE_CONFIG.supportPhone}`;
  const emailUrl = `mailto:${SITE_CONFIG.contactEmail}`;

  return (
    <div
      className={`fixed inset-0 z-90 bg-black/45 p-4 sm:p-6 flex items-center justify-center overflow-y-auto transition-opacity duration-500 ease-in-out ${visible ? 'opacity-100' : 'opacity-0'}`}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Contact us form"
    >
      <div
        className={`w-full max-w-3xl bg-[var(--bg-1)] rounded-2xl border border-[var(--line-soft)] shadow-xl transition-all duration-500 ease-in-out ${visible ? 'translate-x-0 scale-100' : '-translate-x-full scale-95'}`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between p-5 border-b border-[var(--line-soft)]">
          <h3 className="type-h4 text-[var(--text-1-light-bg)]" style={{ fontFamily: 'var(--font-playfair)' }}>
            Contact us
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close contact form"
            className="w-9 h-9 rounded-lg text-[var(--text-1-light-bg)] hover:bg-[var(--bg-2)] transition-all duration-300 ease-in-out"
          >
            <svg className="w-5 h-5 mx-auto" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24" suppressHydrationWarning>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>

        <div className="p-5">
          {status === 'success' ? (
            <SubmissionToast onClose={() => setStatus('idle')} />
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <FormInput
                  name="name"
                  label="Enter your name"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                />
                <FormInput
                  name="phone"
                  label="Enter your number"
                  type="tel"
                  required
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <FormSelect
                  name="rooms"
                  label="Select preferred rooms"
                  value={form.rooms}
                  onChange={(v) => setForm({ ...form, rooms: v })}
                  options={effectiveRoomOptions}
                />
                <FormSelect
                  name="location"
                  label="Select preferred location"
                  value={form.location}
                  onChange={(v) => setForm({ ...form, location: v })}
                  options={effectiveLocationOptions}
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <FormSelect
                  name="budgetRange"
                  label="Select your budget range"
                  value={form.budgetRange}
                  onChange={(v) => setForm({ ...form, budgetRange: v })}
                  options={BUDGET_OPTIONS}
                />
                <FormSelect
                  name="preferredPossession"
                  label="Select preferred possession"
                  value={form.preferredPossession}
                  onChange={(v) => setForm({ ...form, preferredPossession: v })}
                  options={POSSESSION_OPTIONS}
                />
              </div>

              <FormTextarea
                name="message"
                label="Your message"
                rows={3}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
              />

              {status === 'error' && (
                <p className="text-[var(--color-error)] text-sm">Something went wrong. Please try again.</p>
              )}

              <button
                type="submit"
                disabled={!form.name.trim() || !form.phone.trim() || !form.rooms || !form.location || !form.budgetRange || !form.preferredPossession || status === 'submitting'}
                className="pub-btn pub-btn-primary w-full justify-center"
              >
                {status === 'submitting' ? (
                  <>
                    <span className="h-4 w-4 border-2 border-[var(--text-2-dark-bg)] border-t-transparent rounded-full animate-spin" />
                    Submitting…
                  </>
                ) : (
                  <>
                    Submit
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                    </svg>
                  </>
                )}
              </button>
            </form>
          )}
        </div>

        {/* Bottom CTA bar */}
        <div className="flex items-center justify-around gap-2 px-5 py-4 border-t border-[var(--line-soft)] flex-wrap">
          <a
            href={callUrl}
            onClick={() => logActivity('Call CTA clicked')}
            className="flex items-center gap-2 text-sm text-gray-700 hover:text-[var(--color-primary)] transition-colors"
          >
            <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
            </svg>
            {SITE_CONFIG.supportPhone}
          </a>

          <a
            href={emailUrl}
            className="flex items-center gap-2 text-sm text-gray-700 hover:text-[var(--color-primary)] transition-colors"
          >
            <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
            </svg>
            {SITE_CONFIG.contactEmail}
          </a>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => logActivity('WhatsApp CTA clicked')}
            className="flex items-center gap-2 text-sm text-gray-700 hover:text-[#25D366] transition-colors"
          >
            <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="currentColor">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
            </svg>
            Talk with us on WhatsApp
          </a>

        </div>
      </div>
    </div>
  );
}
