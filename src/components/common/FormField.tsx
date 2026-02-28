'use client';

import { useState, useRef, useEffect } from 'react';

/* ── shared types ──────────────────────────────────────── */
interface BaseProps {
  label: string;
  required?: boolean;
  disabled?: boolean;
  error?: string;
  className?: string;
}

/* ── error hint ─────────────────────────────────────────── */
function ErrorHint ({ msg }: { msg: string }) {
  return (
    <p className="mt-1 flex items-center gap-1 text-xs text-(--color-error)">
      <svg className="w-3.5 h-3.5 shrink-0" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z" />
      </svg>
      {msg}
    </p>
  );
}

/* ── floating label ─────────────────────────────────────── */
function FloatLabel ({
  htmlFor,
  floated,
  focused,
  hasValue,
  disabled,
  error,
  text,
}: {
  htmlFor: string;
  floated: boolean;
  focused: boolean;
  hasValue?: boolean;
  disabled?: boolean;
  error?: string;
  text: string;
}) {
  const activeColor = error
    ? 'text-(--color-error)'
    : focused || hasValue
    ? 'text-(--color-primary)'
    : 'text-gray-500';

  return (
    <label
      htmlFor={htmlFor}
      className={[
        'absolute pointer-events-none transition-all duration-150',
        floated
          ? `left-3 -top-2.5 text-xs bg-white px-1 ${activeColor}`
          : `left-4 top-3.5 text-[13px] ${disabled ? 'text-gray-400' : 'text-(--sub-text-1-light-bg)'}`,
      ].join(' ')}
    >
      {text}
    </label>
  );
}

/* ── FormInput ──────────────────────────────────────────── */
export interface FormInputProps extends BaseProps {
  id?: string;
  name: string;
  type?: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

export function FormInput ({
  id,
  label,
  name,
  type = 'text',
  value,
  onChange,
  required,
  disabled,
  error,
  className = '',
}: FormInputProps) {
  const [focused, setFocused] = useState(false);
  const hasValue = value.length > 0;
  const floated = focused || hasValue;
  const fieldId = id ?? name;

  const borderCls = disabled
    ? 'border-gray-200'
    : error
    ? 'border-(--color-error) focus:border-(--color-error) focus:ring-1 focus:ring-(--color-error)'
    : focused
    ? 'border-(--color-primary) ring-1 ring-(--color-primary)'
    : hasValue
    ? 'border-(--color-primary)'
    : 'border-(--line-soft)';

  return (
    <div className={`relative ${className}`}>
      <input
        id={fieldId}
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        required={required}
        disabled={disabled}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        className={[
          'w-full px-4 pt-5 pb-2.5 rounded-xl border outline-none transition-colors text-[13px]',
          disabled
            ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
            : 'bg-(--bg-1) text-(--text-1-light-bg)',
          borderCls,
        ].join(' ')}
      />
      <FloatLabel
        htmlFor={fieldId}
        floated={floated}
        focused={focused}
        hasValue={hasValue}
        disabled={disabled}
        error={error}
        text={`${label}${required ? '*' : ''}`}
      />
      {error && <ErrorHint msg={error} />}
    </div>
  );
}

/* ── FormTextarea ───────────────────────────────────────── */
export interface FormTextareaProps extends BaseProps {
  id?: string;
  name: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
  rows?: number;
}

export function FormTextarea ({
  id,
  label,
  name,
  value,
  onChange,
  required,
  disabled,
  error,
  rows = 4,
  className = '',
}: FormTextareaProps) {
  const [focused, setFocused] = useState(false);
  const hasValue = value.length > 0;
  const floated = focused || hasValue;
  const fieldId = id ?? name;

  const borderCls = disabled
    ? 'border-gray-200'
    : error
    ? 'border-(--color-error) focus:border-(--color-error) focus:ring-1 focus:ring-(--color-error)'
    : focused
    ? 'border-(--color-primary) ring-1 ring-(--color-primary)'
    : hasValue
    ? 'border-(--color-primary)'
    : 'border-(--line-soft)';

  return (
    <div className={`relative ${className}`}>
      <textarea
        id={fieldId}
        name={name}
        value={value}
        onChange={onChange}
        required={required}
        disabled={disabled}
        rows={rows}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        className={[
          'w-full px-4 pt-5 pb-3 rounded-xl border outline-none transition-colors text-[13px] resize-none',
          disabled
            ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
            : 'bg-(--bg-1) text-(--text-1-light-bg)',
          borderCls,
        ].join(' ')}
      />
      <FloatLabel
        htmlFor={fieldId}
        floated={floated}
        focused={focused}
        hasValue={hasValue}
        disabled={disabled}
        error={error}
        text={`${label}${required ? '*' : ''}`}
      />
      {error && <ErrorHint msg={error} />}
    </div>
  );
}

/* ── FormSelect ─────────────────────────────────────────── */
export interface SelectOption {
  label: string;
  value: string;
}

export interface FormSelectProps extends BaseProps {
  id?: string;
  name: string;
  value: string;
  onChange: (value: string) => void;
  options: SelectOption[];
}

export function FormSelect ({
  id,
  label,
  name,
  value,
  onChange,
  options,
  required,
  disabled,
  error,
  className = '',
}: FormSelectProps) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const fieldId = id ?? name;
  const hasValue = value !== '';
  const selectedLabel = options.find((o) => o.value === value)?.label ?? '';

  useEffect(() => {
    function handleClick (e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  const borderCls = disabled
    ? 'border-gray-200'
    : error
    ? `border-(--color-error) ${open ? 'ring-1 ring-(--color-error)' : ''}`
    : open
    ? 'border-(--color-primary) ring-1 ring-(--color-primary)'
    : hasValue
    ? 'border-(--color-primary)'
    : 'border-(--line-soft)';

  return (
    <div className={`relative ${className}`} ref={ref}>
      <button
        id={fieldId}
        type="button"
        onClick={() => !disabled && setOpen(!open)}
        className={[
          'w-full text-left px-4 pt-5 pb-2.5 rounded-xl border outline-none transition-colors text-[13px] flex items-center justify-between',
          disabled
            ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
            : 'bg-(--bg-1) text-(--text-1-light-bg)',
          borderCls,
        ].join(' ')}
      >
        <span>{hasValue ? selectedLabel : ''}</span>
        <svg
          className={`w-4 h-4 text-gray-400 shrink-0 transition-transform ${open ? 'rotate-180' : ''}`}
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      <FloatLabel
        htmlFor={fieldId}
        floated={hasValue || open}
        focused={open}
        hasValue={hasValue}
        disabled={disabled}
        error={error}
        text={`${label}${required ? '*' : ''}`}
      />

      {open && !disabled && (
        <div className="absolute left-0 right-0 top-full mt-1 z-30 bg-white rounded-xl border border-(--line-soft) shadow-md overflow-hidden">
          {options.map((opt) => (
            <button
              key={opt.value}
              type="button"
              onClick={() => { onChange(opt.value); setOpen(false); }}
              className={[
                'w-full text-left px-4 py-2.5 text-sm transition-colors',
                opt.value === value
                  ? 'bg-(--color-primary) text-white'
                  : 'text-gray-700 hover:bg-(--color-primary)/60 hover:text-white',
              ].join(' ')}
            >
              {opt.label}
            </button>
          ))}
        </div>
      )}

      {error && <ErrorHint msg={error} />}
    </div>
  );
}
