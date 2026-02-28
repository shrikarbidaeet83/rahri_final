/**
 * Lead service - submits contact form data
 * Saves to localStorage so admin panel can view leads
 * TODO: Also connect to FastAPI POST http://api.domain.com/api/leads
 */

import type { LeadFormData } from '@/types/lead';
import { getFromStorage, saveToStorage, logActivity, STORAGE_KEYS } from '@/services/admin/storage.service';

export async function submitLead(data: LeadFormData): Promise<{ success: boolean }> {
  if (typeof window === 'undefined') return { success: false };

  const leads = getFromStorage<LeadFormData[]>(STORAGE_KEYS.leads, []);

  const newLead = {
    ...data,
    id: Date.now(),
    date: new Date().toISOString(),
  };

  saveToStorage(STORAGE_KEYS.leads, [newLead, ...leads]);
  logActivity(`New lead received from ${data.name} (${data.phone})`);

  // TODO: also POST to FastAPI backend
  // await apiPost('/leads', data);

  return { success: true };
}
