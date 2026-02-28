'use client';

import { useEffect } from 'react';

interface SubmissionToastProps {
  onClose: () => void;
  className?: string;
  autoCloseMs?: number;
}

export default function SubmissionToast({ onClose, className = '', autoCloseMs = 2000 }: SubmissionToastProps) {
  useEffect(() => {
    const timer = window.setTimeout(() => {
      onClose();
    }, autoCloseMs);

    return () => {
      window.clearTimeout(timer);
    };
  }, [autoCloseMs, onClose]);

  return (
    <div className={`flex items-center justify-between gap-3 border border-(--line-soft) bg-(--bg-1) rounded-lg p-3 ${className}`}>
      <div className="flex items-center gap-3 min-w-0">
        <span className="w-14 h-14 rounded-full bg-(--color-success) flex items-center justify-center shrink-0">
          <svg className="w-8 h-8 text-(--text-2-dark-bg)" fill="none" stroke="currentColor" strokeWidth={2.6} viewBox="0 0 24 24" suppressHydrationWarning>
            <circle cx="12" cy="12" r="8.5" />
            <path strokeLinecap="round" strokeLinejoin="round" d="M8.7 12.3l2.3 2.4 4.4-5.1" />
          </svg>
        </span>
        <div className="min-w-0">
          <p className="text-3xl font-semibold text-(--text-1-light-bg)">Message sent.</p>
          <p className="text-xl text-(--sub-text-1-light-bg)">Our team will contact you shortly.</p>
        </div>
      </div>

      <button
        type="button"
        onClick={onClose}
        aria-label="Close message"
        className="shrink-0 w-10 h-10 rounded-md border border-(--line-soft) text-(--text-1-light-bg) hover:bg-(--bg-2) transition-colors"
      >
        <svg className="w-6 h-6 mx-auto" fill="none" stroke="currentColor" strokeWidth={2.2} viewBox="0 0 24 24" suppressHydrationWarning>
          <path strokeLinecap="round" strokeLinejoin="round" d="M6 6l12 12M18 6L6 18" />
        </svg>
      </button>
    </div>
  );
}
