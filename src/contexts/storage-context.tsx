'use client';

import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import type { Film } from '@/lib/types';

interface StorageContextType {
  favorites: string[];
  history: { slug: string; timestamp: number }[];
  toggleFavorite: (slug: string) => void;
  addToHistory: (slug: string) => void;
  removeFromHistory: (slug: string) => void;
  clearHistory: () => void;
  isFavorite: (slug: string) => boolean;
}

const StorageContext = createContext<StorageContextType | undefined>(undefined);

export function StorageProvider({ children }: { children: React.ReactNode }) {
  const [favorites, setFavorites] = useState<string[]>([]);
  const [history, setHistory] = useState<{ slug: string; timestamp: number }[]>([]);
  const [loaded, setLoaded] = useState(false);

  // Clean up invalid slugs that don't exist on server
  const cleanupInvalidSlugs = useCallback(async (slugs: string[]) => {
    try {
      const res = await fetch('/api/films/validate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ slugs }),
      });
      const data = await res.json();
      return data.valid || slugs; // Fallback to original if request fails
    } catch {
      return slugs; // Keep original on error
    }
  }, []);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const savedFavorites = localStorage.getItem('favorites');
      const savedHistory = localStorage.getItem('watchHistory');
      if (savedFavorites) setFavorites(JSON.parse(savedFavorites));
      if (savedHistory) setHistory(JSON.parse(savedHistory));
      setLoaded(true);
    }
  }, []);

  // Validate and cleanup invalid slugs after load
  useEffect(() => {
    if (!loaded || (favorites.length === 0 && history.length === 0)) return;

    const allSlugs = [...new Set([...favorites, ...history.map(h => h.slug)])];
    cleanupInvalidSlugs(allSlugs).then((validSlugs) => {
      // Update favorites - remove invalid
      const validFavorites = favorites.filter(s => validSlugs.includes(s));
      if (validFavorites.length !== favorites.length) {
        setFavorites(validFavorites);
      }
      // Update history - remove invalid
      const validHistory = history.filter(h => validSlugs.includes(h.slug));
      if (validHistory.length !== history.length) {
        setHistory(validHistory);
      }
    });
  }, [loaded, favorites, history, cleanupInvalidSlugs]);

  useEffect(() => {
    if (loaded) {
      localStorage.setItem('favorites', JSON.stringify(favorites));
    }
  }, [favorites, loaded]);

  useEffect(() => {
    if (loaded) {
      localStorage.setItem('watchHistory', JSON.stringify(history));
    }
  }, [history, loaded]);

  const toggleFavorite = useCallback((slug: string) => {
    setFavorites((prev) =>
      prev.includes(slug) ? prev.filter((s) => s !== slug) : [...prev, slug]
    );
  }, []);

  const addToHistory = useCallback((slug: string) => {
    setHistory((prev) => {
      const filtered = prev.filter((h) => h.slug !== slug);
      return [{ slug, timestamp: Date.now() }, ...filtered].slice(0, 50);
    });
  }, []);

  const removeFromHistory = useCallback((slug: string) => {
    setHistory((prev) => prev.filter((h) => h.slug !== slug));
  }, []);

  const clearHistory = useCallback(() => {
    setHistory([]);
  }, []);

  const isFavorite = useCallback((slug: string) => favorites.includes(slug), [favorites]);

  return (
    <StorageContext.Provider
      value={{ favorites, history, toggleFavorite, addToHistory, removeFromHistory, clearHistory, isFavorite }}
    >
      {children}
    </StorageContext.Provider>
  );
}

export function useStorage() {
  const context = useContext(StorageContext);
  if (context === undefined) {
    throw new Error('useStorage must be used within a StorageProvider');
  }
  return context;
}
