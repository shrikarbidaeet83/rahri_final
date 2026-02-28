/**
 * Property & Project type definitions
 * Used across project listing and detail pages
 */

export type ProjectStatus = 'Upcoming' | 'Pre-launch' | 'Ready to Move' | 'Ready Possession';

export interface Project {
  id: string;
  slug: string;
  title: string;
  description: string;
  location: string;
  price: string;
  image: string;
  images?: string[];
  status?: ProjectStatus;
  budgetRange?: string;
  bhkTypes?: string;
  carpetArea?: string;
  brochureUrl?: string;
  isFeatured?: boolean;
  amenities?: Amenity[];
  floorPlans?: FloorPlan[];
  nearbyLocations?: NearbyLocation[];
  galleryCategories?: GalleryCategory[];
  mapUrl?: string;
  highlights?: string[];
  specifications?: { label: string; value: string }[];
  meta?: ProjectMeta;
}

export interface GalleryCategory {
  label: string;
  images: string[];
}

export interface Amenity {
  id: string;
  name: string;
  icon: string;
}

export interface FloorPlan {
  type: '1BHK' | '2BHK' | '3BHK' | '4BHK' | '5BHK' | 'Villa';
  image: string;
  area: string;
  price?: string;
}

export interface NearbyLocation {
  id: string;
  type: 'school' | 'mall' | 'hospital' | 'metro' | 'park' | 'restaurant';
  name: string;
  distance: string;
  icon?: string;
}

export interface ProjectMeta {
  bedrooms?: number;
  bathrooms?: number;
  sqft?: string;
}
