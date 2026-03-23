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
          const res = await fetch(`/api/film/${slug}`);
          const data = await res.json();
          return data.movie;
        });

        const results = await Promise.all(promises);
        setFilms(results.filter(Boolean));
      } catch (error) {
        console.error('Failed to fetch favorites:', error);
      } finally {
        setLoading(false);
      }
    }

    fetchFavorites();
  }, [favorites]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-heading font-bold text-text mb-2">
          Favorites
        </h1>
        <p className="text-text-muted">
          {favorites.length} {favorites.length === 1 ? 'film' : 'films'} saved
        </p>
      </div>

      {loading ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 md:gap-6">
          {Array.from({ length: 10 }).map((_, i) => (
            <div key={i} className="animate-pulse">
              <div className="aspect-[2/3] bg-surface rounded-lg" />
              <div className="mt-3 h-4 bg-surface rounded w-3/4" />
            </div>
          ))}
        </div>
      ) : films.length === 0 ? (
        <div className="text-center py-16">
          <p className="text-text-muted text-lg">No favorites yet</p>
          <p className="text-text-muted mt-2">Add films to your favorites to see them here</p>
        </div>
      ) : (
        <FilmGrid films={films} />
      )}
    </div>
  );
}
