/**
 * Optional runtime static data source for demo/display.
 *
 * Data lives in `public/static-data.js` and is attached on `window.__RAHRI_STATIC_DATA__`.
 * If that file is removed, this source becomes empty automatically.
 */

export interface StaticDataPayload {
  properties?: unknown[];
  blogs?: unknown[];
  jobs?: unknown[];
  testimonials?: unknown[];
}

export const STATIC_DATA_READY_EVENT = 'rahri:static-data-ready';

declare global {
  interface Window {
    __RAHRI_STATIC_DATA__?: StaticDataPayload;
  }
}

export function hasStaticData(): boolean {
  if (typeof window === 'undefined') return false;
  return !!window.__RAHRI_STATIC_DATA__;
}

export function getStaticArray<T>(key: keyof StaticDataPayload): T[] {
  if (typeof window === 'undefined') return [];
  const source = window.__RAHRI_STATIC_DATA__;
  const value = source?.[key];
  return Array.isArray(value) ? (value as T[]) : [];
}

export function onStaticDataReady(callback: () => void): () => void {
  if (typeof window === 'undefined') return () => {};

  if (hasStaticData()) {
    callback();
    return () => {};
  }

  const handler = () => callback();
  window.addEventListener(STATIC_DATA_READY_EVENT, handler, { once: true });
  return () => window.removeEventListener(STATIC_DATA_READY_EVENT, handler);
}
