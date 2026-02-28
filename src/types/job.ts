/**
 * Job/Careers type definitions
 * Used for careers page
 */

export interface Job {
  id: string;
  title: string;
  department: string;
  location: string;
  type: 'full-time' | 'part-time' | 'contract';
  experience: string;
  description: string;
  responsibilities: string;
  requirements: string;
  benefits: string;
}
