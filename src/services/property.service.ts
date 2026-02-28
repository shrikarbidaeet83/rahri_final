/**
 * Property/Project service
 * Reads from localStorage (admin panel data only)
 */

import type { Project, FloorPlan, NearbyLocation, ProjectStatus } from '@/types/property';
import { getStaticArray } from '@/services/static-data.service';

const PROJECT_STATUSES: readonly ProjectStatus[] = ['Upcoming', 'Pre-launch', 'Ready to Move', 'Ready Possession'];
const BHK_CANONICAL_ORDER: FloorPlan['type'][] = ['1BHK', '2BHK', '3BHK', '4BHK', '5BHK', 'Villa'];

function normalizeBhkTypes (raw: string | undefined): string | undefined {
  if (!raw) return undefined;
  const parts = raw.split(',').map((s) => s.trim()).filter(Boolean);
  const sorted = BHK_CANONICAL_ORDER.filter((t) => parts.includes(t));
  return sorted.length ? sorted.join(', ') : raw;
}

function toProjectStatus(value?: string, fallback: ProjectStatus = 'Upcoming'): ProjectStatus {
  if (!value) return fallback;
  return PROJECT_STATUSES.includes(value as ProjectStatus) ? (value as ProjectStatus) : fallback;
}

// Admin property shape (from admin panel)
interface AdminProperty {
  id?: string;
  slug: string;
  status: string;
  projectStatus?: string;
  isFeatured?: boolean;
  brochureUrl?: string;
  mapEmbedUrl?: string;
  mapUrl?: string;
  locationMap?: string;
  budgetRange?: string;
  galleryCategories?: { label: string; images: string[] }[];
  basic: { title: string; location: string; price: string };
  bhkTypes?: string;
  carpetArea?: string;
  gallery: string[];
  overview: string;
  highlights: string[];
  amenities: ({ name: string; icon?: string } | string)[];
  specifications: { label: string; value: string }[];
  floorPlans?: { type: string; image: string; area: string; price: string }[];
  nearbyLocations?: { id: string; type: string; name: string; distance: string; icon?: string }[];
  seo: { metaTitle: string; metaDescription: string };
}

// Convert admin property → web Project format
function adminToProject(p: AdminProperty, index: number): Project {
  const amenities = (p.amenities || []).map((a, i) => {
    if (typeof a === 'string') {
      return { id: String(i + 1), name: a.trim(), icon: 'default' };
    }
    return { id: String(i + 1), name: (a.name || '').trim(), icon: (a.icon || 'default').trim() || 'default' };
  }).filter((a) => a.name.length > 0);

  return {
    id: p.id || String(index + 1),
    slug: p.slug,
    title: p.basic.title,
    description: p.overview,
    location: p.basic.location,
    price: p.basic.price,
    image: p.gallery?.[0] || '/images/dummy.png',
    images: p.gallery,
    status: toProjectStatus(p.projectStatus, p.status === 'active' ? 'Ready to Move' : 'Upcoming'),
    budgetRange: p.budgetRange || undefined,
    bhkTypes: normalizeBhkTypes(p.bhkTypes),
    carpetArea: p.carpetArea || undefined,
    brochureUrl: p.brochureUrl || undefined,
    isFeatured: typeof p.isFeatured === 'boolean' ? p.isFeatured : true,
    amenities,
    floorPlans: (p.floorPlans || []).map((fp) => ({
      type: fp.type as FloorPlan['type'],
      image: fp.image,
      area: fp.area,
      price: fp.price || undefined,
    })),
    nearbyLocations: (p.nearbyLocations || []).map((nl) => ({
      id: nl.id,
      type: nl.type as NearbyLocation['type'],
      name: nl.name,
      distance: nl.distance,
      icon: nl.icon || undefined,
    })),
    galleryCategories: (p.galleryCategories || [])
      .filter((g) => g?.label && Array.isArray(g.images) && g.images.length > 0)
      .map((g) => ({ label: g.label, images: g.images })),
    mapUrl: p.mapEmbedUrl || p.mapUrl || p.locationMap || undefined,
    highlights: (p.highlights || []).filter(Boolean),
    specifications: (p.specifications || []).filter((s) => s.label && s.value),
  };
}

// Read admin properties from localStorage
function getAdminProperties(): AdminProperty[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem('properties');
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    }
    return getStaticArray<AdminProperty>('properties');
  } catch {
    return [];
  }
}

export interface ProjectFilters {
  location?: string;
  bhkTypes?: string[];
  statuses?: string[];
  budgets?: string[];
  featuredOnly?: boolean;
}

export function getProjects(filters?: ProjectFilters): Project[] {
  const adminProps = getAdminProperties().filter((p) => p.status === 'active');
  let projects = adminProps.map(adminToProject);

  if (filters?.location && filters.location.toLowerCase() !== 'all') {
    projects = projects.filter((p) =>
      p.location.toLowerCase().includes(filters.location!.toLowerCase())
    );
  }

  if (filters?.bhkTypes?.length) {
    projects = projects.filter((p) =>
      filters.bhkTypes!.some((bhk) => p.bhkTypes?.toLowerCase().includes(bhk.toLowerCase()))
    );
  }

  if (filters?.statuses?.length) {
    projects = projects.filter((p) =>
      filters.statuses!.includes(p.status || '')
    );
  }

  if (filters?.budgets?.length) {
    projects = projects.filter((p) =>
      filters.budgets!.includes(p.budgetRange || '')
    );
  }

  if (filters?.featuredOnly) {
    projects = projects.filter((p) => Boolean(p.isFeatured));
  }

  projects = [...projects].sort((a, b) => Number(Boolean(b.isFeatured)) - Number(Boolean(a.isFeatured)));

  return projects;
}

export function getProjectBySlug(slug: string): Project | null {
  const adminProps = getAdminProperties();
  const adminProp = adminProps.find((p) => p.slug === slug && p.status === 'active');
  if (!adminProp) return null;

  const project = adminToProject(adminProp, adminProps.indexOf(adminProp));
  return {
    ...project,
    images: adminProp.gallery.length > 0 ? adminProp.gallery : [project.image],
  };
}
