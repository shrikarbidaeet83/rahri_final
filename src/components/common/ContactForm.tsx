'use client';

import { useState } from 'react';
import { submitLead } from '@/services/lead.service';
import SubmissionToast from '@/components/common/SubmissionToast';
import { FormInput, FormTextarea } from '@/components/common/FormField';

interface ContactFormProps {
  title?: string;
}

export default function ContactForm ({ title = 'Get in touch' }: ContactFormProps) {
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' });
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');

  async function handleSubmit (e: React.FormEvent) {
    e.preventDefault();
    setStatus('submitting');
    try {
      await submitLead(form);
      setStatus('success');
      setForm({ name: '', email: '', phone: '', message: '' });
    } catch {
      setStatus('error');
    }
  }

  return (
    <div className="bg-[var(--bg-1)] rounded-xl border border-[var(--line-soft)] p-6 lg:p-8">
      <h3 className="text-xl font-semibold text-[var(--text-1-light-bg)] mb-6">{title}</h3>

      {status === 'success' ? (
        <SubmissionToast onClose={() => setStatus('idle')} className="my-6" />
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          <FormInput
            name="name"
            label="Name"
            required
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />
          <FormInput
            name="email"
            label="Email"
            type="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
          />
          <FormInput
            name="phone"
            label="Phone"
            type="tel"
            required
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
          />
          <FormTextarea
            name="message"
            label="Message"
            required
            rows={4}
            value={form.message}
            onChange={(e) => setForm({ ...form, message: e.target.value })}
          />

          {status === 'error' && (
            <p className="text-[var(--color-error)] text-sm">Something went wrong. Please try again.</p>
          )}

          <button
            type="submit"
            disabled={status === 'submitting'}
            className="pub-btn pub-btn-primary w-full justify-center disabled:opacity-100"
          >
            {status === 'submitting' ? 'Sending...' : 'Send Message'}
          </button>
        </form>
      )}
    </div>
  );
}
