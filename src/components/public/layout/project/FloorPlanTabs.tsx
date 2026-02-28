'use client';

/**
 * FloorPlanTabs - Tabbed interface for 1BHK-5BHK floor plans
 * Shows large image placeholder per selected type
 */

import { useState } from 'react';
import Image from 'next/image';
import type { FloorPlan } from '@/types/property';

interface FloorPlanTabsProps {
  floorPlans: FloorPlan[];
}

const ALL_TYPES: FloorPlan['type'][] = ['1BHK', '2BHK', '3BHK', '4BHK', '5BHK', 'Villa'];

function isValidImageSrc (src: string): boolean {
  return (
    src.startsWith('/') ||
    src.startsWith('http://') ||
    src.startsWith('https://') ||
    src.startsWith('data:')
  );
}

export default function FloorPlanTabs ({ floorPlans }: FloorPlanTabsProps) {
  // Only show tabs for types that actually have a floor plan entry
  const availableTypes = ALL_TYPES.filter((t) => floorPlans.some((fp) => fp.type === t));

  const [activeTab, setActiveTab] = useState<FloorPlan['type']>(
    availableTypes[0] ?? '2BHK'
  );

  const activePlan = floorPlans.find((fp) => fp.type === activeTab);
  const validImage = activePlan && isValidImageSrc(activePlan.image) ? activePlan.image : null;

  if (availableTypes.length === 0) return null;

  return (
    <section className="py-8 text-center">
      <h3
        className="type-h3 text-gray-900 mb-6"
        style={{ fontFamily: 'var(--font-playfair)' }}
      >
        Floor Plans
      </h3>

      {/* Tabs — only available types shown */}
      <div className="flex flex-wrap justify-center gap-2 mb-6">
        {availableTypes.map((type) => (
          <button
            key={type}
            type="button"
            onClick={() => setActiveTab(type)}
            className={`px-5 py-2.5 rounded-lg text-sm font-medium transition-colors ${activeTab === type
              ? 'bg-(--color-primary) text-white'
              : 'bg-(--surface-soft) text-gray-500 hover:bg-(--color-primary-soft) hover:text-(--color-primary) border border-(--line-soft)'
            }`}
          >
            {type}
          </button>
        ))}
      </div>

      {/* Floor plan image */}
      <div className="relative aspect-4/3 max-w-3xl mx-auto rounded-xl overflow-hidden bg-white border border-(--line-soft) shadow-(--card-shadow)">
        {validImage ? (
          <Image
            src={validImage}
            alt={`${activePlan!.type} Floor Plan`}
            fill
            className="object-contain p-4"
            suppressHydrationWarning
          />
        ) : (
          <div className="absolute inset-0 flex flex-col items-center justify-center text-gray-500">
            <p className="text-lg font-medium">Floor plan coming soon</p>
            <p className="text-sm">{activeTab} layout</p>
          </div>
        )}
        {activePlan && (
          <div className="absolute bottom-4 left-4 right-4 flex justify-between items-center bg-white/92 backdrop-blur-sm rounded-xl px-4 py-2 border border-(--line-soft)">
            <span className="font-medium text-gray-900">{activePlan.area}</span>
            {activePlan.price && (
              <span className="font-semibold text-(--color-primary)">{activePlan.price}</span>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
