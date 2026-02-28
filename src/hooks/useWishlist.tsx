'use client';

import { createContext, useContext, useState, useCallback } from 'react';
import { getFromStorage, saveToStorage, STORAGE_KEYS } from '@/services/admin/storage.service';
import { getProjects } from '@/services/property.service';
import type { Project } from '@/types/property';

interface WishlistContextValue {
  items: string[];
  count: number;
  toggle: (id: string) => void;
  clearAll: () => void;
  isWishlisted: (id: string) => boolean;
  getWishlistProjects: () => Project[];
}

const WishlistContext = createContext<WishlistContextValue>({
  items: [],
  count: 0,
  toggle: () => {},
  clearAll: () => {},
  isWishlisted: () => false,
  getWishlistProjects: () => [],
});

export function WishlistProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<string[]>(() => {
    if (typeof window === 'undefined') return [];
    const stored = getFromStorage<string[]>(STORAGE_KEYS.wishlist, []);
    const validIds = new Set(getProjects().map((p) => p.id));
    const filtered = stored.filter((id) => validIds.has(id));
    if (filtered.length !== stored.length) {
      saveToStorage(STORAGE_KEYS.wishlist, filtered);
    }
    return filtered;
  });

  const toggle = useCallback((id: string) => {
    setItems((prev) => {
      const next = prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id];
      saveToStorage(STORAGE_KEYS.wishlist, next);
      return next;
    });
  }, []);

  const clearAll = useCallback(() => {
    setItems([]);
    saveToStorage(STORAGE_KEYS.wishlist, []);
  }, []);

  const isWishlisted = useCallback((id: string) => items.includes(id), [items]);

  const getWishlistProjects = useCallback(() => {
    const all = getProjects();
    return all.filter((p) => items.includes(p.id));
  }, [items]);

  return (
    <WishlistContext.Provider value={{ items, count: items.length, toggle, clearAll, isWishlisted, getWishlistProjects }}>
      {children}
    </WishlistContext.Provider>
  );
}

export function useWishlist() {
  return useContext(WishlistContext);
}
