'use client';

import { useState } from 'react';
import { submitLead } from '@/services/lead.service';
import { FormInput, FormTextarea, FormSelect } from '@/components/common/FormField';
import SubmissionToast from '@/components/common/SubmissionToast';
import { SITE_CONFIG } from '@/constants/site';

const ROOM_OPTIONS = [
  { label: '1 BHK', value: '1 BHK' },
  { label: '2 BHK', value: '2 BHK' },
  { label: '3 BHK', value: '3 BHK' },
  { label: '4 BHK', value: '4 BHK' },
  { label: '5 BHK', value: '5 BHK' },
];
const LOCATION_OPTIONS = [
  { label: 'Baner', value: 'Baner' },
  { label: 'Kharadi', value: 'Kharadi' },
  { label: 'Viman Nagar', value: 'Viman Nagar' },
  { label: 'Hinjewadi', value: 'Hinjewadi' },
  { label: 'Bavdhan', value: 'Bavdhan' },
  { label: 'Wakad', value: 'Wakad' },
  { label: 'Hadapsar', value: 'Hadapsar' },
];
const BUDGET_OPTIONS = [
  { label: '50 Lakhs', value: '50 Lakhs' },
  { label: '1 Crore', value: '1 Crore' },
  { label: '2 Crores', value: '2 Crores' },
  { label: '3 Crores', value: '3 Crores' },
  { label: '4 Crores', value: '4 Crores' },
  { label: '5+ Crores', value: '5+ Crores' },
];
const POSSESSION_OPTIONS = [
  { label: 'Within 1 year', value: 'Within 1 year' },
  { label: '2 years', value: '2 years' },
  { label: '3 years', value: '3 years' },
  { label: '4 years', value: '4 years' },
  { label: 'More than 5 years', value: 'More than 5 years' },
];
const CONTACT_SECTION_BG_IMAGE = '/images/contact-section-bg.png';

export default function ContactSection () {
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

  async function handleSubmit (e: React.FormEvent) {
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

  return (
    <section
      className="bg-cover bg-center lg:min-h-[720px] xl:min-h-[760px] lg:flex lg:items-center"
      style={{ backgroundImage: `url('${CONTACT_SECTION_BG_IMAGE}')` }}
    >
      <div className="site-container">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-14 p-8 lg:p-16 items-start lg:items-center">
            {/* Left - contact info */}
            <div className="order-2 lg:order-1 text-(--text-2-dark-bg)">
              <h2
                className="type-h2"
                style={{ fontFamily: 'var(--font-playfair)' }}
              >
                Contact Us
              </h2>
              <p className="mt-3 text-(--sub-text-2-dark-bg)">
                Hear what our clients say about their journey with us.
              </p>

              <div className="mt-12 space-y-6 type-body-18">
                <a href={`tel:${SITE_CONFIG.supportPhone}`} className="flex items-center gap-3 text-(--sub-text-2-dark-bg) hover:text-(--text-2-dark-bg) transition-colors">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24" suppressHydrationWarning>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
                  </svg>
                  {SITE_CONFIG.supportPhone}
                </a>
                <a href={`mailto:${SITE_CONFIG.contactEmail}`} className="flex items-center gap-3 text-(--sub-text-2-dark-bg) hover:text-(--text-2-dark-bg) transition-colors">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24" suppressHydrationWarning>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
                  </svg>
                  {SITE_CONFIG.contactEmail}
                </a>
                <div className="flex items-start gap-3 text-(--sub-text-2-dark-bg)">
                  <svg className="w-5 h-5 mt-0.5 shrink-0" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24" suppressHydrationWarning>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                  </svg>
                  <a
                    href={SITE_CONFIG.addressLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-(--text-2-dark-bg) transition-colors"
                  >
                    {SITE_CONFIG.address}
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-4 mt-10">
                {([
                  { name: 'youtube', href: SITE_CONFIG.socialLinks.youtube },
                  { name: 'facebook', href: SITE_CONFIG.socialLinks.facebook },
                  { name: 'twitter', href: SITE_CONFIG.socialLinks.twitter },
                  { name: 'instagram', href: SITE_CONFIG.socialLinks.instagram },
                  { name: 'linkedin', href: SITE_CONFIG.socialLinks.linkedin },
                ] as const).map((social) => (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.name}
                    className="text-(--sub-text-2-dark-bg) hover:text-(--text-2-dark-bg) transition-colors"
                  >
                    <SocialIcon name={social.name} />
                  </a>
                ))}
              </div>
            </div>

            {/* Right - form card */}
            <div className="order-1 lg:order-2 w-full bg-(--bg-2) rounded-2xl p-5 lg:p-7 shadow-xl border border-(--line-soft)">
              <h3
                className="type-h4 text-(--text-1-light-bg) mb-5"
                style={{ fontFamily: 'var(--font-playfair)' }}
              >
                Tell us what you need
              </h3>

              {status === 'success' ? (
                <SubmissionToast onClose={() => setStatus('idle')} className="my-8" />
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
                    <FormSelect
                      name="rooms"
                      label="Select preferred rooms"
                      value={form.rooms}
                      onChange={(v) => setForm({ ...form, rooms: v })}
                      options={ROOM_OPTIONS}
                    />
                    <FormSelect
                      name="location"
                      label="Select a preferred location"
                      value={form.location}
                      onChange={(v) => setForm({ ...form, location: v })}
                      options={LOCATION_OPTIONS}
                    />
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
                    label="Write a message"
                    rows={4}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                  />

                  {status === 'error' && (
                    <p className="text-(--color-error) text-sm">Something went wrong. Please try again.</p>
                  )}

                  <button
                    type="submit"
                    disabled={!form.name.trim() || !form.phone.trim() || !form.rooms || !form.location || !form.budgetRange || !form.preferredPossession || status === 'submitting'}
                    className="pub-btn pub-btn-primary w-full justify-center"
                  >
                    {status === 'submitting' ? 'Submitting...' : 'Submit'}
                  </button>
                </form>
              )}
            </div>
        </div>
      </div>
    </section>
  );
}

function SocialIcon ({ name }: { name: string }) {
  switch (name) {
    case 'youtube':
      return (
        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
          <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
        </svg>
      );
    case 'facebook':
      return (
        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
          <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
        </svg>
      );
    case 'twitter':
      return (
        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
          <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z" />
        </svg>
      );
    case 'instagram':
      return (
        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
        </svg>
      );
    case 'linkedin':
      return (
        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
          <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
        </svg>
      );
    default:
      return null;
  }
}
