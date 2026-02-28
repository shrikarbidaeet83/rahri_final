/**
 * Lead/Contact form type definitions
 * Used for contact form submissions
 */

export interface LeadFormData {
  name: string;
  email?: string;
  phone: string;
  message: string;
  rooms?: string;
  location?: string;
  budgetRange?: string;
  preferredPossession?: string;
}
