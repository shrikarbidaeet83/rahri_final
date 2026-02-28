/**
 * Job/Careers service
 * Reads from localStorage (admin panel data only)
 */

import type { Job } from '@/types/job';
import { getStaticArray } from '@/services/static-data.service';

// Admin job shape
interface AdminJob {
  id: number;
  title: string;
  location: string;
  experience: string;
  description: string;
  responsibilities: string;
  requirements: string;
  benefits: string;
}

function adminToJob(j: AdminJob): Job {
  return {
    id: String(j.id),
    title: j.title,
    department: 'General',
    location: j.location,
    type: 'full-time',
    experience: j.experience || '',
    description: j.description || '',
    responsibilities: j.responsibilities || '',
    requirements: j.requirements || '',
    benefits: j.benefits || '',
  };
}

function getAdminJobs(): AdminJob[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem('jobs');
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    }
    return getStaticArray<AdminJob>('jobs');
  } catch {
    return [];
  }
}

export function getJobs(): Job[] {
  const adminJobs = getAdminJobs();
  return adminJobs.map(adminToJob);
}
