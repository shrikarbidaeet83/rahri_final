'use client';

import { useState } from 'react';
import type { NearbyLocation } from '@/types/property';

interface NearbyLocationsProps {
  nearbyLocations: NearbyLocation[];
}

const iconByType: Record<NearbyLocation['type'], React.ReactNode> = {
  school: (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 14L3 9l9-5 9 5-9 5zm0 0l6.16-3.422A12.083 12.083 0 0112 20.055a12.083 12.083 0 01-6.16-9.477L12 14z" />
    </svg>
  ),
  hospital: (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 6h-3V3h-9v3h-3A1.5 1.5 0 003 7.5v13A1.5 1.5 0 004.5 22h15a1.5 1.5 0 001.5-1.5v-13A1.5 1.5 0 0019.5 6zM12 9v8m-4-4h8" />
    </svg>
  ),
  metro: (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 18.75L6 21m9.75-2.25L18 21M4.5 7.5A2.25 2.25 0 016.75 5.25h10.5A2.25 2.25 0 0119.5 7.5v6A2.25 2.25 0 0117.25 15.75H6.75A2.25 2.25 0 014.5 13.5v-6zM8.25 11.25h.008v.008H8.25v-.008zm7.5 0h.008v.008h-.008v-.008z" />
    </svg>
  ),
  mall: (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M3 6h18l-1.5 13.5h-15L3 6zm4.5 0a4.5 4.5 0 119 0" />
    </svg>
  ),
  restaurant: (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 3v6.75m0 0A2.25 2.25 0 016 12H4.5a2.25 2.25 0 01-2.25-2.25V3m6 6.75V21m6-18v8.25a3 3 0 003 3h0V21" />
    </svg>
  ),
  park: (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v18m0-10.5c0-2.485-2.015-4.5-4.5-4.5S3 8.015 3 10.5 5.015 15 7.5 15H12m0-6c0-2.485 2.015-4.5 4.5-4.5S21 6.515 21 9s-2.015 4.5-4.5 4.5H12" />
    </svg>
  ),
};

const CATEGORY_MAP: Record<string, NearbyLocation['type'][]> = {
  'Schools': ['school'],
  'Hospitals': ['hospital'],
  'IT Hubs': ['metro'],
  'Commercial Places': ['mall', 'restaurant'],
  'Parks': ['park'],
};

export default function NearbyLocations ({ nearbyLocations }: NearbyLocationsProps) {
  const availableCategories = Object.entries(CATEGORY_MAP).filter(([, types]) =>
    nearbyLocations.some((nl) => types.includes(nl.type))
  );

  const [activeTab, setActiveTab] = useState(availableCategories[0]?.[0] || '');

  if (availableCategories.length === 0) return null;

  const activeTypes = CATEGORY_MAP[activeTab] || [];
  const filtered = nearbyLocations.filter((nl) => activeTypes.includes(nl.type));

  return (
    <section className="py-8">
      <h3
        className="type-h3 text-gray-900 mb-6"
        style={{ fontFamily: 'var(--font-playfair)' }}
      >
        What&apos;s near by
      </h3>

      {/* Category tabs */}
      <div className="flex flex-wrap gap-6 mb-6">
        {availableCategories.map(([label]) => (
          <button
            key={label}
            type="button"
            onClick={() => setActiveTab(label)}
            className={`px-1 pb-2 text-sm font-medium transition-colors ${activeTab === label
                ? 'text-(--color-primary) border-b-2 border-(--color-primary)'
                : 'text-gray-600 hover:text-gray-900'
              }`}
          >
            {label}
          </button>
        ))}
      </div>

      {/* Locations list */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {filtered.map((loc) => (
          <div
            key={loc.id}
            className="flex items-center gap-3 px-4 py-3.5 rounded-xl bg-white border border-gray-100 shadow-sm"
          >
            <span className="w-10 h-10 rounded-xl bg-(--color-primary-soft) flex items-center justify-center text-(--color-primary) shrink-0">
              {loc.icon ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={loc.icon} alt={`${loc.name} icon`} className="w-5 h-5 object-contain" />
              ) : (
                iconByType[loc.type]
              )}
            </span>
            <div>
              <p className="font-medium text-gray-900 text-sm">{loc.name}</p>
              <p className="text-xs text-gray-500">Distance: {loc.distance}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
