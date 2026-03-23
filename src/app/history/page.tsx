'use client';

import { useEffect, useState } from 'react';
import { FilmGrid } from '@/components/film-grid';
import { useStorage } from '@/contexts/storage-context';
import type { Film } from '@/lib/types';

export default function HistoryPage() {
  const { history, clearHistory } = useStorage();
  const [films, setFilms] = useState<Film[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchHistory() {
      if (!history.length) {
        setLoading(false);
        return;
      }

      try {
        const promises = history.map(async ({ slug }) => {
          const res = await fetch(`/api/film/${slug}`);
          const data = await res.json();
          return data.movie;
        });

        const results = await Promise.all(promises);
        setFilms(results.filter(Boolean));
      } catch (error) {
        console.error('Failed to fetch history:', error);
      } finally {
        setLoading(false);
      }
    }

    fetchHistory();
  }, [history]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-heading font-bold text-text mb-2">
            Watch History
          </h1>
          <p className="text-text-muted">
            {history.length} {history.length === 1 ? 'film' : 'films'} watched
          </p>
        </div>
        {history.length > 0 && (
          <button
            onClick={clearHistory}
            className="px-4 py-2 bg-surface border border-border rounded-lg text-text hover:bg-red-500/20 hover:border-red-500 hover:text-red-400 transition-colors cursor-pointer"
          >
            Clear History
          </button>
        )}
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
          <p className="text-text-muted text-lg">No watch history</p>
          <p className="text-text-muted mt-2">Films you watch will appear here</p>
        </div>
      ) : (
        <FilmGrid films={films} />
      )}
    </div>
  );
}
