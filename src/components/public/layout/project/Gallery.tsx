/**
 * Gallery - Masonry-style image grid for project photos
 * Displays project images in an attractive layout
 */

import Image from 'next/image';
import { useState } from 'react';
import type { GalleryCategory } from '@/types/property';

interface GalleryProps {
  images?: string[];
  categories?: GalleryCategory[];
  alt?: string;
}

export default function Gallery ({ images = [], categories = [], alt = 'Project gallery' }: GalleryProps) {
  const hasCategories = categories && categories.length > 0;
  const [activeTab, setActiveTab] = useState(categories?.[0]?.label || '');

  const selectedCategory = categories.find((c) => c.label === activeTab) || categories[0];
  const imagesToShow = (selectedCategory?.images && selectedCategory.images.length > 0)
    ? selectedCategory.images
    : images || [];

  if (!imagesToShow?.length) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {[1, 2, 3].map((i) => (
          <div key={i} className="aspect-4/3 bg-gray-200 rounded-2xl flex items-center justify-center text-gray-500">
            Image {i}
          </div>
        ))}
      </div>
    );
  }

  return (
    <div>
      {hasCategories && (
        <div className="flex flex-wrap gap-6 mb-6">
          {categories.map((tab) => (
            <button
              key={tab.label}
              type="button"
              onClick={() => setActiveTab(tab.label)}
              className={`px-1 pb-2 text-sm font-medium transition-colors ${activeTab === tab.label ? 'text-(--color-primary) border-b-2 border-(--color-primary)' : 'text-gray-500 hover:text-gray-900'}`}>
              {tab.label}
            </button>
          ))}
        </div>
      )}

      <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4">
        {imagesToShow.map((src, i) => (
          <div key={i} className="break-inside-avoid">
            <div className="relative aspect-4/3 rounded-2xl overflow-hidden bg-gray-200 shadow-sm">
              <Image
                src={src}
                alt={`${alt} ${i + 1}`}
                fill
                className="object-cover transition-transform duration-300 hover:scale-[1.03]"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                suppressHydrationWarning
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
