'use client';

import { useEffect, useState } from 'react';
import { FilmGrid } from '@/components/film-grid';
import { useStorage } from '@/contexts/storage-context';
import type { Film } from '@/lib/types';

export default function FavoritesPage() {
  const { favorites } = useStorage();
  const [films, setFilms] = useState<Film[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchFavorites() {
      if (!favorites.length) {
        setLoading(false);
        return;
      }
      try {
        const promises = favorites.map(async (slug) => {
          const res = await fetch(`/api/films/${slug}`);
          if (!res.ok) return null; // Skip invalid slugs
          const data = await res.json();
          return data.film;
        });
        const results = await Promise.all(promises);
        const validFilms = results.filter(Boolean);
        // If some films were invalid (404), they'll be auto-removed by storage-context
        setFilms(validFilms);
      } catch (error) {
        console.error('Failed to fetch favorites:', error);
      } finally {
        setLoading(false);
      }
    }
    fetchFavorites();
  }, [favorites]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="mb-8">
        <h1 className="text-4xl font-heading font-bold mb-1" style={{ color: 'var(--text)' }}>
          Favorites
        </h1>
        <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
          {loading ? 'Loading...' : `${favorites.length} ${favorites.length === 1 ? 'film' : 'films'} saved`}
        </p>
      </div>

      {loading ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 md:gap-6">
          {Array.from({ length: 10 }).map((_, i) => (
            <div key={i} className="animate-pulse">
              <div className="aspect-[2/3] rounded-xl" style={{ background: 'var(--surface-card)' }} />
              <div className="mt-2 h-4 rounded w-3/4" style={{ background: 'var(--surface-highlight)' }} />
            </div>
          ))}
        </div>
      ) : films.length === 0 ? (
        <div className="text-center py-20">
          <div
            className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4"
            style={{ background: 'var(--surface-highlight)' }}
          >
            <svg className="w-8 h-8" style={{ color: 'var(--text-muted)' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
            </svg>
          </div>
          <p className="text-lg font-medium mb-1" style={{ color: 'var(--text-muted)' }}>No favorites yet</p>
          <p className="text-sm" style={{ color: 'var(--text-muted)' }}>Add films to your favorites to see them here</p>
        </div>
      ) : (
        <FilmGrid films={films} />
      )}
    </div>
  );
}
