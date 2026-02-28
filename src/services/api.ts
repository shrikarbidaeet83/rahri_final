/**
 * Base API client for FastAPI backend
 * All requests go to external FastAPI - no Next.js API routes
 */

// TODO: Replace with actual FastAPI base URL
const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'https://api.domain.com/api';

export async function apiGet<T>(endpoint: string): Promise<T> {
  const url = `${API_BASE}${endpoint}`;
  const res = await fetch(url, {
    next: { revalidate: 60 },
    headers: { 'Content-Type': 'application/json' },
  });

  if (!res.ok) {
    throw new Error(`API Error: ${res.status} ${res.statusText}`);
  }

  return res.json();
}

export async function apiPost<T>(endpoint: string, data: unknown): Promise<T> {
  const url = `${API_BASE}${endpoint}`;
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });

  if (!res.ok) {
    throw new Error(`API Error: ${res.status} ${res.statusText}`);
  }

  return res.json();
}
